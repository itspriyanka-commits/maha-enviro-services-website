'use strict';

const MAX_RESUME_BYTES = 3 * 1024 * 1024;

function clean(value, max) {
  return String(value ?? '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, max);
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function json(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body);
  return {};
}

async function forwardToAppsScript(payload, res, fallbackMessage) {
  const scriptUrl = process.env.APPS_SCRIPT_URL;
  const secret = process.env.MES_SHARED_SECRET;

  if (!scriptUrl || !secret) {
    return json(res, 503, {
      success: false,
      message: 'The email service is not configured yet. Please contact us directly.'
    });
  }

  try {
    const response = await fetch(scriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, secret }),
      redirect: 'follow'
    });

    const result = await response.json().catch(() => null);
    if (!response.ok || !result || result.success !== true) {
      return json(res, 502, {
        success: false,
        message: result?.message || fallbackMessage
      });
    }

    return json(res, 200, { success: true, message: payload.type === 'career'
      ? 'Your application and resume have been emailed to our hiring team.'
      : 'Your enquiry has been emailed to our team.' });
  } catch (error) {
    console.error('Google Apps Script delivery failed:', error);
    return json(res, 502, { success: false, message: fallbackMessage });
  }
}

function handleEnquiry(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return json(res, 405, { success: false, message: 'Method not allowed.' });
  }

  let data;
  try {
    data = readBody(req);
  } catch {
    return json(res, 400, { success: false, message: 'Invalid form submission.' });
  }

  const name = clean(data.name, 120);
  const email = clean(data.email, 180);
  const phone = clean(data.phone, 40);
  const message = clean(data.message, 5000);

  if (!name || !phone || !message || !validEmail(email)) {
    return json(res, 400, { success: false, message: 'Please complete all required fields with a valid email address.' });
  }

  // Silently discard bot submissions caught by the hidden honeypot field.
  if (clean(data.website, 200)) {
    return json(res, 200, { success: true, message: 'Your enquiry has been received.' });
  }

  return forwardToAppsScript({
    type: 'enquiry',
    name,
    email,
    phone,
    company: clean(data.company, 180) || 'Not specified',
    service: clean(data.service, 180) || 'General enquiry',
    subject: clean(data.subject, 200) || 'Project requirement',
    message
  }, res, 'We could not send your enquiry right now. Please try again later.');
}

async function handleCareer(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return json(res, 405, { success: false, message: 'Method not allowed.' });
  }

  let data;
  try {
    data = readBody(req);
  } catch {
    return json(res, 400, { success: false, message: 'Invalid application submission.' });
  }

  const name = clean(data.name, 120);
  const email = clean(data.email, 180);
  const phone = clean(data.phone, 40);
  const position = clean(data.position, 180);
  const coverLetter = clean(data.coverLetter, 5000) || 'Not provided';

  if (!name || !phone || !position || !validEmail(email)) {
    return json(res, 400, { success: false, message: 'Please complete all required fields with a valid email address.' });
  }

  if (clean(data.website, 200)) {
    return json(res, 200, { success: true, message: 'Your application has been received.' });
  }

  const fileName = clean(data.fileName, 180);
  const mimeType = clean(data.mimeType, 120) || 'application/octet-stream';
  const fileContent = String(data.fileContent || '').replace(/^data:[^;]+;base64,/, '');

  if (!fileName || !/\.(pdf|doc|docx)$/i.test(fileName) || !fileContent || !/^[A-Za-z0-9+/]+={0,2}$/.test(fileContent)) {
    return json(res, 400, { success: false, message: 'Please attach your resume as a PDF, DOC or DOCX file.' });
  }

  const resumeBytes = Buffer.from(fileContent, 'base64').length;
  if (!resumeBytes || resumeBytes > MAX_RESUME_BYTES) {
    return json(res, 413, { success: false, message: 'Your resume must be 3 MB or smaller.' });
  }

  const allowedMimeTypes = new Set([
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/octet-stream'
  ]);

  if (!allowedMimeTypes.has(mimeType)) {
    return json(res, 400, { success: false, message: 'Please upload a PDF, DOC or DOCX resume.' });
  }

  return forwardToAppsScript({
    type: 'career',
    name,
    email,
    phone,
    position,
    coverLetter,
    fileName: fileName.replace(/[^a-zA-Z0-9._-]/g, '_'),
    mimeType,
    fileContent
  }, res, 'We could not send your application right now. Please try again later.');
}

module.exports = { handleEnquiry, handleCareer };

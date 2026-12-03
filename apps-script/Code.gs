/**
 * MAHA ENVIRO SERVICES website form mailer.
 * Deploy this project as a Web App, executing as the Workspace owner.
 * Store MES_SHARED_SECRET in Project Settings > Script properties.
 */
const RECIPIENT = 'designs@mahaenviroservices.com';
const MAX_RESUME_BYTES = 3 * 1024 * 1024;

function doGet() {
  return jsonOutput({ success: true, service: 'Maha Enviro Services form mailer' });
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents;
    if (!raw) return jsonOutput({ success: false, message: 'Empty request.' });
    const data = JSON.parse(raw);
    const expectedSecret = PropertiesService.getScriptProperties().getProperty('MES_SHARED_SECRET');
    if (!expectedSecret || !data.secret || data.secret !== expectedSecret) {
      return jsonOutput({ success: false, message: 'Unauthorized request.' });
    }

    if (data.type === 'enquiry') return handleEnquiry(data);
    if (data.type === 'career') return handleCareer(data);
    return jsonOutput({ success: false, message: 'Unknown form type.' });
  } catch (err) {
    console.error(err && err.stack ? err.stack : err);
    return jsonOutput({ success: false, message: 'The form could not be processed.' });
  }
}

function handleEnquiry(data) {
  const name = requiredText(data.name, 120);
  const email = requiredEmail(data.email);
  const phone = requiredText(data.phone, 40);
  const message = requiredText(data.message, 5000);
  if (!name || !email || !phone || !message) {
    return jsonOutput({ success: false, message: 'Missing or invalid enquiry details.' });
  }

  const subject = 'Website enquiry: ' + safeSubject(name) + ' - ' + safeSubject(data.service || 'General enquiry');
  const body = [
    'NEW WEBSITE ENQUIRY — MAHA ENVIRO SERVICES', '',
    'Name: ' + name,
    'Company: ' + safeText(data.company || 'Not specified', 180),
    'Email: ' + email,
    'Phone: ' + phone,
    'Service: ' + safeText(data.service || 'General enquiry', 180),
    'Subject: ' + safeText(data.subject || 'Project requirement', 200),
    '', 'Requirements:', message,
    '', 'Submitted through mahaenviroservices.com'
  ].join('\n');

  MailApp.sendEmail({
    to: RECIPIENT,
    subject: subject,
    body: body,
    replyTo: email,
    name: 'Maha Enviro Services Website'
  });
  return jsonOutput({ success: true });
}

function handleCareer(data) {
  const name = requiredText(data.name, 120);
  const email = requiredEmail(data.email);
  const phone = requiredText(data.phone, 40);
  const position = requiredText(data.position, 180);
  const coverLetter = safeText(data.coverLetter || 'Not provided', 5000);
  const fileName = safeText(data.fileName || '', 180);
  const base64 = String(data.fileContent || '').replace(/^data:[^;]+;base64,/, '');

  if (!name || !email || !phone || !position || !fileName || !/\.(pdf|doc|docx)$/i.test(fileName) || !base64) {
    return jsonOutput({ success: false, message: 'Missing or invalid application details or resume.' });
  }

  const bytes = Utilities.base64Decode(base64);
  if (!bytes.length || bytes.length > MAX_RESUME_BYTES) {
    return jsonOutput({ success: false, message: 'Resume must be 3 MB or smaller.' });
  }

  const mimeType = safeMimeType(data.mimeType, fileName);
  const attachment = Utilities.newBlob(bytes, mimeType, fileName);
  const body = [
    'NEW CAREER APPLICATION — MAHA ENVIRO SERVICES', '',
    'Applicant: ' + name,
    'Email: ' + email,
    'Phone: ' + phone,
    'Position / Discipline: ' + position,
    '', 'Cover Letter / Message:', coverLetter,
    '', 'The applicant resume is attached.',
    'Submitted through mahaenviroservices.com'
  ].join('\n');

  MailApp.sendEmail({
    to: RECIPIENT,
    subject: 'Career application: ' + safeSubject(name) + ' - ' + safeSubject(position),
    body: body,
    replyTo: email,
    name: 'Maha Enviro Services Careers',
    attachments: [attachment]
  });
  return jsonOutput({ success: true });
}

function requiredText(value, max) {
  const text = safeText(value, max);
  return text ? text : '';
}
function requiredEmail(value) {
  const email = safeText(value, 180);
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : '';
}
function safeText(value, max) {
  return String(value == null ? '' : value).replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, max);
}
function safeSubject(value) {
  return safeText(value, 100).replace(/[\r\n]+/g, ' ');
}
function safeMimeType(value, fileName) {
  const mime = String(value || '').toLowerCase();
  if (mime === 'application/pdf' || mime === 'application/msword' || mime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') return mime;
  if (/\.pdf$/i.test(fileName)) return 'application/pdf';
  if (/\.docx$/i.test(fileName)) return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  return 'application/msword';
}
function jsonOutput(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

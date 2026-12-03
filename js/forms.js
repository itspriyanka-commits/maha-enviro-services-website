/**
 * MAHA ENVIRO SERVICES - Website form handlers.
 * Sends enquiry and career forms to same-origin Vercel serverless API routes.
 * The API routes forward submissions to the company's Google Apps Script mailer.
 */
const MES_CONFIG = {
  email: 'designs@mahaenviroservices.com',
  whatsappNumber: '919618458127',
  enquiryEndpoint: '/api/enquiry',
  careerEndpoint: '/api/career',
  maxResumeBytes: 3 * 1024 * 1024
};

document.addEventListener('DOMContentLoaded', () => {
  initEnquiryForm();
  initCareersForm();
  initResumeUpload();
  initUrlParamsPreFill();
});

function addHoneypot(form) {
  if (form.querySelector('[name="website"]')) return;
  const trap = document.createElement('input');
  trap.type = 'text';
  trap.name = 'website';
  trap.tabIndex = -1;
  trap.autocomplete = 'off';
  trap.setAttribute('aria-hidden', 'true');
  trap.style.cssText = 'position:absolute;left:-10000px;width:1px;height:1px;opacity:0;';
  form.appendChild(trap);
}

function setSubmitState(button, busy, busyText, originalHtml) {
  if (!button) return;
  button.disabled = busy;
  button.innerHTML = busy ? `<i class="fa-solid fa-spinner fa-spin"></i> ${busyText}` : originalHtml;
}

async function postJson(url, payload) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify(payload)
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result || result.success !== true) {
    throw new Error(result?.message || 'We could not submit your form. Please try again.');
  }
  return result;
}

function showEnquirySuccess(form) {
  form.innerHTML = `
    <div style="text-align:center;padding:2rem 1rem;">
      <div style="width:72px;height:72px;border-radius:50%;background:#dcfce7;color:#16a34a;display:inline-flex;align-items:center;justify-content:center;font-size:2.2rem;margin-bottom:1rem;">
        <i class="fa-solid fa-circle-check"></i>
      </div>
      <h3 style="color:var(--navy-900);font-size:1.4rem;font-weight:800;margin-bottom:.5rem;">Enquiry submitted successfully</h3>
      <p style="color:var(--gray-600);font-size:.95rem;line-height:1.6;">Thank you for contacting Maha Enviro Services. Your enquiry has been emailed to our team. We will get back to you soon.</p>
      <button type="button" class="btn btn-outline btn-md" id="submitAnotherEnquiry" style="margin-top:1rem;">Submit another enquiry</button>
    </div>`;
  form.querySelector('#submitAnotherEnquiry')?.addEventListener('click', () => window.location.reload());
}

function initEnquiryForm() {
  const forms = document.querySelectorAll('form.contact-enquiry-form, form#enquiryForm');
  forms.forEach(form => {
    if (form.dataset.mesBound === 'true') return;
    form.dataset.mesBound = 'true';
    addHoneypot(form);

    form.addEventListener('submit', async event => {
      event.preventDefault();
      const data = {
        name: form.querySelector('[name="fullName"]')?.value.trim() || '',
        company: form.querySelector('[name="companyName"]')?.value.trim() || '',
        email: form.querySelector('[name="email"]')?.value.trim() || '',
        phone: form.querySelector('[name="phone"]')?.value.trim() || '',
        service: form.querySelector('[name="service"]')?.value || 'General enquiry',
        subject: form.querySelector('[name="subject"]')?.value.trim() || 'Project requirement',
        message: form.querySelector('[name="message"]')?.value.trim() || '',
        website: form.querySelector('[name="website"]')?.value || ''
      };

      if (!data.name || !data.email || !data.phone || !data.message) {
        window.Toast?.show('error', 'Incomplete Form', 'Please fill in all required fields.');
        return;
      }
      if (!isValidEmail(data.email)) {
        window.Toast?.show('error', 'Invalid Email', 'Please enter a valid email address.');
        return;
      }

      const button = form.querySelector('button[type="submit"]');
      const original = button?.innerHTML || 'Submit Enquiry';
      setSubmitState(button, true, 'Sending enquiry...', original);
      try {
        await postJson(MES_CONFIG.enquiryEndpoint, data);
        window.Toast?.show('success', 'Enquiry Submitted', 'Your enquiry has been emailed to our team.');
        showEnquirySuccess(form);
      } catch (error) {
        setSubmitState(button, false, '', original);
        window.Toast?.show('error', 'Submission Failed', error.message);
        if (!window.Toast) alert(error.message);
      }
    });
  });
}

function initCareersForm() {
  const form = document.getElementById('careerApplicationForm');
  if (form) {
    addHoneypot(form);
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const name = form.querySelector('[name="fullName"]')?.value.trim() || '';
      const email = form.querySelector('[name="email"]')?.value.trim() || '';
      const phone = form.querySelector('[name="phone"]')?.value.trim() || '';
      const position = form.querySelector('[name="position"]')?.value || '';
      const coverLetter = form.querySelector('[name="coverLetter"]')?.value.trim() || 'Not provided';
      const resumeFile = form.querySelector('[name="resume"]')?.files?.[0];
      const website = form.querySelector('[name="website"]')?.value || '';

      if (!name || !email || !phone || !position) {
        window.Toast?.show('error', 'Missing Information', 'Please complete all required fields.');
        return;
      }
      if (!isValidEmail(email)) {
        window.Toast?.show('error', 'Invalid Email', 'Please enter a valid email address.');
        return;
      }
      if (!resumeFile) {
        window.Toast?.show('error', 'Resume Required', 'Please attach your resume in PDF, DOC or DOCX format.');
        return;
      }
      if (resumeFile.size > MES_CONFIG.maxResumeBytes) {
        window.Toast?.show('error', 'File Too Large', 'Your resume must be 3 MB or smaller.');
        return;
      }
      if (!/\.(pdf|doc|docx)$/i.test(resumeFile.name)) {
        window.Toast?.show('error', 'Invalid File', 'Please upload a PDF, DOC or DOCX resume.');
        return;
      }

      const button = form.querySelector('button[type="submit"]');
      const original = button?.innerHTML || 'Submit Application';
      setSubmitState(button, true, 'Sending application...', original);

      try {
        const fileContent = await readFileAsDataUrl(resumeFile);
        await postJson(MES_CONFIG.careerEndpoint, {
          name, email, phone, position, coverLetter, website,
          fileName: resumeFile.name,
          mimeType: resumeFile.type || 'application/octet-stream',
          fileContent
        });
        form.reset();
        const feedback = document.getElementById('uploadFileFeedback');
        if (feedback) feedback.textContent = '';
        window.Toast?.show('success', 'Application Submitted', 'Your application and resume have been emailed to our hiring team.');
        if (!window.Toast) alert('Your application and resume have been submitted successfully.');
      } catch (error) {
        window.Toast?.show('error', 'Submission Failed', error.message);
        if (!window.Toast) alert(error.message);
      } finally {
        setSubmitState(button, false, '', original);
      }
    });
  }

  document.querySelectorAll('.btn-apply-job').forEach(btn => {
    btn.addEventListener('click', () => {
      const jobTitle = btn.getAttribute('data-job-title');
      const positionSelect = document.getElementById('appPosition');
      if (positionSelect && jobTitle) {
        let option = Array.from(positionSelect.options).find(item => item.text.includes(jobTitle) || item.value === jobTitle);
        if (!option) {
          option = new Option(jobTitle, jobTitle, true, true);
          positionSelect.add(option);
        }
        positionSelect.value = option.value;
      }
      const inlineForm = document.getElementById('careerApplicationBox');
      if (inlineForm) inlineForm.scrollIntoView({ behavior: 'smooth' });
      else window.ModalManager?.open('careerApplicationModal');
    });
  });
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('We could not read your resume. Please choose the file again.'));
    reader.readAsDataURL(file);
  });
}

function initResumeUpload() {
  document.querySelectorAll('.file-upload-box').forEach(box => {
    const input = box.querySelector('input[type="file"]');
    const feedback = box.querySelector('.file-feedback') || document.getElementById('uploadFileFeedback');
    box.addEventListener('click', event => {
      if (event.target !== input) input?.click();
    });
    ['dragenter', 'dragover'].forEach(name => box.addEventListener(name, event => {
      event.preventDefault();
      box.classList.add('dragover');
    }));
    ['dragleave', 'drop'].forEach(name => box.addEventListener(name, event => {
      event.preventDefault();
      box.classList.remove('dragover');
    }));
    box.addEventListener('drop', event => {
      if (event.dataTransfer.files.length && input) {
        input.files = event.dataTransfer.files;
        displaySelectedFile(input.files[0], feedback);
      }
    });
    input?.addEventListener('change', () => {
      if (input.files.length) displaySelectedFile(input.files[0], feedback);
    });
  });
}

function displaySelectedFile(file, feedback) {
  if (!feedback) return;
  if (!/\.(pdf|doc|docx)$/i.test(file.name)) {
    window.Toast?.show('error', 'Invalid File Type', 'Please upload a PDF, DOC or DOCX document.');
    feedback.textContent = '';
    return;
  }
  if (file.size > MES_CONFIG.maxResumeBytes) {
    window.Toast?.show('error', 'File Too Large', 'Your resume must be 3 MB or smaller.');
    feedback.textContent = '';
    return;
  }
  const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
  feedback.textContent = `${file.name} (${sizeMB} MB)`;
}

function initUrlParamsPreFill() {
  const serviceParam = new URLSearchParams(window.location.search).get('service');
  if (!serviceParam) return;
  const serviceSelect = document.getElementById('enquiryService') || document.querySelector('form#enquiryForm [name="service"]');
  if (!serviceSelect) return;
  const option = Array.from(serviceSelect.options).find(item => item.text.toLowerCase().includes(serviceParam.toLowerCase()) || item.value.toLowerCase().includes(serviceParam.toLowerCase()));
  if (option) serviceSelect.value = option.value;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

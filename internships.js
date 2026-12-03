(() => {
  const form = document.getElementById('internship-form');
  const toggleBtn = document.getElementById('toggle-resume-template');
  const templatePanel = document.getElementById('resume-template-panel');
  const downloadBtn = document.getElementById('download-resume-template');

  const SAMPLE_TEMPLATE_TEXT = [
    'YOUR FULL NAME',
    'City, State: Kakinada, Andhra Pradesh, India',
    'Phone / WhatsApp: +91 9XXXXXXXXX | Email: you@example.com | GitHub: https://github.com/username',
    '',
    'TARGET INTERNSHIP TRACK',
    'Full-Stack / Frontend / Backend / AI & RAG Intern — Ishiva Digital Technologies',
    'Age Eligibility: 18+ Confirmed',
    '',
    'EDUCATION',
    'B.Tech / Degree in Computer Science / Data Science — College Name (Expected Year) | CGPA: X.XX',
    '',
    'TECHNICAL SKILLS',
    '- Frontend: HTML5, CSS3, Responsive Design, JavaScript (ES6+), React / Next.js',
    '- Backend: Node.js / Express or Python / FastAPI, REST APIs, SQL / SQLite',
    '- Tools & Deployment: Git, GitHub, Cloudflare / Linux, Testing',
    '',
    'PROJECTS (2-3 REAL PROJECTS WITH LINKS)',
    '1. Project Title — Live / GitHub URL',
    '   - What problem it solves, frontend + backend stack used, and measurable outcome.',
    '2. Project Title — Live / GitHub URL',
    '   - API / database / AI integration details and what you built individually.',
    '',
    'PREFERRED WORK MODE & AVAILABILITY',
    'Location Preference: Kakinada (On-Site / Hybrid) OR Andhra Pradesh / India (Remote)',
    'Availability: Hours per week & start date'
  ].join('\n');

  if (toggleBtn && templatePanel) {
    toggleBtn.addEventListener('click', () => {
      const opening = templatePanel.hidden;
      templatePanel.hidden = !opening;
      toggleBtn.setAttribute('aria-expanded', String(opening));
      toggleBtn.textContent = opening ? 'Hide Resume Template' : 'Preview Resume Template';
    });
  }

  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      const blob = new Blob([SAMPLE_TEMPLATE_TEXT], {type: 'text/plain;charset=utf-8'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ishiva-student-resume-template.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  if (!form) return;

  const cvInput = document.getElementById('cv-input');
  const cvMeta = document.getElementById('cv-meta');
  const cvPreviewWrap = document.getElementById('cv-preview-wrap');
  const cvPreviewTitle = document.getElementById('cv-preview-title');
  const cvPreviewTag = document.getElementById('cv-preview-tag');
  const cvPreviewFrame = document.getElementById('cv-preview-frame');
  const cvPreviewNote = document.getElementById('cv-preview-note');
  const statusEl = document.getElementById('intern-status');
  const submitBtn = document.getElementById('intern-submit-btn');

  const MAX_CV_BYTES = 2 * 1024 * 1024;
  const ALLOWED_EXT = /\.(pdf|doc|docx)$/i;
  const MIME_BY_EXT = {
    '.pdf': 'application/pdf',
    '.doc': 'application/msword',
    '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  };

  let activePreviewUrl = null;

  function clearCvPreview() {
    if (activePreviewUrl) {
      URL.revokeObjectURL(activePreviewUrl);
      activePreviewUrl = null;
    }
    if (cvPreviewWrap) cvPreviewWrap.hidden = true;
    if (cvPreviewFrame) {
      cvPreviewFrame.hidden = true;
      cvPreviewFrame.removeAttribute('src');
    }
    if (cvPreviewNote) {
      cvPreviewNote.hidden = true;
      cvPreviewNote.textContent = '';
    }
  }

  function showCvPreview(file) {
    clearCvPreview();
    if (!cvPreviewWrap) return;
    const extMatch = file.name.toLowerCase().match(ALLOWED_EXT);
    const ext = extMatch ? extMatch[1].toUpperCase() : 'FILE';
    if (cvPreviewTitle) cvPreviewTitle.textContent = `${file.name} (${formatBytes(file.size)})`;
    if (cvPreviewTag) cvPreviewTag.textContent = ext;

    if (ext === 'PDF' && cvPreviewFrame) {
      activePreviewUrl = URL.createObjectURL(file);
      cvPreviewFrame.src = `${activePreviewUrl}#view=FitH`;
      cvPreviewFrame.hidden = false;
    } else if (cvPreviewNote) {
      cvPreviewNote.textContent = `${ext} file verified and ready to upload. (Inline preview renders directly for PDF files; Word files attach cleanly on submission.)`;
      cvPreviewNote.hidden = false;
    }
    cvPreviewWrap.hidden = false;
  }

  function setStatus(message, isError = false) {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.className = `intern-status ${isError ? 'is-error' : 'is-success'}`;
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function arrayBufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    const chunkSize = 0x8000;
    let binary = '';
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
  }

  function checkedValues(name) {
    return [...form.querySelectorAll(`input[name="${name}"]:checked`)].map(el => el.value);
  }

  if (cvInput && cvMeta) {
    cvInput.addEventListener('change', () => {
      const file = cvInput.files && cvInput.files[0];
      if (!file) {
        clearCvPreview();
        cvMeta.textContent = 'No file attached yet. Upload your PDF resume to preview it before submitting.';
        return;
      }
      if (!ALLOWED_EXT.test(file.name)) {
        clearCvPreview();
        cvMeta.textContent = `Unsupported file "${file.name}". Please choose a .pdf, .doc, or .docx file.`;
        return;
      }
      if (file.size <= 0 || file.size > MAX_CV_BYTES) {
        clearCvPreview();
        cvMeta.textContent = `"${file.name}" is ${formatBytes(file.size)}. Maximum allowed size is 2 MB.`;
        return;
      }
      cvMeta.textContent = `Attached: ${file.name} (${formatBytes(file.size)})`;
      showCvPreview(file);
    });
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    setStatus('', false);

    const name = String(form.elements.name.value || '').trim();
    const email = String(form.elements.email.value || '').trim();
    const phone = String(form.elements.phone.value || '').trim();
    const workLocation = String(form.elements.workLocation.value || '').trim();
    const college = String(form.elements.college.value || '').trim();
    const internshipType = String(form.elements.internshipType.value || '').trim();
    const portfolioUrl = String(form.elements.portfolioUrl.value || '').trim();
    const about = String(form.elements.about.value || '').trim();
    const age18Confirmed = Boolean(form.elements.age18Confirmed.checked);
    const company = String(form.elements.company.value || '').trim();
    const frontendSkills = checkedValues('frontendSkills');
    const backendSkills = checkedValues('backendSkills');
    const file = cvInput && cvInput.files ? cvInput.files[0] : null;
    const phoneDigits = phone.replace(/\D/g, '');

    if (!name || name.length < 2) {
      setStatus('Please enter your full name.', true);
      form.elements.name.focus();
      return;
    }
    if (!email || !/^[^\s<>@,;]+@[^\s<>@,;]+\.[^\s<>@,;]{2,}$/.test(email)) {
      setStatus('Please enter a valid email address.', true);
      form.elements.email.focus();
      return;
    }
    if (!/^[+\d\s().-]{7,24}$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
      setStatus('Please enter a valid contact number (phone or WhatsApp).', true);
      form.elements.phone.focus();
      return;
    }
    if (!workLocation) {
      setStatus('Please choose where you can work with Ishiva from the location dropdown.', true);
      form.elements.workLocation.focus();
      return;
    }
    if (!internshipType) {
      setStatus('Please choose the internship track you are applying for.', true);
      form.elements.internshipType.focus();
      return;
    }
    if (frontendSkills.length === 0) {
      setStatus('Please select at least one frontend skill.', true);
      return;
    }
    if (backendSkills.length === 0) {
      setStatus('Please select at least one backend skill.', true);
      return;
    }
    if (!file) {
      setStatus('Please attach your CV / Resume file (PDF, DOC, or DOCX).', true);
      if (cvInput) cvInput.focus();
      return;
    }
    if (!ALLOWED_EXT.test(file.name)) {
      setStatus('Your CV must be a PDF, DOC, or DOCX file.', true);
      if (cvInput) cvInput.focus();
      return;
    }
    if (file.size <= 0 || file.size > MAX_CV_BYTES) {
      setStatus('Your CV file must be under 2 MB.', true);
      if (cvInput) cvInput.focus();
      return;
    }
    if (about.length < 20) {
      setStatus('Please write at least 20 characters about yourself, your skills, and goals.', true);
      form.elements.about.focus();
      return;
    }
    if (!age18Confirmed) {
      setStatus('You must confirm that you are 18 years of age or older to apply.', true);
      form.elements.age18Confirmed.focus();
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    setStatus('Uploading CV and submitting application…', false);

    try {
      const buffer = await file.arrayBuffer();
      const extMatch = file.name.toLowerCase().match(ALLOWED_EXT);
      const mimeType = file.type || (extMatch ? MIME_BY_EXT[extMatch[0]] : 'application/pdf');
      const contentBase64 = arrayBufferToBase64(buffer);

      const response = await fetch('/api/internship', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          company,
          name,
          email,
          phone,
          workLocation,
          college,
          internshipType,
          portfolioUrl,
          frontendSkills,
          backendSkills,
          about,
          age18Confirmed,
          cv: {
            filename: file.name,
            mimeType,
            contentBase64
          }
        })
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok || !payload.id) {
        throw new Error(payload.error || 'Submission failed. Please check your details and try again.');
      }

      form.reset();
      clearCvPreview();
      if (cvMeta) cvMeta.textContent = 'No file attached yet. Upload your PDF resume to preview it before submitting.';
      setStatus(`Application received (Ref: ${payload.id.slice(0, 8)}). We review every CV carefully and reply via email or phone.`, false);
    } catch (error) {
      setStatus(error.message || 'Could not submit application right now. Please try again.', true);
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
})();

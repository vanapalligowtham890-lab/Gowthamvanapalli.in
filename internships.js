(() => {
  const form = document.getElementById('internship-form');
  if (!form) return;

  const cvInput = document.getElementById('cv-input');
  const cvMeta = document.getElementById('cv-meta');
  const statusEl = document.getElementById('intern-status');
  const submitBtn = document.getElementById('intern-submit-btn');

  const MAX_CV_BYTES = 2 * 1024 * 1024;
  const ALLOWED_EXT = /\.(pdf|doc|docx)$/i;
  const MIME_BY_EXT = {
    '.pdf': 'application/pdf',
    '.doc': 'application/msword',
    '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  };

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
        cvMeta.textContent = 'No file attached yet. Select your PDF, DOC, or DOCX resume.';
        return;
      }
      if (!ALLOWED_EXT.test(file.name)) {
        cvMeta.textContent = `Unsupported file "${file.name}". Please choose a .pdf, .doc, or .docx file.`;
        return;
      }
      if (file.size > MAX_CV_BYTES) {
        cvMeta.textContent = `"${file.name}" is ${formatBytes(file.size)}. Maximum allowed size is 2 MB.`;
        return;
      }
      cvMeta.textContent = `Attached: ${file.name} (${formatBytes(file.size)})`;
    });
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    setStatus('', false);

    const name = String(form.elements.name.value || '').trim();
    const email = String(form.elements.email.value || '').trim();
    const city = String(form.elements.city.value || '').trim();
    const phone = String(form.elements.phone.value || '').trim();
    const internshipType = String(form.elements.internshipType.value || '').trim();
    const portfolioUrl = String(form.elements.portfolioUrl.value || '').trim();
    const about = String(form.elements.about.value || '').trim();
    const age18Confirmed = Boolean(form.elements.age18Confirmed.checked);
    const company = String(form.elements.company.value || '').trim();
    const frontendSkills = checkedValues('frontendSkills');
    const backendSkills = checkedValues('backendSkills');
    const file = cvInput && cvInput.files ? cvInput.files[0] : null;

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
          city,
          phone,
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
      if (cvMeta) cvMeta.textContent = 'No file attached yet. Select your PDF, DOC, or DOCX resume.';
      setStatus(`Application received (Ref: ${payload.id.slice(0, 8)}). We review every CV carefully and reply via email.`, false);
    } catch (error) {
      setStatus(error.message || 'Could not submit application right now. Please try again.', true);
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
})();

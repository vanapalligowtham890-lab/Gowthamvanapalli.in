const PROJECTS = {
  "ishiva": {
    "title": "Ishiva Digital Technologies",
    "label": "Digital services & web development",
    "intro": "Ishiva brings website development, interface design and workflow automation together. Explore our services and website templates to find a clear starting point for your next digital project.",
    "cover": "assets/ishiva-logo.svg",
    "brandKind": "logo",
    "brandName": "ishiva",
    "alt": "Ishiva Digital Technologies logo",
    "question": "A practical starting point for your next build.",
    "story": [
      "Ishiva Digital Technologies is a digital services company founded by Gowtham Vanapalli. We help businesses shape their online presence, build useful applications and simplify everyday workflows.",
      "The website brings services, portfolio work and a template catalog into one place. Visitors can explore a ready-made design or start a conversation about a custom build, with their audience, content and priorities guiding the next step."
    ],
    "stack": "Next.js, JavaScript, SQLite",
    "metrics": [
      [
        "01",
        "Explore our services"
      ],
      [
        "02",
        "Choose a starting point"
      ],
      [
        "03",
        "Discuss your project"
      ]
    ],
    "source": "https://github.com/chittlusai/Ishiva-new-",
    "workflowTitle": "From an idea to a clear next step.",
    "workflowIntro": "Whether you need a new website, a clearer interface or a simpler workflow, start with the problem you want to solve."
  },
  "ira-ai": {
    "title": "IRA AI",
    "label": "RAG AI Chatbot & Learning Assistant",
    "intro": "IRA AI is a RAG-powered AI chatbot and API-driven study companion built for both kids and adults—combining playful cartoon-style voice learning for children with playful math and science sessions for adults.",
    "cover": "assets/logos/ira-ai-original.svg",
    "brandKind": "ira",
    "brandName": "ira",
    "alt": "IRA AI original logo",
    "question": "How IRA AI adapts for kids and adults",
    "story": [
      "IRA AI pairs Retrieval-Augmented Generation (RAG) with real-time API integrations so chat responses stay grounded in verified study notes, lesson modules, and structured knowledge.",
      "Its dedicated Learning Mode adapts to who is studying. For kids, IRA AI interacts through a lively cartoon-style voice and playful storytelling exercises that make curiosity feel like play. For teens and adults, it shifts into playful math and playful science problem-solving with step-by-step explanations and interactive Q&A."
    ],
    "stack": "RAG Pipeline, REST APIs, Cartoon Voice Interaction, LLM Reasoning",
    "metrics": [
      [
        "01",
        "Retrieve RAG context"
      ],
      [
        "02",
        "Adapt kid or adult mode"
      ],
      [
        "03",
        "Learn through play"
      ]
    ],
    "workflowTitle": "Inside the RAG & Learning Mode flow.",
    "workflowIntro": "Every question passes through retrieval grounding before switching voice tone, difficulty, and playful examples.",
    "source": "https://github.com/chittlusai/ira-ai-"
  },
  "agent-prayath": {
    "title": "Agent Prayath",
    "label": "Desktop AI coding assistant",
    "intro": "Agent Prayath turns a written programming question or a selected screen region into code you can inspect and discuss.",
    "question": "From a screen selection to a code review",
    "story": [
      "A programming question often starts outside the editor. Agent Prayath brings text entry and rectangular screen capture into one Windows desktop interface. The user selects a language and supplies the question. The Python application sends the text or image to a configured model through Gemini or OpenRouter.",
      "The draft becomes the starting point for review. Separate actions request suggested test cases and viva preparation notes, so a learner can examine edge cases and explain the approach. The desktop client can also transfer code into an editor."
    ],
    "stack": "Python, CustomTkinter, Pillow, Gemini, OpenRouter",
    "metrics": [
      [
        "01",
        "Capture a question"
      ],
      [
        "02",
        "Generate code"
      ],
      [
        "03",
        "Review the solution"
      ]
    ],
    "source": "https://github.com/chittlusai/adgent-alpha-paryath-",
    "cover": null,
    "brandKind": "prayath",
    "alt": "Agent Prayath product mark"
  },
  "samvad-ai": {
    "title": "Samvad AI",
    "label": "Voice Calling Platform",
    "intro": "Voice conversations are the primary bridge between universities and Indian families.",
    "cover": "assets/logos/samvad-ai-official.webp",
    "brandKind": "logo",
    "brandName": "samvad",
    "secondary": "assets/cases/samvad-ai-3.webp",
    "alt": "Samvad AI — संवाद logo",
    "question": "Inside the project",
    "story": [
      "Voice conversations are the primary bridge between universities and Indian families. Samvad AI integrates sovereign Indian speech engines—Gnani Prisma STT and Gnani Timbre TTS—with Google Gemini 2.5 reasoning and SQLite SHA-256 hash caching. Deployed for the Aditya University Parent Admissions Desk, it conducts empathetic multi-turn consultations in natural Telugu with gender-accurate honorifics, instant 0ms cached playback, and automated WhatsApp follow-up slips."
    ],
    "stack": "Gnani Prisma, Timbre, Gemini 2.5, Next.js 15, SQLite WAL",
    "metrics": [
      [
        "01",
        "Recognise speech"
      ],
      [
        "02",
        "Resolve intent"
      ],
      [
        "03",
        "Speak reply"
      ]
    ]
  },
  "bhasha-setu": {
    "title": "Bhasha Setu",
    "label": "Real-Time Speech Bridge",
    "intro": "Bhasha Setu eliminates language barriers across India by enabling low-latency, two-way voice communication across regional dialects.",
    "cover": "assets/logos/bhasha-setu-official.webp",
    "brandKind": "logo",
    "brandName": "bhasha",
    "secondary": "assets/cases/bhasha-setu-3.webp",
    "alt": "Bhasha Setu — भाषा सेतु logo",
    "question": "Inside the project",
    "story": [
      "Bhasha Setu eliminates language barriers across India by enabling low-latency, two-way voice communication across regional dialects. Built over full-duplex WebSockets with streaming PCM audio pipelines, it preserves native honorifics and conversational context under 300ms roundtrip latency."
    ],
    "stack": "Indic FastConformer, WebSockets, Python, FastAPI",
    "metrics": [
      [
        "01",
        "Listen"
      ],
      [
        "02",
        "Translate"
      ],
      [
        "03",
        "Play translation"
      ]
    ]
  },
  "admissions-crm": {
    "title": "Admissions CRM",
    "label": "Telephony Lead Matrix",
    "intro": "Engineered with Next.js 15 App Router and SQLite in Write-Ahead Log mode, this platform ingests automated phone consultations, scores parental priorities, verifies strict privacy boundaries with synthetic data, and dispatches instant counseling slips via WhatsApp.",
    "cover": "assets/logos/admissions-crm.svg",
    "secondary": "assets/cases/admissions-crm-3.webp",
    "alt": "Admissions CRM product mark",
    "question": "Inside the project",
    "story": [
      "Engineered with Next.js 15 App Router and SQLite in Write-Ahead Log mode, this platform ingests automated phone consultations, scores parental priorities, verifies strict privacy boundaries with synthetic data, and dispatches instant counseling slips via WhatsApp."
    ],
    "stack": "Next.js 15, TypeScript, Tailwind CSS, SQLite WAL",
    "metrics": [
      [
        "01",
        "New enquiry"
      ],
      [
        "02",
        "Counsellor review"
      ],
      [
        "03",
        "Follow-up"
      ]
    ]
  },
  "lead-matrix": {
    "title": "Lead Matrix Pro",
    "label": "Automation Pipeline",
    "intro": "High-throughput asynchronous enrichment engine combining concurrent prospect scraping, LLM-driven Ideal Customer Profile scoring, and deterministic SHA-256 + fuzzy deduplication to scale enterprise outreach 10x.",
    "cover": "assets/logos/lead-matrix-original.png",
    "brandKind": "logo",
    "secondary": "assets/cases/lead-matrix-3.webp",
    "alt": "Lead Matrix application icon",
    "question": "Inside the project",
    "story": [
      "High-throughput asynchronous enrichment engine combining concurrent prospect scraping, LLM-driven Ideal Customer Profile scoring, and deterministic SHA-256 + fuzzy deduplication to scale enterprise outreach 10x."
    ],
    "stack": "Python Asyncio, LLM Extraction, SHA-256 Dedupe",
    "metrics": [
      [
        "01",
        "Collect leads"
      ],
      [
        "02",
        "Extract fields"
      ],
      [
        "03",
        "Deduplicate"
      ]
    ]
  }
};
const dashboardNotes = {
  'ishiva': ["Explore website and application development, brand and interface design, search and content, digital marketing, and workflow automation in Kakinada, Andhra Pradesh.","Browse the portfolio and template catalog for a visual direction. Students 18+ can also apply for structured frontend, backend, full-stack, and AI internships.","Share your goals, existing website or references, and preferred timeline. Use the enquiry to discuss scope, deliverables and the next steps with Ishiva before work begins."],
  'ira-ai': ['Retrieve accurate syllabus and reference context using RAG and API lookups.', 'Engage children using cartoon-style voice responses and playful learning prompts.', 'Help adults master concepts through playful math and playful science challenges.'],
  'agent-prayath': ['Enter text or select a region of the screen.', 'Choose a target language and generate a draft with the configured model.', 'Inspect the code and request suggested test cases or viva notes.'],
  'samvad-ai': ['Transcribe the caller’s question.', 'Resolve the question against admissions information.', 'Return speech or hand the call to a counsellor.'],
  'bhasha-setu': ['Capture an utterance.', 'Translate into the target language.', 'Return the translated turn to the listener.'],
  'admissions-crm': ['Capture the enquiry.', 'Review the applicant’s request.', 'Track the next counselling action.'],
  'lead-matrix': ['Gather source records.', 'Identify consistent fields.', 'Group repeated records before export.'],
};

function studioPages(projects) {
  const entries = Object.entries(projects);
  const pages = {
    apps: ['Apps directory', entries.map(([slug,p]) => '<a href="/case/'+slug+'">'+p.title+' — '+p.label+' →</a>').join('')+'<a href="/ishiva-digital-technologies">Ishiva Digital Technologies (Kakinada, AP) →</a><a href="/blogs/internships">Software Internships in Andhra Pradesh &amp; India (18+) →</a><a href="https://github.com/vanapalligowtham890-lab">Browse public repositories ↗</a>'],
    architecture: ['Engineering stack', entries.filter(([,p]) => p.stack).map(([,p]) => '<details open><summary>'+p.title+'</summary><p>'+p.stack+'</p></details>').join('')+'<p>Learn how we build and deploy production AI and full-stack software across <a href="/ishiva-digital-technologies">Ishiva Digital Technologies</a> and <a href="/blogs">our engineering blog</a>.</p>'],
    faq: ['Common questions','<details open><summary>Who is Gowtham Vanapalli?</summary><p>Gowtham Vanapalli is an AI engineer, full-stack builder, and founder of Ishiva Digital Technologies in Kakinada, Andhra Pradesh, India—building voice AI (Samvad AI), speech translation (Bhasha Setu), RAG chatbots (IRA AI), and production web systems.</p></details><details open><summary>How do I apply for software internships in Andhra Pradesh &amp; India at Ishiva?</summary><p>Apply directly on <a href="/blogs/internships">/blogs/internships</a>. Applicants must be 18+, provide an active phone number, choose a work location with Ishiva (Kakinada, Andhra Pradesh, or Remote India), select at least one frontend and one backend skill, preview/upload a CV/resume, and write about themselves.</p></details><details><summary>What does Ishiva Digital Technologies build?</summary><p>Ishiva Digital Technologies builds custom websites, web applications, technical SEO, brand interfaces, and workflow automation for clients in Kakinada, Andhra Pradesh, and nationwide across India. <a href="/ishiva-digital-technologies">Explore Ishiva →</a></p></details><details><summary>How do I watch the agents build?</summary><p>The build starts when the page opens. You can scroll while the agents place each section.</p></details><details><summary>How do I propose a collaboration?</summary><a href="/build">Submit a brief →</a></details>'],
    build: ['Build with me','<form class="contact-form"><div class="hp-field" aria-hidden="true"><label><span>Leave blank</span><input name="company" tabindex="-1" autocomplete="off"></label></div><label><span>Your name</span><input name="name" autocomplete="name" required placeholder="How should I address you?"></label><label><span>Reply email</span><input type="email" name="contact" autocomplete="email" required placeholder="you@example.com"></label><label><span>What should we build?</span><textarea name="idea" rows="5" required placeholder="Share your idea, goals or timeline."></textarea></label><button class="button button--dark" type="submit">Submit project brief <span>→</span></button><p class="form-status" role="status" aria-live="polite"></p></form>']
  };
  return pages;
}

function configureStudio(projects) {
  const pages = studioPages(projects);
  for (const [key,[title,content]] of Object.entries(pages)) {
    if (document.querySelector(`[data-page="${key}"]`)) continue;
    const section = document.createElement('section');
    section.className = 'page studio-page';
    section.dataset.page = key;
    section.hidden = true;
    section.innerHTML = '<h1>'+title+'</h1><div>'+content+'</div>';
    document.querySelector('main').append(section);
  }
  const form = document.querySelector('[data-page="build"] form');
  if (form) {
    form.onsubmit = async event => {
      event.preventDefault();
      const button = form.querySelector('button[type="submit"], button');
      const status = form.querySelector('[role="status"]');
      if (button) button.disabled = true;
      if (status) status.textContent = 'Sending…';
      try {
        const response = await fetch('/api/build-request', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
        const payload = await response.json().catch(() => ({}));
        if (!response.ok || !payload.id) throw new Error(payload.error || 'Submission failed. Your draft is here to retry.');
        form.reset();
        if (status) status.textContent = 'Your brief was received.';
      } catch (error) { if (status) status.textContent = error.message || 'Submission failed. Your draft is here to retry.'; }
      finally { if (button) button.disabled = false; }
    };
  }
}
  function caseMarkup(slug) {
    const safeSlug = Object.hasOwn(PROJECTS, slug) ? slug : 'samvad-ai';
    const data = PROJECTS[safeSlug];
    const notes = Object.hasOwn(dashboardNotes, safeSlug) ? dashboardNotes[safeSlug] : null;
    return `
      <header class="case-hero${safeSlug === 'ishiva' ? ' case-hero--ishiva' : ''}"><div><p class="eyebrow">${data.label}</p><h1 id="case-title">${safeSlug === 'ishiva' ? '<span>Ishiva Digital</span> <span>Technologies</span>' : data.title}</h1></div><p>${data.intro}</p></header>
      <figure class="case-cover${data.brandKind ? ' project-brand' : ''}${data.brandKind === 'prayath' ? ' project-brand--prayath' : ''}${data.brandName ? ' project-brand--' + data.brandName : ''}">${data.brandKind === 'ira' ? '<span class="ira-brand" role="img" aria-label="IRA AI original application logo"><img src="/assets/logos/ira-ai-original.svg" width="44" height="44" alt="" aria-hidden="true"><span aria-hidden="true">IRA <b>AI</b></span></span>' : data.brandKind === 'prayath' ? '<span class="prayath-wordmark" role="img" aria-label="Agent Prayath application wordmark">&gt;_ AGENT PRAYATH</span>' : `<img${data.brandKind === 'logo' ? ' class="project-logo"' : ''} src="${data.cover}" alt="${data.alt}" decoding="async">`}</figure>
      ${data.story ? `<section class="case-copy${safeSlug === 'ishiva' ? ' case-copy--ishiva' : ''}"><h2>${data.question}</h2><div>${data.story.map(p => `<p>${p}</p>`).join('')}<div class="case-metrics">${data.metrics.map(([n,l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('')}</div></div></section>
      <section class="project-dashboard${safeSlug === 'ishiva' ? ' project-dashboard--ishiva' : ''}"><p class="eyebrow">${safeSlug === 'ishiva' ? 'HOW TO GET STARTED' : 'Workflow dashboard · illustrative walkthrough'}</p><h2>${data.workflowTitle || data.title}</h2>${data.workflowIntro ? `<p class="workflow-intro">${data.workflowIntro}</p>` : ''}${data.metrics.map(([number, step], i) => `<details ${i === 0 ? 'open' : ''}><summary>${number} · ${step}</summary><p>${notes?.[i] || step}</p></details>`).join('')}<p class="case-stack">Stack · ${data.stack}</p>${safeSlug === 'ishiva' ? '<a class="case-enquiry" href="/ishiva-digital-technologies#contact">Discuss a project with Ishiva <span aria-hidden="true">↗</span></a>' : ''}</section>` : ''}
      ${data.source ? `<p class="section-pad"><a class="button button--dark" href="${data.source}">Explore the ${data.title} repository</a></p>` : `<figure class="case-secondary"><img src="${data.secondary}" alt="${data.title} project reference" loading="lazy" decoding="async"><figcaption>${data.title} · Project reference</figcaption></figure>`}`;
  }


if (typeof module !== "undefined") module.exports = {PROJECTS, caseMarkup, studioPages};

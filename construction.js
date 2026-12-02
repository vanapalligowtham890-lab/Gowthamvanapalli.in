// Reattach the original nodes so form state and event listeners survive the build.
function planSection(root) {
  const steps = [];
  function unpack(parent) {
    for (const child of [...parent.childNodes]) {
      child.remove();
      if (child.nodeType === Node.TEXT_NODE) {
        const words = child.data.match(/\s*\S+\s*|\s+/g) || [];
        child.data = '';
        steps.push(() => { parent.append(child); return parent; });
        for (const word of words) steps.push(() => { child.appendData(word); return parent; });
      } else {
        steps.push(() => { parent.append(child); return child.nodeType === 1 ? child : parent; });
        if (child.nodeType === 1 && !child.matches('form,input,select,textarea,svg')) unpack(child);
      }
    }
  }
  unpack(root);
  return steps;
}

function startConstruction(projects, showPage, initial) {
  const overlay = document.querySelector('#builder');
  const status = overlay?.querySelector('#build-status');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (!overlay || !status || reduced) {
    overlay?.remove();
    document.documentElement.classList.remove('is-booting');
    return;
  }
  const pages = [...document.querySelectorAll('main > [data-page]')]
    .filter(el => el.dataset.page !== 'case').map(el => ({page:el.dataset.page}));
  pages.push(...Object.keys(projects).map(project => ({page:'case',project})));
  const tour = [initial,...pages.filter(p => p.page !== initial.page || p.project !== initial.project)];
  const agents = ['Layout','Editorial','Assembly'].map((role,i) => {
    const cursor = document.createElement('div');
    cursor.className = 'build-cursor';
    cursor.style.setProperty('--cursor',['#d8ff44','#ffa17c','#87d4ff'][i]);
    cursor.innerHTML = '<b>➤</b><span>'+role+'</span>';
    overlay.querySelector('#build-cursors')?.append(cursor);
    return {cursor,x:innerWidth/2,y:innerHeight/2,vx:0,vy:0,jobs:[],done:0,target:null};
  });
  const controls = new AbortController();
  let manualScroll = false, scene = -1, frame, closed = false;
  const started = performance.now();
  let last = started;
  for (const name of ['wheel','touchstart','pointerdown','keydown']) {
    addEventListener(name,()=>{manualScroll=true;},{passive:true,signal:controls.signal});
  }
  function run(agent,fraction) {
    const end = Math.ceil(agent.jobs.length*fraction);
    while (agent.done < end) agent.target = agent.jobs[agent.done++]();
  }
  function completePage() { agents.forEach(a=>run(a,1)); }
  function prepare(i) {
    completePage();
    const entry = tour[i];
    showPage(entry.page,{project:entry.project,keepScroll:true});
    if (!manualScroll) scrollTo({top:0,behavior:'instant'});
    const page = document.querySelector('main > .is-active');
    const host = page?.querySelector('.case-study') || page;
    const sections = host ? [...host.children] : [];
    agents.forEach(a=>{a.jobs=[];a.done=0;a.target=null;});
    // Anchor each section's position before giving its subtree to a worker.
    sections.forEach((el,n)=>{
      const anchor=document.createComment('section');
      el.replaceWith(anchor);
      const agent=agents[n%agents.length];
      agent.jobs.push(()=>{anchor.replaceWith(el);return el;},...planSection(el));
    });
    if(i===0){
      const header = document.querySelector('.site-header');
      const tools = document.querySelector('.studio-tools');
      if(header) agents[0].jobs.unshift(...planSection(header));
      if(tools) agents[1].jobs.unshift(...planSection(tools));
    }
    status.textContent = 'Building '+(entry.project || entry.page).replaceAll('-',' ');
  }
  function finish() {
    if(closed) return;
    closed=true;
    completePage();
    cancelAnimationFrame(frame);
    clearTimeout(deadline);
    controls.abort();
    overlay.remove();
    document.documentElement.classList.remove('is-booting');
    showPage(initial.page,{project:initial.project,keepScroll:true});
    scrollTo({top:0,behavior:'instant'});
  }
  function tick(now) {
    const elapsed=now-started;
    if(elapsed>=15000) return finish();
    const dt=Math.min(.032,(now-last)/1000);
    last=now;
    const span=14400/tour.length;
    const phase=Math.max(0,(elapsed-400)/span);
    if(elapsed>=400) {
      const next=Math.min(tour.length-1,Math.floor(phase));
      while(scene<next) prepare(++scene);
      overlay.classList.add('agents-live');
      for(const [i,a] of agents.entries()) {
        run(a,Math.min(1,(phase-next)*1.05));
        if(!a.target) continue;
        const rect=a.target.getBoundingClientRect();
        const tx=Math.max(4,Math.min(innerWidth-90,rect.left+rect.width*(.18+i*.23)));
        const ty=Math.max(12,Math.min(innerHeight-65,rect.top+12+i*8));
        for(let k=0;k<3;k++){
          a.vx+=((tx-a.x)*390-a.vx*32)*dt/3;
          a.vy+=((ty-a.y)*390-a.vy*32)*dt/3;
          a.x+=a.vx*dt/3;a.y+=a.vy*dt/3;
        }
        a.cursor.style.transform='translate3d('+a.x+'px,'+a.y+'px,0)';
      }
      if(!manualScroll){
        const target=agents.find(a=>a.target?.getBoundingClientRect().top>innerHeight*.8)?.target;
        if(target) scrollBy({top:Math.min(1400*dt,target.getBoundingClientRect().top-innerHeight*.6),behavior:'instant'});
      }
    }
    const pct=Math.min(100,Math.round(elapsed/148));
    overlay.querySelector('#build-count').textContent=String(pct).padStart(2,'0');
    overlay.querySelector('#build-progress').style.width=pct+'%';
    frame=requestAnimationFrame(tick);
  }
  // Restore any detached nodes before normal navigation handles a user's link.
  document.addEventListener('click',e=>{if(e.target.closest('a,button,input,textarea,select,summary'))finish();},{capture:true,signal:controls.signal});
  const deadline=setTimeout(finish,15000);
  frame=requestAnimationFrame(tick);
}

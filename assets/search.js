(() => {
  const pages = [
    { title:'Home', url:'index.html', description:'Sensitivity or Specificity (SoS) Searching — specialist literature searching and evidence retrieval.', terms:'health sciences evidence synthesis specialist literature biomedical librarian' },
    { title:'Search services', url:'search-services.html', description:'Systematic and scoping reviews, rapid searches, search development, peer review, grey literature and AI-assisted searching.', terms:'PRESS filters Boolean database translations project deliverables strategy focused retrieval' },
    { title:'Methods', url:'methods.html', description:'Sensitivity, specificity, precision, recall, search evaluation and a five-step process.', terms:'scope prioritize develop evaluate document transparent reproducible search performance' },
    { title:'AI tools', url:'ai-tools.html', description:'Responsible evaluation of AI-enabled scholarly searching and links to Dean’s AI wiki.', terms:'generative artificial intelligence controlled vocabularies grey literature reporting' },
    { title:'About Dean', url:'about-dean.html', description:'Dean Giustini, MLIS, MEd — biomedical librarian, educator and information professional.', terms:'bio profile expertise automated indexing teaching health sciences' },
    { title:'Email', url:'email.html', description:'Contact Dean about research, scholarly searching and methods.', terms:'contact enquiries dean.giustini@gmail.com message' }
  ];
  const dialog=document.getElementById('site-search');
  const toggle=document.getElementById('search-toggle');
  const input=document.getElementById('search-query');
  const results=document.getElementById('search-results');
  const status=document.getElementById('search-status');
  function render(){
    const words=input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const matches=pages.filter(p=>words.every(word=>(p.title+' '+p.description+' '+p.terms).toLowerCase().includes(word)));
    results.replaceChildren();
    status.textContent=words.length ? `${matches.length} ${matches.length===1?'page':'pages'} found` : 'All pages';
    for(const p of matches){ const li=document.createElement('li'); const a=document.createElement('a'); a.href=p.url; a.textContent=p.title; const summary=document.createElement('p'); summary.textContent=p.description; li.append(a,summary); results.append(li); }
    if(!matches.length){ const li=document.createElement('li'); li.textContent='Try a different search term.'; results.append(li); }
  }
  toggle.hidden=false;
  toggle.addEventListener('click',()=>{ dialog.showModal(); render(); input.focus(); });
  input.addEventListener('input',render);
  dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>toggle.focus());
})();

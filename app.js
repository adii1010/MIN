// app.js - combined light + dark premium SPA
const sample = {
  posts: [
    { id: 'p1', title: 'Seaside Strolls & Buntings', author: 'Anu', date:'2025-10-02',
      image:'https://www.karnataka.com/wp-content/uploads/2011/12/surathkal-beach.jpg', tags:['beaches','food'], category:'Beaches',
      excerpt:'A breezy walk along the beach at sunset...', content: 'Full article content: enjoy the seafood stalls, historic lighthouse, and must-try GSB cuisine. Tips: carry water.'
    },

    
    { id: 'p2', title: 'Hidden Cafes of Kudla', author: 'Ravi', date:'2025-09-12',
      image:'https://hellomangaluru.online/media/2020/12/CamScanner-12-10-2020-13.43.06_7.jpg', tags:['food','local'], category:'Food',
      excerpt:'A guide to the cosy cafes tucked behind alleys.', content: 'Explore local filter coffee, snacks, and the best sunset views.'
    },
    { id: 'p3', title: 'Temple Trails & Heritage', author: 'Meera', date:'2025-08-20',
      image:'https://karnatakatourism.org/wp-content/uploads/2020/05/Famous-temples-in-managalore-THumb.jpg', tags:['culture','heritage'], category:'Culture',
      excerpt:'Historic temples, architecture and festivals explained.', content: 'Details on dress code, timings, and respectful practices.'
    },
    { id: 'p4', title: '10 Best Beaches Near Mangalore', author: 'Divya', date:'2025-07-10',
    image:'https://www.karnataka.com/wp-content/uploads/2011/12/malpe-beach-udupi.jpg',
    tags:['beaches','travel'], category:'Beaches',
    excerpt:'A curated list of clean, peaceful and must-visit beaches.',
    content:'Includes Someshwar, Malpe, Sasihithlu, Kapu, and more with travel tips.'
  }
  
  ],
  destinations: [
   
  { id:'d7', title:'Agumbe Sunset Point',
    image:'https://karnatakatourism.org/wp-content/uploads/2020/05/Agumbe.jpg',
    summary:'Cherrapunji of the South—rainforest & waterfalls.',
    content:'Perfect for monsoon lovers and trekkers.',
    tips:['Best in monsoon','Leeched area—wear socks'], related:['p6']
  },


  
 
  
    { id:'d1', title:'Kudla Beach', image:'https://www.karnataka.com/wp-content/uploads/2011/12/ullal-beach-mangalore.jpg', summary:'A long promenade, sunset spots and seafood stalls.',
      content:'Kudla Beach is central to city life. Best time: evenings. Local tip: try the fish fry at the north pier.', tips:['Go at sunset','Carry sunscreen'], related:['p1']},
    { id:'d2', title:'Old Port Quarter', image:'https://s7ap1.scene7.com/is/image/incredibleindia/2-old-mangalore-port-mangalore-karnataka-attr-hero?qlt=82&ts=1726722144982', summary:'Fishermen, markets & heritage warehouses.', content:'A lively market area with spices and sea salt.', tips:['Bargain gently'], related:['p1','p3'] }
  ],
  
  guides: [
    { id:'g1', name:'Suresh', photo:'https://t3.ftcdn.net/jpg/08/92/51/30/360_F_892513093_KakDiIB40nl0Cwq3bpvrF2p7dEz7XhLB.jpg', bio:'Local guide with 10 years experience; specialises in heritage walks.', expertise:'Heritage, Food, Walking tours', reviews:[{name:'Anu',text:'Excellent!'}, {name:'Ravi', text:'Very informative.'}], posts:['p3'] },
    { id:'g2', name:'Latha', photo:'https://media.istockphoto.com/id/1431112826/photo/travel-education-and-a-teacher-with-students-on-school-field-trip-on-urban-tour-woman-city.jpg?s=612x612&w=0&k=20&c=-E9h2V4m1OclhdO7RAQMeZ2iq9x4dY7GVB3PJvnD7ao=', bio:'Food lover and cultural storyteller.', expertise:'Food, Culture', reviews:[], posts:['p2'] }
  ],
  comments: {}, // keyed by post id
  usersCount: 124,
  activity: ['New post: Hidden Cafes of Kudla','Guide Suresh added a review']
};

// routing map
const routes = {
  '/': renderHome,
  '/blog': renderBlog,
  '/post': renderPost,
  '/destinations': renderDestinations,
  '/destination': renderDestination,
  '/guides': renderGuides,
  '/guide': renderGuide,
  '/about': renderAbout,
  '/contact': renderContact
};

// templates
const app = document.getElementById('nk-app');
const T = {};
document.querySelectorAll('template').forEach(t => T[t.id] = t.content);

// initial setup
document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  handleRoute();
  attachHeaderListeners();
  renderHomeFeatured(); // populate featured/recent in home after templates available
  window.addEventListener('hashchange', handleRoute);
});

// parse hash -> route + param id
function parseHash(){
  const raw = location.hash.slice(1) || '/';
  const parts = raw.split('/').filter(Boolean);
  if(parts.length === 0) return {route: '/', params:{}};
  if(parts[0] === 'post') return {route:'/post', params:{id:parts[1]}};
  if(parts[0] === 'destination') return {route:'/destination', params:{id:parts[1]}};
  if(parts[0] === 'guide') return {route:'/guide', params:{id:parts[1]}};
  return {route:'/' + parts[0], params:{}};
}

function handleRoute(){
  const r = parseHash();
  const fn = routes[r.route] || renderNotFound;
  fn(r.params);
}

/* ---------- THEME (LIGHT / DARK) ---------- */
const themeToggle = document.getElementById('theme-toggle');
themeToggle?.addEventListener('click', toggleTheme);

function loadTheme(){
  const saved = localStorage.getItem('nk-theme') || 'dark';
  document.body.classList.toggle('dark', saved === 'dark');
  updateThemeIcon();
}

function toggleTheme(){
  const nowDark = !document.body.classList.contains('dark');
  document.body.classList.toggle('dark', nowDark);
  localStorage.setItem('nk-theme', nowDark ? 'dark' : 'light');
  updateThemeIcon();
}

function updateThemeIcon(){
  const btn = document.getElementById('theme-toggle');
  if(!btn) return;
}

/* ---------- HEADER / MOBILE ---------- */
function attachHeaderListeners(){
  document.getElementById('hamburger')?.addEventListener('click', ()=>{
    const mn = document.getElementById('mobile-nav');
    if(!mn) return;
    const open = mn.hasAttribute('hidden');
    if(open) mn.removeAttribute('hidden'); else mn.setAttribute('hidden','');
  });

  // close mobile nav when link clicked
  document.getElementById('mobile-nav')?.addEventListener('click', (e)=>{
    if(e.target.tagName === 'A') document.getElementById('mobile-nav').setAttribute('hidden','');
  });
}

/* ---------- RENDERING ---------- */

function clear(){ app.innerHTML = ''; window.scrollTo({top:0,behavior:'smooth'}); }

function renderHome(){
  clear();
  app.appendChild(document.importNode(T['home-tpl'], true));
  renderHomeFeatured(); // populate featured + recent
}

function renderHomeFeatured(){
  const featuredRow = document.getElementById('featured-row');
  if(!featuredRow) return;
  featuredRow.innerHTML = '';
  sample.posts.slice(0,3).forEach(p => featuredRow.appendChild(cardFor(p)));
  // recent
  const recent = document.getElementById('recent-list');
  if(recent){
    recent.innerHTML='';
    sample.posts.forEach(p => {
      const el = document.createElement('div'); el.className='card';
      el.innerHTML = `<h4>${p.title}</h4><div class="meta">${p.author} • ${p.date}</div><p>${p.excerpt}</p><div style="margin-top:8px"><a class="btn primary" href="#/post/${p.id}">Read</a></div>`;
      recent.appendChild(el);
    });
  }
  // categories
  const catsWrap = document.getElementById('cats');
  if(catsWrap){
    catsWrap.innerHTML='';
    const cats = [...new Set(sample.posts.map(x=>x.category))];
    cats.forEach(c=>{
      const b = document.createElement('div'); b.className='chip'; b.textContent = c;
      catsWrap.appendChild(b);
    });
  }
}

function renderBlog(){
  clear();
  app.appendChild(document.importNode(T['blog-tpl'], true));
  const grid = document.getElementById('blog-grid');
  const search = document.getElementById('search');
  const filter = document.getElementById('filter-cat');

  // populate categories
  const cats = ['', ...new Set(sample.posts.map(p=>p.category))];
  cats.forEach(c => {
    const opt = document.createElement('option'); opt.value = c; opt.textContent = c || 'All'; filter.appendChild(opt);
  });

  function refresh(){
    const q = (search.value||'').toLowerCase().trim();
    const c = filter.value;
    grid.innerHTML = '';
    sample.posts.filter(p => {
      const matchQ = !q || (p.title + ' ' + p.excerpt + ' ' + p.tags.join(' ')).toLowerCase().includes(q);
      const matchC = !c || p.category === c;
      return matchQ && matchC;
    }).forEach(p => grid.appendChild(cardFor(p)));
  }

  search.addEventListener('input', refresh);
  filter.addEventListener('change', refresh);
  refresh();
}

function renderPost({id}){
  const post = sample.posts.find(p=>p.id === id);
  if(!post) return renderNotFound();
  clear();
  app.appendChild(document.importNode(T['post-tpl'], true));
  document.getElementById('post-title').textContent = post.title;
  document.getElementById('post-author').textContent = post.author;
  document.getElementById('post-date').textContent = post.date;
  document.getElementById('post-img').src = post.image;
  document.getElementById('post-content').textContent = post.content;

  // tags
  const tagsWrap = document.getElementById('post-tags');
  tagsWrap.innerHTML = '';
  post.tags.forEach(t => { const d = document.createElement('div'); d.className='chip'; d.textContent = t; tagsWrap.appendChild(d); });

  // comments (in-memory)
  const commentsList = document.getElementById('comments-list');
  function showComments(){
    commentsList.innerHTML = '';
    const arr = sample.comments[post.id] || [];
    arr.forEach(c=>{
      const el = document.createElement('div'); el.className='comment';
      el.innerHTML = `<strong>${c.name}</strong> <small style="color:var(--muted)"> • ${c.date}</small><div style="margin-top:6px">${c.text}</div>`;
      commentsList.appendChild(el);
    });
  }
  showComments();

  document.getElementById('comment-form').addEventListener('submit', e=>{
    e.preventDefault();
    const name = document.getElementById('comment-name').value.trim();
    const text = document.getElementById('comment-text').value.trim();
    if(!name || !text) return;
    sample.comments[post.id] = sample.comments[post.id] || [];
    sample.comments[post.id].push({name, text, date: new Date().toISOString().slice(0,10)});
    e.target.reset();
    showComments();
  });
}

function renderDestinations(){
  clear();
  app.appendChild(document.importNode(T['dest-tpl'], true));
  const grid = document.getElementById('dest-grid');
  sample.destinations.forEach(d=>{
    const c = document.createElement('div'); c.className='card';
    c.innerHTML = `<img src="${d.image}" alt="${d.title}"><h4>${d.title}</h4><p>${d.summary}</p><div style="margin-top:8px"><a class="btn ghost" href="#/destination/${d.id}">View</a></div>`;
    grid.appendChild(c);
  });
}

function renderDestination({id}){
  const d = sample.destinations.find(x=>x.id===id);
  if(!d) return renderNotFound();
  clear();
  app.appendChild(document.importNode(T['dest-detail-tpl'], true));
  document.getElementById('dest-title').textContent = d.title;
  document.getElementById('dest-img').src = d.image;
  document.getElementById('dest-content').textContent = d.content;
  const tips = document.getElementById('dest-tips'); tips.innerHTML='';
  d.tips.forEach(t => { const li = document.createElement('li'); li.textContent = t; tips.appendChild(li); });
  const related = document.getElementById('dest-related'); related.innerHTML='';
  d.related.forEach(pid=>{
    const p = sample.posts.find(x=>x.id===pid);
    if(p){ const el = document.createElement('div'); el.className='card'; el.innerHTML = `<h4>${p.title}</h4><p>${p.excerpt}</p><a class="btn primary" href="#/post/${p.id}">Read</a>`; related.appendChild(el) }
  });
}

function renderGuides(){
  clear();
  app.appendChild(document.importNode(T['guides-tpl'], true));
  const grid = document.getElementById('guide-grid');
  sample.guides.forEach(g=>{
    const c = document.createElement('div'); c.className='card';
    c.innerHTML = `<img src="${g.photo}" alt="${g.name}"><h4>${g.name}</h4><p>${g.bio}</p><div style="margin-top:8px"><a class="btn primary" href="#/guide/${g.id}">Profile</a></div>`;
    grid.appendChild(c);
  });
}

function renderGuide({id}){
  const g = sample.guides.find(x=>x.id===id);
  if(!g) return renderNotFound();
  clear();
  app.appendChild(document.importNode(T['guide-detail-tpl'], true));
  document.getElementById('guide-photo').src = g.photo;
  document.getElementById('guide-name').textContent = g.name;
  document.getElementById('guide-bio').textContent = g.bio;
  document.getElementById('guide-contact').href = `mailto:guide-${g.id}@example.com`;

  const rev = document.getElementById('guide-reviews'); rev.innerHTML='';
  g.reviews.forEach(r => {
    const d = document.createElement('div'); d.className='comment'; d.innerHTML = `<strong>${r.name}</strong><div>${r.text}</div>`;
    rev.appendChild(d);
  });
}

function renderAbout(){ clear(); app.appendChild(document.importNode(T['about-tpl'], true)); }
function renderContact(){
  clear(); app.appendChild(document.importNode(T['contact-tpl'], true));
  document.getElementById('contact')?.addEventListener('submit', e=>{
    e.preventDefault();
    alert('Thanks — demo only. Message not sent.');
    e.target.reset();
  });
}

function renderNotFound(){ clear(); app.appendChild(document.importNode(T['notfound-tpl'], true)); }

/* ---------- helper card ---------- */
function cardFor(p){
  const el = document.createElement('div'); el.className = 'card';
  el.innerHTML = `<img src="${p.image}" alt="${p.title}"><h4>${p.title}</h4><div class="meta">${p.author} • ${p.date}</div><p>${p.excerpt}</p><div style="margin-top:8px"><a class="btn primary" href="#/post/${p.id}">Read</a></div>`;
  return el;
}

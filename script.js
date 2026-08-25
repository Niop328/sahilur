/* ================= PRELOADER ================= */
const preloader = document.getElementById('preloader');
const plBarFill = document.getElementById('plBarFill');
const plPct = document.getElementById('plPct');
let pct = 0;
const plInterval = setInterval(()=>{
  pct += Math.random()*14 + 6;
  if(pct >= 100){
    pct = 100;
    plBarFill.style.width = '100%';
    plPct.textContent = '100%';
    clearInterval(plInterval);
    setTimeout(()=>{
      preloader.classList.add('hide');
      document.body.classList.remove('locked');
      initReveal();
      startUptime();
    }, 400);
    return;
  }
  plBarFill.style.width = pct + '%';
  plPct.textContent = Math.floor(pct) + '%';
}, 180);

/* ================= HUD uptime ================= */
function startUptime(){
  let s = 0;
  const el = document.getElementById('hudUptime');
  setInterval(()=>{
    s++;
    const hh = String(Math.floor(s/3600)).padStart(2,'0');
    const mm = String(Math.floor((s%3600)/60)).padStart(2,'0');
    const ss = String(s%60).padStart(2,'0');
    el.textContent = `${hh}:${mm}:${ss}`;
  }, 1000);
}

/* ================= SCROLL REVEAL ================= */
function initReveal(){
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, {threshold:.15});
  els.forEach(el=> io.observe(el));
}

/* ================= THEME TOGGLE ================= */
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeToggleMobile = document.getElementById('themeToggleMobile');
function applyThemeIcon(){
  const t = root.getAttribute('data-theme');
  const icon = t === 'dark' ? '🌙' : '☀️';
  themeToggle.textContent = icon;
  themeToggleMobile.textContent = icon;
}
function toggleTheme(){
  const cur = root.getAttribute('data-theme');
  root.setAttribute('data-theme', cur === 'dark' ? 'light' : 'dark');
  applyThemeIcon();
}
themeToggle.addEventListener('click', toggleTheme);
themeToggleMobile.addEventListener('click', toggleTheme);
applyThemeIcon();

/* ================= LANGUAGE TOGGLE ================= */
function setLang(lang){
  document.querySelectorAll('[data-en]').forEach(el=>{
    const val = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-id');
    if(val !== null) el.innerHTML = val;
  });
  document.querySelectorAll('[data-en-ph]').forEach(el=>{
    const val = lang === 'en' ? el.getAttribute('data-en-ph') : el.getAttribute('data-id-ph');
    if(val !== null) el.setAttribute('placeholder', val);
  });
  document.getElementById('aboutParagraph').innerHTML = lang === 'en' ? aboutEN : aboutID;
  document.querySelectorAll('.lang-toggle').forEach(box=>{
    box.querySelectorAll('span').forEach(s=>{
      s.classList.remove('active-en','active-id');
      if(s.getAttribute('data-lang') === lang) s.classList.add(lang === 'en' ? 'active-en' : 'active-id');
    });
  });
}
const aboutEN = document.getElementById('aboutParagraph').innerHTML;
const aboutID = `Hai, saya <span class="accent">Sahilur Rohman Wafiq El-Amma</span>, biasa dipanggil <span class="accent">Sahil</span>, dan secara online biasanya <span class="accent">Hil</span>. Saya seorang pengembang full-stack otodidak dan penggemar infrastruktur yang berbasis di Indonesia. Saya membangun sesuatu secara menyeluruh — mulai dari merancang antarmuka front-end yang rapi hingga menyiapkan sistem back-end, dan saya cukup menikmati kerja sisi server: mengelola VPS, menjalankan panel Pterodactyl, dan hosting server Paper Minecraft. Saya senang mengubah ide-ide sederhana menjadi produk yang matang dan berfungsi.`;
document.querySelectorAll('.lang-toggle span').forEach(span=>{
  span.addEventListener('click', ()=> setLang(span.getAttribute('data-lang')));
});

/* ================= MOBILE MENU ================= */
const hamburger = document.getElementById('hamburger');
const mobilePanel = document.getElementById('mobilePanel');
hamburger.addEventListener('click', ()=> mobilePanel.classList.toggle('open'));
mobilePanel.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=> mobilePanel.classList.remove('open')));

/* ================= HERO TYPED TEXT (always English) ================= */
const phrases = ["Full Stack Developer","Backend Engineer","VPS & Server Manager","Pterodactyl Panel Specialist"];
let pI=0, cI=0, deleting=false;
const typedEl = document.getElementById('typedText');
function typeLoop(){
  const word = phrases[pI];
  if(!deleting){
    cI++; typedEl.textContent = word.slice(0,cI);
    if(cI === word.length){ deleting = true; setTimeout(typeLoop, 1400); return; }
  } else {
    cI--; typedEl.textContent = word.slice(0,cI);
    if(cI === 0){ deleting = false; pI = (pI+1) % phrases.length; }
  }
  setTimeout(typeLoop, deleting ? 40 : 80);
}
typeLoop();

/* ================= FLIP CARD ================= */
document.getElementById('flipCard').addEventListener('click', function(){ this.classList.toggle('flipped'); });

/* ================= GALAXY CANVAS ================= */
const canvas = document.getElementById('galaxy');
const ctx = canvas.getContext('2d');
let stars = [];
function resizeCanvas(){
  canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight;
  const count = Math.floor((canvas.width*canvas.height)/5500);
  const palette = ['139,123,255','67,232,216','255,111,145','255,255,255'];
  stars = Array.from({length:count}, ()=>({
    x:Math.random()*canvas.width, y:Math.random()*canvas.height,
    r:Math.random()*1.5+0.3, a:Math.random(), da:(Math.random()*0.02+0.005)*(Math.random()<0.5?1:-1),
    hue: palette[Math.random()<0.75 ? 3 : Math.floor(Math.random()*3)]
  }));
}
let shooting = [];
function spawnShooting(){
  if(Math.random()<0.018){
    shooting.push({x:Math.random()*canvas.width, y:Math.random()*canvas.height*0.4, len:Math.random()*130+90, speed:Math.random()*8+6, life:1});
  }
}
function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  stars.forEach(s=>{
    s.a += s.da; if(s.a<=0||s.a>=1) s.da*=-1;
    ctx.beginPath(); ctx.fillStyle = `rgba(${s.hue},${Math.max(0,Math.min(1,s.a))})`;
    ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fill();
  });
  spawnShooting();
  shooting.forEach(sh=>{
    ctx.beginPath();
    const grad = ctx.createLinearGradient(sh.x,sh.y,sh.x-sh.len,sh.y-sh.len*0.4);
    grad.addColorStop(0,'rgba(255,255,255,0.9)'); grad.addColorStop(1,'rgba(255,255,255,0)');
    ctx.strokeStyle = grad; ctx.lineWidth = 2;
    ctx.moveTo(sh.x,sh.y); ctx.lineTo(sh.x-sh.len, sh.y-sh.len*0.4); ctx.stroke();
    sh.x += sh.speed; sh.y += sh.speed*0.4; sh.life -= 0.02;
  });
  shooting = shooting.filter(sh=>sh.life>0 && sh.x < canvas.width+200);
  requestAnimationFrame(draw);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas(); draw();

/* ================= COMMENTS ================= */
let comments = [
  {name:"Rizky A.", stars:5, text:"Clean code and always on time. Sahil handled our VPS migration flawlessly."},
  {name:"Dewi Puspita", stars:5, text:"Great communication and a solid eye for front-end detail. Highly recommended!"},
  {name:"Fajar N.", stars:4, text:"Set up our Pterodactyl panel perfectly, everything runs smoothly now."},
  {name:"Alya Ramadhani", stars:5, text:"Fast, reliable, and very responsive to feedback throughout the project."},
  {name:"Bagus S.", stars:5, text:"Our Paper Minecraft server has never been this stable. Great work!"},
  {name:"Nadia K.", stars:4, text:"Delivered a polished website ahead of schedule. Will work together again."},
  {name:"Teguh Prasetyo", stars:5, text:"Deep understanding of both front-end and back-end. A true full stack dev."},
  {name:"Sari Wulandari", stars:5, text:"Managed our server infra with zero downtime. Really impressed."},
  {name:"Yoga Pratama", stars:4, text:"Professional, patient, and explains everything clearly."},
  {name:"Citra Amelia", stars:5, text:"Syainuick Hosting's website turned out even better than we imagined."},
  {name:"Reza Firmansyah", stars:5, text:"Excellent problem solver, fixed our panel issues in no time."}
];
const track = document.getElementById('marqueeTrack');
function starsHTML(n){ let h=''; for(let i=0;i<5;i++) h += `<i class="fa-solid fa-star" style="${i<n?'':'opacity:.25'}"></i> `; return h; }
function renderComments(){
  const cardsHTML = comments.map(c=>`
    <div class="comment-card">
      <div class="comment-stars">${starsHTML(c.stars)}</div>
      <div class="comment-name">${c.name}</div>
      <div class="comment-text">${c.text}</div>
    </div>`).join('');
  track.innerHTML = cardsHTML + cardsHTML;
}
renderComments();

/* ================= MODAL ================= */
const modalOverlay = document.getElementById('modalOverlay');
document.getElementById('openModalBtn').addEventListener('click', ()=> modalOverlay.classList.add('open'));
document.getElementById('cancelModal').addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e=>{ if(e.target===modalOverlay) closeModal(); });
function closeModal(){ modalOverlay.classList.remove('open'); }
let selectedStars = 5;
const starPicker = document.getElementById('starPicker');
function refreshPicker(){ starPicker.querySelectorAll('i').forEach(i=>{ i.classList.toggle('sel', parseInt(i.dataset.v) <= selectedStars); }); }
starPicker.querySelectorAll('i').forEach(i=>{ i.addEventListener('click', ()=>{ selectedStars = parseInt(i.dataset.v); refreshPicker(); }); });
refreshPicker();
document.getElementById('submitComment').addEventListener('click', ()=>{
  const name = document.getElementById('commentName').value.trim();
  const text = document.getElementById('commentText').value.trim();
  if(!name || !text) return;
  comments.unshift({name, stars:selectedStars, text});
  renderComments();
  document.getElementById('commentName').value=''; document.getElementById('commentText').value='';
  selectedStars = 5; refreshPicker(); closeModal();
});

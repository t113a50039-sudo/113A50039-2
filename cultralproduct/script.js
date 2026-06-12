// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', ()=>{
  nav.classList.toggle('open');
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
});

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
  anchor.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if(href.length>1){
      e.preventDefault();
      const target = document.querySelector(href);
      if(target){
        target.scrollIntoView({behavior:'smooth',block:'start'});
        // close mobile nav when clicking
        if(nav.classList.contains('open')) nav.classList.remove('open');
      }
    }
  });
});

// Lightbox gallery
const thumbs = document.querySelectorAll('.thumb');
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbClose = document.getElementById('lb-close');
const lbPrev = document.getElementById('lb-prev');
const lbNext = document.getElementById('lb-next');
let gallery = Array.from(thumbs).map(t=>t.dataset.src);
let currentIndex = 0;

function openLightbox(index){
  currentIndex = index;
  lbImg.src = gallery[currentIndex];
  lightbox.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
}
function closeLightbox(){
  lightbox.setAttribute('aria-hidden','true');
  lbImg.src = '';
  document.body.style.overflow='';
}

thumbs.forEach((t,i)=>{
  t.addEventListener('click', ()=> openLightbox(i));
});
lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e)=>{ if(e.target===lightbox) closeLightbox(); });

lbPrev.addEventListener('click', ()=>{
  currentIndex = (currentIndex-1+gallery.length)%gallery.length;
  lbImg.src = gallery[currentIndex];
});
lbNext.addEventListener('click', ()=>{
  currentIndex = (currentIndex+1)%gallery.length;
  lbImg.src = gallery[currentIndex];
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e)=>{
  if(lightbox.getAttribute('aria-hidden')==='false'){
    if(e.key==='ArrowLeft') lbPrev.click();
    if(e.key==='ArrowRight') lbNext.click();
    if(e.key==='Escape') closeLightbox();
  }
});

// Back-to-top button
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', ()=>{
  if(window.scrollY>300){ backToTop.classList.add('show'); }
  else { backToTop.classList.remove('show'); }
});
backToTop.addEventListener('click', ()=> window.scrollTo({top:0,behavior:'smooth'}));

// Optional: lazy load gallery images for performance
if('loading' in HTMLImageElement.prototype){
  document.querySelectorAll('img').forEach(img=>{ img.loading='lazy'; });
}

// Header visual state on scroll
const header = document.querySelector('.site-header');
window.addEventListener('scroll', ()=>{
  if(window.scrollY>40) header.classList.add('scrolled'); else header.classList.remove('scrolled');
});

// Reveal feature cards using IntersectionObserver
const features = document.querySelectorAll('.feature');
if('IntersectionObserver' in window){
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('visible'); });
  },{threshold:0.18});
  features.forEach(f=>obs.observe(f));
} else { features.forEach(f=>f.classList.add('visible')); }

// Simple hero image parallax on scroll
const heroImg = document.getElementById('hero-img');
if(heroImg){
  window.addEventListener('scroll', ()=>{
    const rect = heroImg.getBoundingClientRect();
    const mid = window.innerHeight/2;
    const offset = (rect.top - mid) * -0.04;
    heroImg.style.transform = `translateY(${offset}px)`;
  });
}

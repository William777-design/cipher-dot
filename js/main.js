// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
if(navToggle){
  navToggle.addEventListener('click', ()=>{
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    siteNav.style.display = expanded ? 'none' : 'block';
  });
  // Close menu when link clicked (mobile)
  siteNav.querySelectorAll('a').forEach(a => a.addEventListener('click', ()=>{
    if(window.innerWidth < 700){
      siteNav.style.display = 'none';
      navToggle.setAttribute('aria-expanded','false');
    }
  }))
}

// Optional: smooth scrolling offset for sticky header (if needed)
// When clicking anchors, scroll so section is visible below header
const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;
if('scrollRestoration' in history) history.scrollRestoration = 'manual';

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if(target){
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
      window.scrollTo({top:y, behavior:'smooth'});
    }
  })
});

// Small optimization: ensure horizontal scroll containers are nicely padded on mobile
document.querySelectorAll('.horizontal-scroll').forEach(h => {
  h.addEventListener('touchstart', ()=>{} , {passive:true});
});

// Reveal-on-scroll using IntersectionObserver
const revealElements = document.querySelectorAll('.card, .movie-card, .product, .hero-art, .section-header');
revealElements.forEach(el => el.classList.add('hidden'));
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('reveal');
      entry.target.classList.remove('hidden');
      revealObserver.unobserve(entry.target);
    }
  });
},{threshold: 0.12});
revealElements.forEach(el => revealObserver.observe(el));

// Sticky buy bar behavior (shows near accessories)
const buyBar = document.getElementById('buyBar');
const accessories = document.getElementById('accessories');
if(buyBar && accessories){
  const buyObserver = new IntersectionObserver((entries)=>{
    entries.forEach(e => {
      // Show buy bar when accessories is in view
      buyBar.classList.toggle('show', e.isIntersecting);
      buyBar.setAttribute('aria-hidden', String(!e.isIntersecting));
    })
  }, {threshold: 0.18});
  buyObserver.observe(accessories);

  // Open accessories on buy button click
  const openAccessories = document.getElementById('openAccessories');
  if(openAccessories){
    openAccessories.addEventListener('click', ()=>{
      const y = accessories.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
      window.scrollTo({top:y, behavior:'smooth'});
    });
  }
}

// Small toast utility
const toast = document.getElementById('toast');
let toastTimer = null;
function showToast(msg, ms = 2600){
  if(!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  toast.setAttribute('aria-hidden','false');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>{
    toast.classList.remove('show');
    toast.setAttribute('aria-hidden','true');
  }, ms);
}

// Newsletter feedback
const newsletter = document.querySelector('.newsletter');
if(newsletter){
  newsletter.addEventListener('submit', (e)=>{
    e.preventDefault();
    const email = newsletter.querySelector('input[type="email"]')?.value || '';
    // Minimal client-side validation
    if(!/\S+@\S+\.\S+/.test(email)){
      showToast('Please enter a valid email');
      return;
    }
    showToast('Thanks! Check your email.');
    newsletter.reset();
  });
}

// Add pulse to hero CTA to draw attention briefly
const heroCTA = document.querySelector('.hero .btn-primary');
if(heroCTA){
  heroCTA.classList.add('pulse');
  setTimeout(()=> heroCTA.classList.remove('pulse'), 5200);
}


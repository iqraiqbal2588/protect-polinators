// main.js — lightweight animations + hero parallax + reveal on scroll + simple lightbox

document.addEventListener('DOMContentLoaded', function () {
  // IntersectionObserver for reveal animations
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {threshold: 0.12});
  reveals.forEach(r => io.observe(r));

  // Simple parallax on hero (mouse move)
  const hero = document.getElementById('hero-parallax');
  if (hero) {
    document.querySelector('.hero').addEventListener('mousemove', (e) => {
      const {left, top, width, height} = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - left) / width - 0.5;
      const py = (e.clientY - top) / height - 0.5;
      hero.style.transform = `translate(${px * 20}px, ${py * 20}px)`;
    });
  }

  // Simple lightbox for gallery
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.createElement('div');
  lightbox.id = 'simple-lightbox';
  lightbox.style.cssText = 'position:fixed;inset:0;background:rgba(6,8,14,.85);display:flex;align-items:center;justify-content:center;z-index:9999;opacity:0;transition:opacity .25s;visibility:hidden';
  document.body.appendChild(lightbox);

  const lbImg = document.createElement('img');
  lbImg.style.maxWidth = '92%';
  lbImg.style.maxHeight = '92%';
  lbImg.style.borderRadius = '12px';
  lbImg.style.boxShadow = '0 30px 80px rgba(0,0,0,.6)';
  lightbox.appendChild(lbImg);

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      lbImg.src = img.src;
      lightbox.style.visibility = 'visible';
      lightbox.style.opacity = '1';
    });
  });

  lightbox.addEventListener('click', () => {
    lightbox.style.opacity = '0';
    setTimeout(()=> lightbox.style.visibility = 'hidden', 250);
  });

  // Typewriter effect for hero
  const typedEl = document.querySelector('.hero-typed');
  if (typedEl) {
    const words = ['Pollinator Habitat', 'Bee Sanctuaries', 'Butterfly Gardens', 'Nature\'s Future'];
    let wi = 0, ci = 0, deleting = false;
    function type() {
      const word = words[wi];
      typedEl.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
      if (!deleting && ci > word.length)  { deleting = true; setTimeout(type, 1400); return; }
      if (deleting  && ci < 0)            { deleting = false; wi = (wi + 1) % words.length; }
      setTimeout(type, deleting ? 55 : 95);
    }
    type();
  }

  // Stats counter animation
  const statNums = document.querySelectorAll('.stat-num');
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.target;
      const step = Math.ceil(target / 60);
      let current = 0;
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current.toLocaleString();
        if (current >= target) clearInterval(timer);
      }, 28);
      statsObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  statNums.forEach(n => statsObserver.observe(n));

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      toggle.textContent = nav.classList.contains('open') ? '✕' : '☰';
    });
    // Close nav when a link is clicked
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.textContent = '☰';
      });
    });
  }

});

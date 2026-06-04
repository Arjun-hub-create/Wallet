// main.js

document.addEventListener('DOMContentLoaded', () => {

  // navbar scroll effect
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // hero cards — slide in then float
  const cards = document.querySelectorAll('.hero-cards .dash-card');
  cards.forEach(el => {
    el.addEventListener('animationend', (e) => {
      if (e.animationName === 'slideInRight') {
        el.classList.add('animated');
      }
    });
  });

  // logos marquee thing
  const track = document.getElementById('logosTrack');
  const logos = track.innerHTML;
  track.innerHTML = logos + logos + logos;
  let pos = 0;
  const spd = 0.5;

  function moveLogos() {
    pos += spd;
    const half = track.scrollWidth / 3;
    if (pos >= half) pos = 0;
    track.style.transform = `translateX(-${pos}px)`;
    requestAnimationFrame(moveLogos);
  }
  requestAnimationFrame(moveLogos);

  // tilt on mouse move
  const dashEl = document.getElementById('dashboard');
  if (dashEl) {
    dashEl.addEventListener('mousemove', (e) => {
      const rect = dashEl.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotY = ((x - cx) / cx) * 6;
      const rotX = ((cy - y) / cy) * 6;
      dashEl.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    });

    dashEl.addEventListener('mouseleave', () => {
      dashEl.style.transform = 'perspective(800px) rotateX(0) rotateY(0)';
    });
  }

  // fade in when visible — features
  const featCards = document.querySelectorAll('.feat-card[data-reveal]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const i = Array.from(featCards).indexOf(el);
        setTimeout(() => {
          el.classList.add('visible');
        }, i * 200);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.2 });

  featCards.forEach(c => observer.observe(c));

  // testimonial slide up
  const testimonialEl = document.querySelector('[data-reveal-up]');
  if (testimonialEl) {
    const observer2 = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer2.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    observer2.observe(testimonialEl);
  }

  // ripple click on send btn
  const sendBtn = document.getElementById('sendBtn');
  if (sendBtn) {
    sendBtn.addEventListener('click', (e) => {
      const rect = sendBtn.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple-circle';
      const sz = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = sz + 'px';
      ripple.style.left = (e.clientX - rect.left - sz / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - sz / 2) + 'px';
      sendBtn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  }

});

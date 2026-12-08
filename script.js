// Particles.js
particlesJS('particles-js', {
  particles: {
    number: { value: 60, density: { enable: true, value_area: 800 } },
    color: { value: ['#c94040', '#ffffff', '#a83232'] },
    shape: { type: 'circle' },
    opacity: { value: 0.5, random: true },
    size: { value: 3, random: true },
    line_linked: {
      enable: true,
      distance: 150,
      color: '#c94040',
      opacity: 0.25,
      width: 1,
    },
    move: {
      enable: true,
      speed: 1.5,
      direction: 'none',
      random: true,
      out_mode: 'out',
    },
  },
  interactivity: {
    events: {
      onhover: { enable: false },
      onclick: { enable: false },
    },
  },
  retina_detect: true,
});

// Scroll animaties
AOS.init({
  duration: 700,
  easing: 'ease-out-cubic',
  once: true,
  offset: 80,
});

// Tekst bovenaan beweegt heel licht mee met de cursor (foto blijft stil)
(function () {
  const hero = document.querySelector('.hero');
  const heroText = document.querySelector('.hero-text');
  if (!hero || !heroText) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    heroText.style.transform = `translate(${(x * 4).toFixed(1)}px, ${(y * 3).toFixed(1)}px)`;
  });

  hero.addEventListener('mouseleave', () => {
    heroText.style.transform = '';
  });
})();

// Kaartenstapel (Diensten en Realisaties): kaarten plakken onder de titel,
// de volgende schuift erover en de onderliggende wordt iets kleiner/donkerder
const stacks = [];
(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const siteHeader = document.getElementById('header');
  let frame = null;

  function makeStack(gridSel, itemSel, headSel, step) {
    const grid = document.querySelector(gridSel);
    const head = document.querySelector(headSel);
    if (!grid) return;
    const stack = {
      visible: () => Array.from(grid.querySelectorAll(itemSel)).filter(c => c.offsetParent !== null),
      measure() {
        const h = siteHeader ? siteHeader.offsetHeight : 68;
        grid.parentElement.style.setProperty('--header-h', h + 'px');
        grid.style.setProperty('--stack-top', (h + (head ? head.offsetHeight : 0) + 12) + 'px');
        stack.visible().forEach((c, i) => c.style.setProperty('--i', i));
      },
      update() {
        if (reduceMotion) return; // wel stapelen, maar niet kleiner/donkerder maken
        const cards = stack.visible();
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          let p = 0;
          if (next) {
            const a = card.getBoundingClientRect();
            const b = next.getBoundingClientRect();
            // 0 = volgende kaart nog ver weg, 1 = volgende kaart ligt er helemaal over
            p = Math.min(1, Math.max(0, 1 - (b.top - a.top) / a.height));
          }
          card.style.setProperty('--s', (1 - 0.05 * p).toFixed(3));
          card.style.setProperty('--b', (1 - 0.35 * p).toFixed(3));
        });
      },
    };
    stacks.push(stack);
  }

  makeStack('.services-grid', '.service-card', '.services-head');
  makeStack('#masonry-grid', '.masonry-item', '.realisaties-head');

  const updateAll = () => { frame = null; stacks.forEach(s => s.update()); };
  window.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(updateAll);
  }, { passive: true });
  window.addEventListener('resize', () => { stacks.forEach(s => { s.measure(); s.update(); }); });
  stacks.forEach(s => { s.measure(); s.update(); });
})();

// Reviews slider — schuift telkens één kaart op
(function () {
  const track = document.getElementById('reviews-track');
  const dotsContainer = document.getElementById('reviews-dots');
  const slider = track && track.closest('.reviews-slider');
  if (!track) return;

  const cards = track.querySelectorAll('.review-card');
  let current = 0;
  let positions = 1;
  let timer = null;

  function getPerView() {
    return window.innerWidth <= 600 ? 1 : window.innerWidth <= 900 ? 2 : 3;
  }

  // Eén puntje per mogelijke startpositie, zodat geen enkele kaart overgeslagen wordt
  function buildDots() {
    positions = Math.max(1, cards.length - getPerView() + 1);
    dotsContainer.innerHTML = '';
    for (let i = 0; i < positions; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot';
      dot.setAttribute('aria-label', 'Ga naar review ' + (i + 1));
      dot.addEventListener('click', () => { goTo(i); restart(); });
      dotsContainer.appendChild(dot);
    }
  }

  function goTo(index) {
    current = (index + positions) % positions;
    track.style.transform = `translateX(-${cards[current].offsetLeft}px)`;
    dotsContainer.querySelectorAll('.dot').forEach((d, i) =>
      d.classList.toggle('active', i === current)
    );
  }

  function restart() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 5000);
  }

  document.getElementById('reviews-prev').addEventListener('click', () => { goTo(current - 1); restart(); });
  document.getElementById('reviews-next').addEventListener('click', () => { goTo(current + 1); restart(); });

  // Pauzeer terwijl de bezoeker met de muis op de reviews staat
  slider.addEventListener('mouseenter', () => clearInterval(timer));
  slider.addEventListener('mouseleave', restart);

  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      buildDots();
      goTo(Math.min(current, positions - 1));
    }, 150);
  });

  buildDots();
  goTo(0);
  restart();
})();

// Magnetische WhatsApp-knop: trekt naar de cursor als die in de buurt komt
(function () {
  const btn = document.querySelector('.whatsapp-float');
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!btn || !canHover || reduceMotion) return;

  const RADIUS = 140;   // vanaf hoeveel px de knop reageert
  const STRENGTH = 0.22; // hoe sterk hij meetrekt
  let frame = null;

  function set(x, y) {
    btn.style.setProperty('--mx', x.toFixed(1) + 'px');
    btn.style.setProperty('--my', y.toFixed(1) + 'px');
  }

  window.addEventListener('mousemove', (e) => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      // Middelpunt op de vaste plek (zonder de huidige verschuiving)
      const cx = btn.offsetLeft + btn.offsetWidth / 2;
      const cy = btn.offsetTop + btn.offsetHeight / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < RADIUS) {
        const pull = STRENGTH * (1 - (dist / RADIUS) ** 2); // vloeiend naar 0 aan de rand
        set(dx * pull, dy * pull);
      } else {
        set(0, 0);
      }
    });
  }, { passive: true });

  document.documentElement.addEventListener('mouseleave', () => set(0, 0));
})();

// Realisaties filter
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.masonry-item').forEach(item => {
      const match = filter === 'all' || item.dataset.category === filter;
      item.hidden = !match; // niet-passende kaarten uit de stapel halen
    });
    stacks.forEach(s => { s.measure(); s.update(); });
  });
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

function setMenu(open) {
  hamburger.classList.toggle('open', open);
  navLinks.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
  hamburger.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  document.getElementById('header').classList.toggle('menu-open', open);
}

hamburger.addEventListener('click', () => {
  setMenu(!navLinks.classList.contains('open'));
});

// Sluit menu bij klik op link of met Escape
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});

// Sluit menu bij klik of tik ergens anders op de pagina
document.addEventListener('click', (e) => {
  if (!navLinks.classList.contains('open')) return;
  if (navLinks.contains(e.target) || hamburger.contains(e.target)) return;
  setMenu(false);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) {
    setMenu(false);
    hamburger.focus();
  }
});

// Sticky header shadow on scroll
const header = document.getElementById('header');
function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 10);
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader(); // ook juist bij herladen halverwege de pagina

// Highlight active nav link based on visible section
const sections = document.querySelectorAll('section[id]');
const navLinkItems = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinkItems.forEach((link) => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === '#' + entry.target.id
          );
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach((section) => observer.observe(section));

// Contact form — show success message, let Netlify handle the actual POST
const form = document.getElementById('contact-form');
const successMsg = document.getElementById('form-success');

form.addEventListener('submit', (e) => {
  // On live Netlify site: remove e.preventDefault() to let the POST go through,
  // or keep it for local testing and handle submission via fetch below.
  // For simplicity we submit normally (Netlify intercepts the POST server-side).

  // Show the success message after a brief delay so the user sees it
  // (only works when JS intercepts; on Netlify the page will redirect to a thank-you page).
  // To use Netlify's AJAX submission, uncomment the fetch block below.

  /*
  e.preventDefault();
  const data = new FormData(form);
  fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(data).toString(),
  })
    .then(() => {
      form.reset();
      successMsg.hidden = false;
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    })
    .catch(() => alert('Something went wrong. Please try again.'));
  */
});

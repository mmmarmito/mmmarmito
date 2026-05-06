// Sticky nav: show after scrolling past the hero
const nav = document.getElementById('stickyNav');
const heroHeight = document.querySelector('.hero')?.clientHeight ?? 400;

function onScroll() {
  if (!nav) return;
  if (window.scrollY > heroHeight * 0.8) {
    nav.classList.add('is-visible');
  } else {
    nav.classList.remove('is-visible');
  }
}

window.addEventListener('scroll', onScroll, { passive: true });

// Highlight active nav link on scroll
const sections = Array.from(document.querySelectorAll('section[id]'));
const navLinks = Array.from(document.querySelectorAll('.sticky-nav__links a'));

function updateActiveLink() {
  let current = '';
  for (const section of sections) {
    const sectionEl = section;
    if (window.scrollY >= sectionEl.offsetTop - 120) {
      current = sectionEl.id;
    }
  }
  navLinks.forEach((link) => {
    const href = link.getAttribute('href') ?? '';
    link.classList.toggle('active', href === `#${current}`);
  });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });

// Animate skill bars when they come into view
const skillBars = Array.from(document.querySelectorAll('.skill-bar__fill'));

const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-animated');
        barObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

skillBars.forEach((bar) => barObserver.observe(bar));

// Animate sections on scroll-in
const fadeEls = Array.from(
  document.querySelectorAll(
    '.timeline__item, .edu-card, .award-card, .skill-group, .lang-chip, .work-card, .cert-card'
  )
);

fadeEls.forEach((el) => {
  (el).style.opacity = '0';
  (el).style.transform = 'translateY(24px)';
  (el).style.transition = 'opacity 0.55s ease, transform 0.55s ease';
});

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.opacity = '1';
        el.style.transform = 'none';
        fadeObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.12 }
);

fadeEls.forEach((el) => fadeObserver.observe(el));

// Works category filter
const filterBtns = Array.from(document.querySelectorAll('.works-filter__btn'));
const workCards = Array.from(document.querySelectorAll('#worksGrid .work-card'));

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const filter = btn.dataset.filter;
    workCards.forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.style.display = show ? '' : 'none';
    });
  });
});

// Hide broken images, show placeholder instead
document.querySelectorAll('.work-card__img img').forEach((img) => {
  img.addEventListener('error', () => {
    img.classList.add('broken');
  });
});

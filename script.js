const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }));
}
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('.filter.active')?.classList.remove('active');
    button.classList.add('active');
    document.querySelectorAll('.filter').forEach(filterButton => {
      filterButton.setAttribute('aria-pressed', String(filterButton === button));
    });
    const filter = button.dataset.filter;
    document.querySelectorAll('.project-item').forEach(item => {
      item.classList.toggle('hidden', filter !== 'all' && item.dataset.category !== filter);
    });
  });
});
document.querySelectorAll('#year, .year').forEach(year => {
  year.textContent = new Date().getFullYear();
});
document.querySelectorAll('.back-top').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
const enquiryForm = document.getElementById('enquiryForm');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get('name').trim();
    const phone = form.get('phone').trim();
    const email = form.get('email').trim();
    const service = form.get('service');
    const message = form.get('message').trim();
    const body = [
      'Hello RR Modulars, I would like to enquire about a project.',
      `Name: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : '',
      `Interested in: ${service}`,
      message ? `Project details: ${message}` : ''
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/917050505123?text=${encodeURIComponent(body)}`, '_blank', 'noopener');
  });
}

if (document.body.classList.contains('home-page') &&
    'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealTargets = document.querySelectorAll(
    '.intro, .solution-card, .feature-photo, .feature-copy, .project-item, .process-heading, .steps article, .contact-copy, .enquiry-form'
  );
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(target => {
    target.classList.add('reveal');
    revealObserver.observe(target);
  });
}

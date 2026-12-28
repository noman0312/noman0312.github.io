document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 20);
  };

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-site-nav]');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open', !expanded);
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav a').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === current) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  const filterButtons = document.querySelectorAll('[data-filter]');
  const filterItems = document.querySelectorAll('[data-category]');

  if (filterButtons.length && filterItems.length) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const value = button.getAttribute('data-filter');
        filterButtons.forEach((item) => item.classList.remove('active'));
        button.classList.add('active');

        filterItems.forEach((item) => {
          const category = item.getAttribute('data-category');
          item.classList.toggle('hidden', value !== 'all' && value !== category);
        });
      });
    });
  }

  // Photo viewer
  const links = [...document.querySelectorAll('.image-card > a')];
  if (links.length && window.HTMLDialogElement) {
    const box = document.createElement('dialog');
    box.className = 'viewer';
    box.innerHTML = '<img alt=""><p></p><div><button class="btn" type="button" data-step="-1">Previous</button><button class="btn" type="button" data-step="1">Next</button><button class="btn" type="button" data-close>Close</button></div>';
    document.body.append(box);
    let at = 0;
    const show = (i) => {
      at = (i + links.length) % links.length;
      const img = links[at].querySelector('img');
      box.querySelector('img').src = links[at].getAttribute('href');
      box.querySelector('img').alt = img.alt;
      const cap = links[at].parentElement.querySelector('figcaption');
      box.querySelector('p').textContent = cap ? cap.textContent : '';
    };
    links.forEach((link, i) => link.addEventListener('click', (event) => {
      event.preventDefault();
      show(i);
      box.showModal();
    }));
    box.addEventListener('click', (event) => {
      if (event.target === box || event.target.closest('[data-close]')) box.close();
      const step = event.target.closest('[data-step]');
      if (step) show(at + Number(step.dataset.step));
    });
    box.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') show(at - 1);
      if (event.key === 'ArrowRight') show(at + 1);
    });
  }

  const year = document.getElementById('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }
});

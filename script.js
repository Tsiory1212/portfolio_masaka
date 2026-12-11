/* JavaScript natif : aucune bibliothèque, aucun service connecté. */
(() => {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
  const filters = document.querySelectorAll('[data-menu-filter]');
  const dishes = document.querySelectorAll('[data-category]');
  const menuStatus = document.querySelector('[data-menu-status]');
  filters.forEach(filter => filter.addEventListener('click', () => {
    const category = filter.getAttribute('data-menu-filter');
    let count = 0;
    dishes.forEach(dish => {
      const visible = category === 'all' || dish.getAttribute('data-category') === category;
      dish.hidden = !visible;
      if (visible) count += 1;
    });
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === filter)));
    if (menuStatus) menuStatus.textContent = `${count} ${count === 1 ? 'proposition' : 'propositions'}`;
  }));
  const printMenu = document.querySelector('[data-print-menu]');
  if (printMenu) printMenu.addEventListener('click', () => window.print());
  const toggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#navigation');
  if (toggle && navigation) {
    const closeMenu = () => {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Ouvrir le menu');
      navigation.classList.remove('is-open');
    };
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Ouvrir le menu' : 'Fermer le menu');
      navigation.classList.toggle('is-open', !isOpen);
    });
    navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        toggle.focus();
      }
    });
    window.matchMedia('(min-width: 768px)').addEventListener('change', closeMenu);
  }
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(section => observer.observe(section));
    document.documentElement.classList.add('js-motion');
  }
})();

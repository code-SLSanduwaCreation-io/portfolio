(() => {
  const root = document.documentElement;
  const theme = document.querySelector('#theme');
  const menu = document.querySelector('.menu');
  const links = document.querySelector('#links');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function setTheme(value) {
    root.dataset.theme = value;
    theme.textContent = value === 'dark' ? 'Light' : 'Dark';
    theme.setAttribute('aria-label', 'Switch to ' + theme.textContent.toLowerCase() + ' theme');
  }
  try { setTheme(localStorage.getItem('asg-theme') === 'light' ? 'light' : 'dark'); } catch { setTheme('dark'); }
  theme.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    try { localStorage.setItem('asg-theme', root.dataset.theme); } catch {}
  });
  function closeMenu() { links.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }
  menu.addEventListener('click', () => { const open = links.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  const filters = [...document.querySelectorAll('.filter')];
  const projects = [...document.querySelectorAll('.project')];
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => { item.classList.toggle('active', item === button); item.setAttribute('aria-pressed', String(item === button)); });
    projects.forEach(project => { project.hidden = button.dataset.filter !== 'all' && !project.dataset.category.split(' ').includes(button.dataset.filter); if (!project.hidden) project.classList.add('visible'); });
  }));
  if (!reduced && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), {threshold: .1});
    document.querySelectorAll('.section .panel').forEach(el => { el.classList.add('reveal'); observer.observe(el); });
    root.classList.add('reveal-ready');
  }
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
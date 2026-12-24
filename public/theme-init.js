(() => {
  let t = null;
  try { t = localStorage.getItem('writer-theme'); } catch { }
  const d = t === 'dark' || ((!t || t === 'system') && matchMedia('(prefers-color-scheme: dark)').matches);
  const root = document.documentElement;
  root.classList.toggle('theme-sepia', t === 'sepia');
  root.classList.toggle('dark', d);
  root.style.colorScheme = d ? 'dark' : 'light';
})();

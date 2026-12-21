// Renkleri ilk çizimden önce belirle. Özel gezinmede depolama kapalı olabilir.
(() => {
  const page = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  let preference;
  let language;
  try {
    preference = localStorage.getItem('izmir.theme');
    language = localStorage.getItem('izmir.language');
  } catch {}
  const requested = new URLSearchParams(location.search).get('lang');
  page.lang = ['tr', 'en'].includes(requested) ? requested : language === 'en' ? 'en' : 'tr';
  page.dataset.theme = ['light', 'dark'].includes(preference) ? preference : system.matches ? 'dark' : 'light';
})();

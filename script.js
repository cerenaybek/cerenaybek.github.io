(() => {
  const page = document.documentElement;
  page.classList.add('js');
  const theme = document.querySelector('.theme-button');
  const languages = document.querySelectorAll('[data-language]');
  const menu = document.querySelector('.menu-button');
  const nav = document.querySelector('#nav');
  const system = matchMedia('(prefers-color-scheme: dark)');
  const isEnglish = () => page.lang === 'en';
  const save = (key, value) => {
    try { localStorage.setItem('izmir.' + key, value); } catch {}
  };

  function applyTheme(value) {
    page.dataset.theme = value;
    const dark = value === 'dark';
    const label = isEnglish()
      ? dark ? 'Switch to light mode' : 'Switch to dark mode'
      : dark ? 'Aydınlık moda geç' : 'Karanlık moda geç';
    theme.title = label;
    theme.setAttribute('aria-label', label);
  }
  let followsSystem = true;
  try { followsSystem = !localStorage.getItem('izmir.theme'); } catch {}
  system.addEventListener?.('change', event => {
    if (followsSystem) applyTheme(event.matches ? 'dark' : 'light');
  });
  theme.addEventListener('click', () => {
    followsSystem = false;
    applyTheme(page.dataset.theme === 'dark' ? 'light' : 'dark');
    save('theme', page.dataset.theme);
  });

  function toggleMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  }
  menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      toggleMenu(false);
      menu.focus();
    }
  });
  nav.addEventListener('click', () => toggleMenu(false));

  // Yayınlanacak iletişim adreslerini buraya ekleyin.
  const contacts = { email: '', instagram: '', tiktok: '' };
  function showContacts() {
    const area = document.querySelector('#contact-links');
    if (!area) return;
    area.replaceChildren();
    for (const [key, label] of [['email', isEnglish() ? 'Email' : 'E-posta'], ['instagram','Instagram'], ['tiktok','TikTok']]) {
      const value = contacts[key].trim();
      const el = document.createElement(value ? 'a' : 'span');
      if (value) {
        el.href = key === 'email' ? 'mailto:' + value : value;
        el.textContent = label;
      } else {
        el.className = 'pending';
        el.textContent = label + (isEnglish() ? ' — coming soon' : ' — daha sonra eklenecek');
      }
      area.append(el);
    }
  }

  // Özgün Türkçe içerik HTML'de kalır. Etkileşimli öğeleri yeniden oluşturmayın.
  const translations = [];
  for (const [key, attr] of [
    ['data-en', null], ['data-en-content', 'content'], ['data-en-label', 'aria-label'],
    ['data-en-alt', 'alt'], ['data-en-description', 'data-alt']
  ]) {
    for (const el of document.querySelectorAll('[' + key + ']')) {
      const tr = attr ? el.getAttribute(attr) : el.textContent;
      const en = el.getAttribute(key);
      translations.push(() => {
        const value = isEnglish() ? en : tr;
        if (attr) el.setAttribute(attr, value);
        else el.textContent = value;
      });
    }
  }
  const links = Array.from(document.links)
    .filter(el => /^[a-z-]+\.html(?:#.*)?$/.test(el.getAttribute('href')))
    .map(el => [el, el.getAttribute('href')]);
  function applyLanguage(lang) {
    page.lang = lang;
    translations.forEach(translate => translate());
    for (const img of document.querySelectorAll('[data-image] img')) {
      img.alt = img.parentElement.dataset.alt || '';
    }
    for (const button of languages) {
      button.setAttribute('aria-pressed', String(button.dataset.language === lang));
    }
    for (const [link, original] of links) {
      link.setAttribute('href', original.replace('.html', '.html?lang=' + lang));
    }
    applyTheme(page.dataset.theme);
    showContacts();
    document.dispatchEvent(new Event('izmir:language'));
  }
  for (const button of languages) {
    button.addEventListener('click', () => {
      const lang = button.dataset.language;
      const url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(history.state, '', url);
      save('language', lang);
      applyLanguage(lang);
    });
  }
  applyLanguage(page.lang);
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    try {
      const stored = localStorage.getItem('izmir.theme');
      if (stored) applyTheme(stored);
      const lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem('izmir.language');
      if (lang === 'tr' || lang === 'en') applyLanguage(lang);
    } catch {}
  });

  for (const slot of document.querySelectorAll('[data-image]')) {
    const img = new Image();
    img.onload = () => {
      img.alt = slot.dataset.alt || '';
      slot.replaceChildren(img);
      slot.classList.add('loaded');
    };
    img.src = slot.dataset.image;
  }
  for (const slot of document.querySelectorAll('[data-video]')) {
    const video = document.createElement('video');
    video.controls = true;
    video.preload = 'metadata';
    video.playsInline = true;
    video.addEventListener('loadedmetadata', () => {
      slot.replaceChildren(video);
      slot.classList.add('loaded');
    }, { once: true });
    video.src = slot.dataset.video;
  }
})();

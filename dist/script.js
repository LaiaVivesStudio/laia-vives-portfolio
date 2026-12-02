const languageButton = document.querySelector('.language');
const mobileNavButton = document.querySelector('.mobile-nav-toggle');
const navigation = document.getElementById('site-navigation');
let language = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'es';
const projectSummaries = [
  'Product discovery & Business analysis',
  'Business strategy & Productization',
  'Product discovery & UX Research',
  'Product discovery & Product strategy',
  'Value proposition & Service design',
  'Product strategy exercise',
];
const caseSlugs = ['xpays', 'wunder', 'comuneasy', 'familiarte', 'begona', 'north'];

function setPublicationMetadata() {
  const isEnglish = language === 'en';
  const title = 'Laia Vives — Digital Product & Business Strategy';
  const description = isEnglish
    ? 'Portfolio of Laia Vives: digital strategy, discovery and product definition for turning complex problems into clear decisions.'
    : 'Portfolio de Laia Vives: estrategia digital, discovery y definición de producto para convertir problemas complejos en decisiones claras.';
  const canonical = `https://www.laiavives.com/${isEnglish ? '?lang=en' : ''}`;
  document.title = title;
  document.getElementById('meta-description').content = description;
  document.getElementById('canonical-url').href = canonical;
  document.getElementById('og-title').content = title;
  document.getElementById('og-description').content = description;
  document.getElementById('og-url').content = canonical;
  document.getElementById('og-locale').content = isEnglish ? 'en_GB' : 'es_ES';
  document.getElementById('twitter-title').content = title;
  document.getElementById('twitter-description').content = description;
}

function updateLanguageLinks() {
  document.querySelectorAll('a[href]').forEach((link) => {
    const url = new URL(link.getAttribute('href'), location.href);
    if (url.origin === location.origin && (url.pathname.endsWith('/index.html') || url.pathname.endsWith('/project.html'))) {
      url.searchParams.set('lang', language);
      link.setAttribute('href', `${url.pathname.split('/').pop()}${url.search}${url.hash}`);
    }
  });
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.querySelectorAll('[data-es][data-en]').forEach((node) => { node.innerHTML = node.dataset[language]; });
  languageButton.querySelector('span:first-child').textContent = language.toUpperCase();
  languageButton.querySelector('span:last-child').textContent = language === 'es' ? 'EN' : 'ES';
  mobileNavButton.setAttribute('aria-label', language === 'es' ? 'Abrir navegación' : 'Open navigation');
  updateLanguageLinks();
  const url = new URL(location.href);
  url.searchParams.set('lang', language);
  history.replaceState(null, '', url);
  setPublicationMetadata();
}
document.querySelectorAll('.project-role').forEach((node, index) => {
  node.dataset.es = projectSummaries[index];
  node.dataset.en = projectSummaries[index];
  node.textContent = projectSummaries[index];
});
document.querySelectorAll('.project-detail').forEach((detail, index) => {
  const link = document.createElement('a');
  link.className = 'case-link';
  link.href = `project.html?case=${caseSlugs[index]}`;
  link.dataset.es = 'VER CASO';
  link.dataset.en = 'VIEW CASE';
  link.textContent = 'VER CASO';
  detail.append(link);
});
languageButton.addEventListener('click', () => setLanguage(language === 'es' ? 'en' : 'es'));
mobileNavButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  mobileNavButton.setAttribute('aria-expanded', String(isOpen));
  mobileNavButton.textContent = isOpen ? (language === 'es' ? 'CERRAR' : 'CLOSE') : (language === 'es' ? 'MENÚ' : 'MENU');
});
navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  mobileNavButton.setAttribute('aria-expanded', 'false');
  mobileNavButton.textContent = language === 'es' ? 'MENÚ' : 'MENU';
}));
document.querySelectorAll('.project-toggle').forEach((button) => button.addEventListener('click', () => {
  const project = button.closest('.project'); const open = project.classList.toggle('open'); button.setAttribute('aria-expanded', open);
}));
document.getElementById('year').textContent = new Date().getFullYear();
setLanguage(language);

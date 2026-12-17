const buttons = document.querySelectorAll('.lang-btn');
function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-fr][data-en]').forEach((el) => { el.innerHTML = el.dataset[lang]; });
  buttons.forEach((button) => {
    const selected = button.dataset.lang === lang;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  document.title = lang === 'fr' ? 'Lekhansh — Data, automatisation & IA' : 'Lekhansh — Data, automation & AI';
}
buttons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
document.getElementById('year').textContent = new Date().getFullYear();

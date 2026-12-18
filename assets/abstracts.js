document.querySelectorAll('article .abstract-text').forEach((panel, index) => {
  const article = panel.closest('article');
  const doi = article.querySelector('.doi');
  const button = document.createElement('button');
  panel.id = 'abstract-' + index;
  button.type = 'button';
  button.className = 'abstract-toggle';
  button.textContent = 'Abstract';
  button.setAttribute('aria-controls', panel.id);
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-label', 'Abstract for ' + article.querySelector('.title').textContent);
  button.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    button.setAttribute('aria-expanded', String(!panel.hidden));
  });
  doi.before(button, ' · ');
});

(() => {
  const find = selector => document.querySelector(selector);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function change(selector, name, alt) {
    const image = find(selector);
    image.src = '../images/matinee/' + name + '.jpg';
    image.alt = alt;
    image.closest('[data-zoom]').setAttribute('aria-label', 'Enlarge ' + alt);
    if (!motion.matches) image.animate([{opacity:.35, transform:'translateY(6px)'}, {opacity:1, transform:'none'}], {duration:400});
  }
  function group(selector, update) {
    const items = document.querySelectorAll(selector + ' button');
    items.forEach((item, index) => item.onclick = () => {
      items.forEach(b => b.setAttribute('aria-pressed', String(item === b)));
      update(item, index);
    });
  }
  group('.switches', (_, i) => {
    change('.mac img', ['lost','grid','opening'][i], ['Lost in Translation film detail','Film discovery by mood','Midnight Matinee lobby'][i]);
    change('.rig .handset img', ['detail','thai','lobby-mobile'][i], ['Happy Old Year film detail on mobile','Thai Cinema collection on mobile','Midnight Matinee lobby on mobile'][i]);
  });
  group('.steps', (button, i) => change('.house img', ['my-list','seat','snacks-mobile','ticket'][i], button.textContent));
  group('.chapters', (button, i) => {
    change('.wrap-story img', ['wrapped','year','hours','mood','summary'][i], 'Matinee Wrapped sample year · ' + button.textContent + (i === 4 ? ' · 11 films, 22h 30m, Shake me up' : ''));
  });
  const wipe = find('.wipe');
  wipe.querySelector('input').oninput = e => wipe.style.setProperty('--split', e.target.value + '%');

  const pairs = document.querySelectorAll('.soul .voices');
  group('.trilogy', (_, index) => {
    pairs.forEach((pair, i) => { pair.hidden = i !== index; });
  });

  const finale = find('.final-reel');
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      finale.classList.add('show-credits');
      observer.disconnect();
    }
  }, {threshold:.25});
  observer.observe(finale);
  const notes = new Map();
  const input = find('#memory');
  const title = find('label[for=memory]');
  const form = find('.souvenir form');
  const saved = find('.kept');
  function displayNote(show) {
    form.hidden = show;
    saved.hidden = !show;
    saved.querySelector('b').textContent = title.textContent;
    saved.querySelector('p').textContent = input.value;
  }
  group('.rack', button => {
    const year = document.createElement('small');
    year.textContent = button.dataset.year;
    find('.pick').replaceChildren(button.dataset.film + ' ', year);
    notes.set(title.textContent, input.value);
    title.textContent = button.dataset.film;
    input.value = notes.get(title.textContent) || '';
    displayNote(false);
  });
  form.onsubmit = event => {
    event.preventDefault();
    if (!input.value.trim()) return input.focus();
    displayNote(true);
    saved.querySelector('button').focus({preventScroll:true});
  };
  saved.querySelector('button').onclick = () => { displayNote(false); input.focus(); };
  const dialog = find('.zoom');
  document.querySelectorAll('[data-zoom]').forEach(button => button.onclick = () => {
    const image = button.matches('.zoom-card') ? find('.rack [aria-pressed=true] img') : button.querySelector('img');
    find('.zoom img').src = image.src;
    find('.zoom img').alt = image.alt;
    dialog.showModal();
  });
  dialog.onclick = event => { if (event.target.tagName !== 'IMG') dialog.close(); };
})();

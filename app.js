const theme = document.querySelector('#theme');
const shot = document.querySelector('#shot');
const buttons = [...document.querySelectorAll('[data-page]')];
const en = document.documentElement.lang === 'en';
const captions = en ? {
  downloads: 'Select a file to see its progress and remaining time.',
  capture: 'Review detected links and choose the files to keep.',
  format: 'Compare video and audio formats, duration and estimated size.',
  settings: 'Change the language, theme, folder and closing behavior.'
} : {
  downloads: 'Sélectionnez un fichier pour voir sa progression et le temps restant.',
  capture: 'Vérifiez les liens détectés et choisissez les fichiers à conserver.',
  format: 'Comparez les formats vidéo et audio, la durée et la taille estimée.',
  settings: 'Choisissez le thème, le dossier et le comportement à la fermeture.'
};
const system = matchMedia('(prefers-color-scheme: dark)');
let dark = system.matches;
let page = 'downloads';
try {
  const saved = localStorage.getItem('todown-appearance');
  if (saved) dark = saved === 'dark';
} catch { /* Navigation sans stockage local. */ }

function render() {
  document.body.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed', String(dark));
  theme.title = en ? (dark ? 'Light mode' : 'Dark mode') : dark ? 'Passer au mode clair' : 'Passer au mode sombre';
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.page === page));
  }
  shot.src = 'images/' + page + '-' + (dark ? 'dark' : 'light') + (en ? '-en.png' : '.png');
  shot.closest('a').href = document.querySelector('#zoom').href = shot.src;
  shot.alt = 'TODOWN · ' + captions[page];
  document.querySelector('#caption').textContent = captions[page];
}

theme.hidden = document.querySelector('#switcher').hidden = false;
theme.onclick = () => {
  dark = !dark;
  try { localStorage.setItem('todown-appearance', dark ? 'dark' : 'light'); } catch {}
  render();
};
for (const el of [...buttons, ...document.querySelectorAll('[data-show]')]) {
  el.onclick = () => {
    page = el.dataset.page || el.dataset.show;
    render();
  };
}
render();

const copy = document.querySelector('#copy');
if (navigator.clipboard) {
  copy.hidden = false;
  copy.onclick = async () => {
    const feedback = document.querySelector('#feedback');
    try {
      await navigator.clipboard.writeText(document.querySelector('#hash').textContent);
      feedback.textContent = en ? 'Hash copied.' : 'Empreinte copiée.';
    } catch {
      feedback.textContent = en ? 'Select the text to copy it manually.' : 'Sélectionnez le texte pour le copier manuellement.';
    }
  };
}

const player = document.querySelector('#demo video');
const chapters = [...document.querySelectorAll('[data-time]')];
document.querySelector('.chapters').hidden = false;
for (const chapter of chapters) {
  chapter.onclick = () => {
    player.currentTime = Number(chapter.dataset.time);
    player.play().catch(() => player.focus());
    if (player.getBoundingClientRect().top < 0) player.scrollIntoView({block: 'center'});
  };
}
player.addEventListener('timeupdate', () => {
  const current = chapters.filter(c => Number(c.dataset.time) <= player.currentTime).pop();
  for (const chapter of chapters) chapter.setAttribute('aria-current', String(current === chapter));
});
const languageLink = document.querySelector('.lang');
function updateLanguageLink() {
  languageLink.hash = location.hash;
}
updateLanguageLink();
window.addEventListener('hashchange', updateLanguageLink);

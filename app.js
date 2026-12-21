const theme = document.querySelector('#theme');
const shot = document.querySelector('#shot');
const buttons = [...document.querySelectorAll('[data-page]')];
const captions = {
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
  theme.title = dark ? 'Passer au mode clair' : 'Passer au mode sombre';
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.page === page));
  }
  shot.src = 'images/' + page + '-' + (dark ? 'dark' : 'light') + '.png';
  shot.closest('a').href = document.querySelector('#zoom').href = shot.src;
  shot.alt = 'Démonstration de TODOWN · ' + captions[page];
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
      feedback.textContent = 'Empreinte copiée.';
    } catch {
      feedback.textContent = 'Sélectionnez le texte pour le copier manuellement.';
    }
  };
}

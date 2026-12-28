const notesList = document.querySelector('#notesList');
const filters = document.querySelector('#filters');
const dialog = document.querySelector('#noteDialog');
const prompts = [
  'What is the oldest thing you can see from where you are sitting?',
  'Find a color that does not belong, but works anyway.',
  'What sound is happening at the very edge of your attention?',
  'Notice one thing that was made by hand.'
];
let promptIndex = 0;

filters.addEventListener('click', (event) => {
  const button = event.target.closest('.pill');
  if (!button) return;
  document.querySelectorAll('.pill').forEach((pill) => pill.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  document.querySelectorAll('.note-card').forEach((card) => {
    card.hidden = filter !== 'all' && card.dataset.type !== filter;
  });
});

document.querySelector('#addNote').addEventListener('click', () => dialog.showModal());
document.querySelector('#noteForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = document.querySelector('#noteText').value.trim();
  const place = document.querySelector('#notePlace').value.trim() || 'Somewhere nearby';
  const type = document.querySelector('#noteType').value;
  const label = type === 'found' ? 'FOUND' : 'THOUGHT';
  const card = document.createElement('article');
  card.className = 'note-card';
  card.dataset.type = type;
  card.innerHTML = `<div class="card-meta"><span class="tag ${type}-tag">${label}</span><span class="mono muted">NOW · 18 NOV</span></div><p class="note-copy">${text.replace(/[<>]/g, '')}</p><div class="card-footer"><span class="location">↗ ${place.replace(/[<>]/g, '')}</span><button class="more" aria-label="More actions">•••</button></div>`;
  notesList.prepend(card);
  dialog.close();
  event.target.reset();
});

document.querySelector('#shufflePrompt').addEventListener('click', (event) => {
  promptIndex = (promptIndex + 1) % prompts.length;
  const text = event.currentTarget.previousElementSibling;
  text.style.opacity = '0';
  setTimeout(() => { text.textContent = prompts[promptIndex]; text.style.opacity = '1'; }, 140);
});

document.querySelector('#themeToggle').addEventListener('click', () => document.body.classList.toggle('light'));
document.querySelector('#loadMore').addEventListener('click', (event) => {
  event.currentTarget.textContent = 'You have reached the beginning ↑';
  event.currentTarget.style.color = 'var(--lime)';
});

const today = new Date();
document.querySelector('#today').textContent = today.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase() + ' / ' + String(today.getDate()).padStart(2, '0') + ' ' + today.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();

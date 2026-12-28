const resources = [
  {
    title: 'Sikkim Government School Textbooks',
    board: 'Sikkim Government Schools',
    classes: ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'],
    description: 'Official SCERT Sikkim textbook catalogue. Check the source for available titles, subjects, and medium.',
    url: 'https://www.scertsikkim.ac.in/textbooks'
  }
];

const button = document.getElementById('searchBtn');
const boardFilter = document.getElementById('board');
const classFilter = document.getElementById('class');
const languageFilter = document.getElementById('language');
const message = document.getElementById('searchMessage');
const results = document.getElementById('searchResults');

button.addEventListener('click', () => {
  const board = boardFilter.value;
  const selectedClass = classFilter.value;
  const language = languageFilter.value;
  const matches = resources.filter(resource =>
    (!board || board === 'State Boards' || resource.board === board) &&
    (!selectedClass || resource.classes.includes(selectedClass))
  );

  results.replaceChildren();

  if (matches.length === 0) {
    message.textContent = 'No catalogue entry matches those filters. This starter catalogue currently includes Sikkim SCERT textbooks for Classes 1–5.';
    return;
  }

  message.textContent = `Found ${matches.length} official resource${matches.length === 1 ? '' : 's'}.${language ? ` The selected language (${language}) is not indexed for this source; confirm the available medium on the official page.` : ' Confirm available titles, subjects, and medium on the official page.'}`;

  matches.forEach(resource => {
    const card = document.createElement('a');
    card.className = 'card';
    card.href = resource.url;
    card.target = '_blank';
    card.rel = 'noopener';

    const heading = document.createElement('h3');
    heading.textContent = resource.title;
    const description = document.createElement('p');
    description.textContent = resource.description;
    const source = document.createElement('p');
    source.className = 'muted';
    source.textContent = 'Open official SCERT Sikkim catalogue';

    card.append(heading, description, source);
    results.append(card);
  });
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(error => {
      console.error('Service worker registration failed:', error);
    });
  });
}

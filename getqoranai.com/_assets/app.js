const stories = [
  [
    "qoran",
    "Reading",
    "How to start reading the Quran again when it’s been longer than you meant",
    "Leave a bookmark at the beginning of a short passage you remember. Tomorrow, open there before you look at how many pages are left. Read the Arabic, a translation, or both, at the speed the words need.",
    "Before closing the book, decide exactly when you’ll come back. “After I put the breakfast dishes away” gives you a moment you can recognise. If you miss it, return to that same bookmark without adding extra pages."
  ],
  [
    "dawn",
    "Reflection",
    "A quiet moment for today: before sunrise",
    "Think about the last person who made an ordinary task easier for you. Picture the small details of what they did. What did that give you time or space to do?",
    "Take a minute after your reading to write a specific thank you. You can keep it in your notebook or share it with them when the day begins."
  ],
  [
    "library",
    "Reading",
    "Choosing your first English translation and what to look for in the footnotes",
    "At the library, find the same short surah in two editions. Read each aloud and notice where the English changes your pace. Look for an introduction that explains the translator’s choices.",
    "Now find a word that differs across the two. Check whether a note explains another possible meaning. A useful edition makes it easy to tell the translator’s commentary apart from the translated passage."
  ],
  [
    "mosque",
    "Community",
    "Your first visit to a mosque reading circle: what to bring and how to join in",
    "Ask the organiser which passage the group is working on and whether visitors can simply listen. Some circles focus on reciting together, while others spend the evening discussing a translation.",
    "Pack a notebook and check whether copies are provided. Arrive a few minutes early so you can introduce yourself and find the right page before everyone settles down."
  ],
  [
    "notes",
    "Reflection",
    "A three-line journal for the verses you want to carry into the rest of your day",
    "On the first line, put a chapter and verse number so you can find the passage again. On the second, describe what held your attention in your own words.",
    "Use the last line for a question. Give it a date and some room underneath. In a week, look at that question again and see whether the surrounding verses have changed it."
  ],
  [
    "woods",
    "Lifestyle",
    "A listening walk through the park with a single short surah",
    "Choose a familiar route with a bench halfway round. Read a translation before leaving, then choose a recitation of the same passage from your own library.",
    "Pause at the bench and recall the rhythm of a phrase you recognised. On the way home, listen once more. Back indoors, find the phrase on the page."
  ],
  [
    "cover",
    "Reading",
    "How to pick up the thread of a longer surah when you only have ten minutes",
    "Give yesterday’s final two verses a second reading. Look back far enough to identify who is speaking and who is being addressed.",
    "When you stop today, leave a slip of paper with a short question about the next passage. Use that question to begin your next session."
  ],
  [
    "sea",
    "Reflection",
    "Reading Surah Ar-Rahman slowly and listening for the refrain",
    "Read the opening section with a pencil and a loose sheet of paper nearby. Each time the refrain returns, jot down the image that came just before it.",
    "Compare the first three images you wrote down. Choose one to notice on your way to work or school today. In the evening, record what you saw."
  ],
  [
    "lamp",
    "Lifestyle",
    "Building a reading corner in the smallest room in the house",
    "Start with the seat you already use. Open a book there at your usual reading hour. If your hand casts a shadow across the page, move the lamp to the other side.",
    "Clear a space for a single book and a pencil within reach. Try the spot for three evenings before buying anything new."
  ],
  [
    "mecca",
    "Community",
    "The stories behind a family’s first journey to Makkah: questions to ask at home",
    "Invite a relative to bring a photo or an object from the journey. Begin with a concrete question. What did they pack, and what did they wish they’d brought?",
    "Ask which sound they remember most clearly. Write their answer in their own words, and ask permission before adding it to a shared family album."
  ],
  [
    "road",
    "Lifestyle",
    "Travelling this week? A simple way to keep your place away from home",
    "Photograph the page number and write down the chapter and verse. Page numbers vary between editions, so the second reference is the one you’ll want if you borrow a copy.",
    "Pick one quiet point in your journey, like waiting at the gate. Save the passage offline before leaving so you can read even without a signal."
  ],
  [
    "fern",
    "Reflection",
    "A garden notebook for noticing the plants mentioned in the Quran",
    "Start with the olive in Surah At-Tin. Find a picture of the tree and look closely at the leaves, the colour of the fruit and the shape of the branches.",
    "Draw a leaf beside the reference in your notebook. On your next walk, notice which trees you can name and pick one unfamiliar tree to learn about."
  ]
];
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const menu = $('.menu');
function toggleMenu(open) {
  $('nav').classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? '×' : '☰';
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
$('nav').onclick = () => toggleMenu(false);

const dialog = $('dialog');
const body = $('#body');
const results = $('#results');
const query = $('#query');
const key = 'get-qoran-saved';
let saved = new Set();
try {
  const ids = JSON.parse(localStorage.getItem(key));
  if (Array.isArray(ids)) saved = new Set(ids.filter(i => Number.isInteger(i) && stories[i]));
} catch {}
function show(title) {
  results.hidden = true;
  $('#heading').textContent = title;
  body.replaceChildren();
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $('.close').focus();
}
$('.close').onclick = () => dialog.close();
dialog.onclick = e => {
  if (e.target === dialog && !dialog.matches(':hover')) dialog.close();
};
function read(i) {
  const [photo,topic,title,first,last] = stories[i];
  show(title);
  body.innerHTML = '<img alt="" src="./_assets/'+photo+'.svg"><p>'+first+'</p><p>'+last+'</p><button class="cta"></button>';
  const button = $('#body button');
  const update = () => button.textContent = saved.has(i) ? 'Remove from saved' : 'Save story';
  update();
  button.onclick = () => {
    if (saved.has(i)) saved.delete(i);
    else saved.add(i);
    try { localStorage.setItem(key, JSON.stringify([...saved])); } catch {}
    update();
  };
}
all('article').forEach(card => card.querySelector('button').onclick = () => read(+card.dataset.id));
function list(container, ids, empty) {
  container.replaceChildren();
  if (!ids.length) {
    const p = document.createElement('p');
    p.textContent = empty;
    container.append(p);
  }
  ids.forEach(i => {
    const button = document.createElement('button');
    button.className = 'result';
    button.textContent = stories[i][2];
    button.onclick = () => read(i);
    container.append(button);
  });
}
all('.saved').forEach(button => button.onclick = () => {
  show('Saved stories');
  list(body,[...saved],'Open a story and choose Save story to keep it here.');
});
function search() {
  toggleMenu(false);
  const term = query.value.trim().toLowerCase();
  results.hidden = !term;
  if (!term) return;
  const ids = stories.map((_,i) => i).filter(i => stories[i].slice(1).join(' ').toLowerCase().includes(term));
  list(results, ids, 'No stories found. Try “reading” or “garden”.');
  results.scrollTop = 0;
}
query.oninput = query.onfocus = search;
query.onkeydown = e => {
  if (!results.hidden && e.key === 'Enter') results.querySelector('button')?.click();
  if (e.key === 'ArrowDown') results.querySelector('button')?.focus();
};
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    results.hidden = true;
    toggleMenu(false);
  }
});
document.addEventListener('click', e => {
  if (!e.target.closest('.search')) results.hidden = true;
  if (!e.target.closest('header')) toggleMenu(false);
});

if ($('.rail')) {
  const cards = all('.rail article');
  const mobile = matchMedia('(max-width:850px)');
  let start = 0;
  function slide(step) {
    start = (start + step + cards.length) % cards.length;
    cards.forEach((card,i) => {
      const order = (i - start + cards.length) % cards.length;
      card.hidden = order >= (mobile.matches ? 2 : 4);
      card.style.order = order;
    });
  }
  $('.prev').onclick = () => slide(-1);
  $('.next').onclick = () => slide(1);
  mobile.addEventListener('change', () => slide(0));
  slide(0);
}
if ($('.filters')) {
  const filters = all('.filters button');
  function filter(topic) {
    filters.forEach(button => button.setAttribute('aria-pressed',button.textContent === topic));
    all('.grid article').forEach(card => card.hidden = topic !== 'All' && topic !== card.dataset.topic);
  }
  filters.forEach(button => button.onclick = () => filter(button.textContent));
  const topic = new URLSearchParams(location.search).get('topic');
  filter(filters.some(b => b.textContent === topic) ? topic : 'All');
}
if ($('#plan')) {
  const tabs = all('[role=tab]');
  const pages = $('#pages');
  const days = $('#days');
  function estimate() {
    const count = pages.valueAsNumber;
    const duration = days.valueAsNumber;
    const valid = count && duration && pages.validity.valid && days.validity.valid;
    const pace = valid ? Math.ceil(count / duration) : 0;
    tabs.forEach(tab => tab.setAttribute('aria-selected',+tab.dataset.days === duration));
    $('#arc').style.strokeDasharray = (valid ? 100*pace/(pace+6) : 0)+' 100';
    $('output').textContent = valid ? pace+' '+(pace === 1 ? 'page' : 'pages')+' per day' : 'Enter whole numbers from 1 to 9,999';
  }
  tabs.forEach((tab,i) => {
    tab.onclick = () => {
      days.value = tab.dataset.days;
      estimate();
    };
    tab.onkeydown = e => {
      if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
      const next = tabs[(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length];
      next.focus();
      next.click();
    };
  });
  pages.oninput = days.oninput = estimate;
  estimate();
}
all('details').forEach(item => item.ontoggle = () => {
  if (item.open) all('details').forEach(other => {
    if (item !== other) other.open = false;
  });
});

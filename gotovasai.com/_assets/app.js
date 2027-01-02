const designs = [
  {
    "name": "Monogram seal",
    "group": "Monograms",
    "label": "G",
    "description": "A double-ring initial for envelope seals and round labels.",
    "color": "#29579b",
    "width": 110
  },
  {
    "name": "Mountain sunset",
    "group": "T-shirts",
    "label": "OUTDOORS",
    "description": "Make a matching set of shirts for your next trail weekend.",
    "color": "#203953",
    "width": 180
  },
  {
    "name": "Sunrise mug",
    "group": "Mugs",
    "label": "Good days",
    "description": "Add a morning motto to a ceramic cup or travel tumbler.",
    "color": "#a53d2b",
    "width": 191
  },
  {
    "name": "Heart sticker",
    "group": "Stickers",
    "label": "love",
    "description": "Personalize a heart for a lunchbox note or a party favor.",
    "color": "#cf315c",
    "width": 134
  },
  {
    "name": "Christmas gift tag",
    "group": "Gift tags",
    "label": "FOR YOU",
    "description": "Tie a little evergreen to a wrapped gift. Punch the circle after printing.",
    "color": "#216c5a",
    "width": 115
  },
  {
    "name": "Rainbow sticker",
    "group": "Stickers",
    "label": "BRIGHT SIDE",
    "description": "A cheerful arch for notebooks, water bottles and journal covers.",
    "color": "#794f9c",
    "width": 186
  },
  {
    "name": "Floral monogram",
    "group": "Monograms",
    "label": "AB",
    "description": "Frame two initials in petals for wedding stationery.",
    "color": "#7651a5",
    "width": 93
  },
  {
    "name": "Coffee club",
    "group": "Mugs",
    "label": "Coffee club",
    "description": "Give each person at the breakfast table a signature mug.",
    "color": "#70402b",
    "width": 180
  },
  {
    "name": "Varsity lettering",
    "group": "T-shirts",
    "label": "CREW",
    "description": "Set a team name between two bold stripes for a reunion tee.",
    "color": "#224a87",
    "width": 194
  },
  {
    "name": "Pantry label",
    "group": "Gift tags",
    "label": "Honey",
    "description": "Finish jars of homemade preserves with a simple framed label.",
    "color": "#875117",
    "width": 171
  }
];
const graphics = ["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-110 -110 220 220\" width=\"440\" height=\"440\" color=\"#29579b\" fill=\"currentColor\">\n<circle r=\"91\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\"/><circle r=\"80\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"3 5\"/>\n<text y=\"41.25\" font-family=\"Georgia, serif\" font-weight=\"bold\" font-size=\"125\" fill=\"currentColor\" text-anchor=\"middle\" textLength=\"77.5\" lengthAdjust=\"spacingAndGlyphs\">G</text>\n</svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-110 -110 220 220\" width=\"440\" height=\"440\" color=\"#203953\" fill=\"currentColor\">\n<circle cy=\"-20\" r=\"67\" fill=\"#ffb747\"/><path fill=\"#f37153\" d=\"M-67-18H67L64 0H-64ZM-62 5H62L48 25H-48Z\"/><path d=\"M-100 49L-28-50L7-6L28-29L100 49Z\"/><path fill=\"white\" d=\"M-55-12L-28-50L-6-22L-29-33L-35-20L-37-28Z\"/>\n<text y=\"80.6\" font-family=\"Georgia, serif\" font-weight=\"bold\" font-size=\"20\" fill=\"currentColor\" text-anchor=\"middle\" textLength=\"99.2\" lengthAdjust=\"spacingAndGlyphs\">OUTDOORS</text>\n</svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-110 -110 220 220\" width=\"440\" height=\"440\" color=\"#a53d2b\" fill=\"currentColor\">\n<path d=\"M-46-9a46 46 0 0 1 92 0\" fill=\"#ffae32\"/><path d=\"M0-70v-19\" transform=\"rotate(-80 0 -9)\" stroke=\"currentColor\" stroke-width=\"6\"/><path d=\"M0-70v-19\" transform=\"rotate(-60 0 -9)\" stroke=\"currentColor\" stroke-width=\"6\"/><path d=\"M0-70v-19\" transform=\"rotate(-40 0 -9)\" stroke=\"currentColor\" stroke-width=\"6\"/><path d=\"M0-70v-19\" transform=\"rotate(-20 0 -9)\" stroke=\"currentColor\" stroke-width=\"6\"/><path d=\"M0-70v-19\" transform=\"rotate(0 0 -9)\" stroke=\"currentColor\" stroke-width=\"6\"/><path d=\"M0-70v-19\" transform=\"rotate(20 0 -9)\" stroke=\"currentColor\" stroke-width=\"6\"/><path d=\"M0-70v-19\" transform=\"rotate(40 0 -9)\" stroke=\"currentColor\" stroke-width=\"6\"/><path d=\"M0-70v-19\" transform=\"rotate(60 0 -9)\" stroke=\"currentColor\" stroke-width=\"6\"/><path d=\"M0-70v-19\" transform=\"rotate(80 0 -9)\" stroke=\"currentColor\" stroke-width=\"6\"/><path d=\"M-80 60Q0 41 80 60Q0 55-80 60\"/>\n<text y=\"35.88\" font-family=\"Georgia, serif\" font-weight=\"bold\" font-size=\"36\" fill=\"currentColor\" text-anchor=\"middle\" textLength=\"191\" lengthAdjust=\"spacingAndGlyphs\">Good days</text>\n</svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-110 -110 220 220\" width=\"440\" height=\"440\" color=\"#cf315c\" fill=\"currentColor\">\n<path d=\"M0 92C-182-41-55-119 0-54C55-119 182-41 0 92Z\"/>\n<text y=\"11.53\" font-family=\"Georgia, serif\" font-weight=\"bold\" font-size=\"41\" fill=\"white\" text-anchor=\"middle\" textLength=\"101.68\" lengthAdjust=\"spacingAndGlyphs\">love</text>\n</svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-110 -110 220 220\" width=\"440\" height=\"440\" color=\"#216c5a\" fill=\"currentColor\">\n<path d=\"M-69 93V-51L-28-94H28L69-51V93Z\" stroke=\"currentColor\" stroke-width=\"4\" fill=\"none\"/><circle cy=\"-72\" r=\"7\"/><path d=\"M0-51L-31 0H-19L-42 32H42L19 0H31Z\"/>\n<text y=\"66.94\" font-family=\"Georgia, serif\" font-weight=\"bold\" font-size=\"18\" fill=\"currentColor\" text-anchor=\"middle\" textLength=\"78.12\" lengthAdjust=\"spacingAndGlyphs\">FOR YOU</text>\n</svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-110 -110 220 220\" width=\"440\" height=\"440\" color=\"#794f9c\" fill=\"currentColor\">\n<path d=\"M-90 17a90 90 0 0 1 180 0\" stroke=\"#e45c61\" fill=\"none\" stroke-width=\"16\"/><path d=\"M-70 17a70 70 0 0 1 140 0\" stroke=\"#f7a930\" fill=\"none\" stroke-width=\"16\"/><path d=\"M-50 17a50 50 0 0 1 100 0\" stroke=\"#30978f\" fill=\"none\" stroke-width=\"16\"/><path d=\"M-30 17a30 30 0 0 1 60 0\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"16\"/>\n<text y=\"57.59\" font-family=\"Georgia, serif\" font-weight=\"bold\" font-size=\"23\" fill=\"currentColor\" text-anchor=\"middle\" textLength=\"156.86\" lengthAdjust=\"spacingAndGlyphs\">BRIGHT SIDE</text>\n</svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-110 -110 220 220\" width=\"440\" height=\"440\" color=\"#7651a5\" fill=\"currentColor\">\n<ellipse cy=\"-71\" rx=\"14\" ry=\"27\" transform=\"rotate(0)\"/><ellipse cy=\"-71\" rx=\"14\" ry=\"27\" transform=\"rotate(24)\"/><ellipse cy=\"-71\" rx=\"14\" ry=\"27\" transform=\"rotate(48)\"/><ellipse cy=\"-71\" rx=\"14\" ry=\"27\" transform=\"rotate(72)\"/><ellipse cy=\"-71\" rx=\"14\" ry=\"27\" transform=\"rotate(96)\"/><ellipse cy=\"-71\" rx=\"14\" ry=\"27\" transform=\"rotate(120)\"/><ellipse cy=\"-71\" rx=\"14\" ry=\"27\" transform=\"rotate(144)\"/><ellipse cy=\"-71\" rx=\"14\" ry=\"27\" transform=\"rotate(168)\"/><ellipse cy=\"-71\" rx=\"14\" ry=\"27\" transform=\"rotate(192)\"/><ellipse cy=\"-71\" rx=\"14\" ry=\"27\" transform=\"rotate(216)\"/><ellipse cy=\"-71\" rx=\"14\" ry=\"27\" transform=\"rotate(240)\"/><ellipse cy=\"-71\" rx=\"14\" ry=\"27\" transform=\"rotate(264)\"/><ellipse cy=\"-71\" rx=\"14\" ry=\"27\" transform=\"rotate(288)\"/><ellipse cy=\"-71\" rx=\"14\" ry=\"27\" transform=\"rotate(312)\"/><ellipse cy=\"-71\" rx=\"14\" ry=\"27\" transform=\"rotate(336)\"/><circle r=\"56\" fill=\"white\"/>\n<text y=\"15.84\" font-family=\"Georgia, serif\" font-weight=\"bold\" font-size=\"48\" fill=\"currentColor\" text-anchor=\"middle\" textLength=\"59.52\" lengthAdjust=\"spacingAndGlyphs\">AB</text>\n</svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-110 -110 220 220\" width=\"440\" height=\"440\" color=\"#70402b\" fill=\"currentColor\">\n<path d=\"M-51-40H44V-30C98-47 91 15 37 8Q0 53-51 8ZM-62 23H63V29H-62Z\" fill-rule=\"evenodd\"/><ellipse cx=\"54\" cy=\"-11\" rx=\"14\" ry=\"10\" fill=\"white\"/><path d=\"M-21-47Q-31-60-20-78M5-47Q-6-61 8-89\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"6\"/>\n<text y=\"69.24\" font-family=\"Georgia, serif\" font-weight=\"bold\" font-size=\"28\" fill=\"currentColor\" text-anchor=\"middle\" textLength=\"180\" lengthAdjust=\"spacingAndGlyphs\">Coffee club</text>\n</svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-110 -110 220 220\" width=\"440\" height=\"440\" color=\"#224a87\" fill=\"currentColor\">\n<path d=\"M-98-48H98V-40H-98ZM-98 48H98V40H-98Z\"/>\n<text y=\"19.8\" font-family=\"Georgia, serif\" font-weight=\"bold\" font-size=\"60\" fill=\"currentColor\" text-anchor=\"middle\" textLength=\"148.8\" lengthAdjust=\"spacingAndGlyphs\">CREW</text>\n</svg>", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-110 -110 220 220\" width=\"440\" height=\"440\" color=\"#875117\" fill=\"currentColor\">\n<rect x=\"-98\" y=\"-62\" width=\"196\" height=\"124\" rx=\"25\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\"/><path d=\"M-68-42H68V-39H-68ZM-68 42H68V39H-68Z\"/>\n<text y=\"11.88\" font-family=\"Georgia, serif\" font-weight=\"bold\" font-size=\"36\" fill=\"currentColor\" text-anchor=\"middle\" textLength=\"111.6\" lengthAdjust=\"spacingAndGlyphs\">Honey</text>\n</svg>"];
const $ = s => document.querySelector(s);
const all = s => Array.from(document.querySelectorAll(s));
const url = i => 'explore.html?design=' + i + '#studio';
const matches = (item, query) => {
  const searchable = Object.values(item).join(' ').toLowerCase().replace(/-/g,' ');
  return query.toLowerCase().replace(/-/g,' ').trim().split(/\s+/).every(word => searchable.includes(word));
};

const toggle = $('.toggle');
function menu(open) {
  toggle.setAttribute('aria-expanded', open);
  $('#menu').classList.toggle('open',open);
}
toggle.onclick = () => menu(!$('#menu').classList.contains('open'));
$('#menu').onclick = () => menu(false);
const picks = [[4,'Christmas','Personalize a holiday gift tag'],[2,'Gifts','Make a morning mug'],[6,'Paper','Create a floral monogram']];
const [prev,next,closeBar] = all('.promo button');
let pick = 0;
function cycle(step) {
  pick = (pick + step + picks.length) % picks.length;
  const [id,kind,title] = picks[pick];
  $('.promo a').href = url(id);
  $('.promo a').innerHTML = '<small>'+kind+'</small> '+title+' →';
}
prev.onclick = () => cycle(-1);
next.onclick = () => cycle(1);
closeBar.onclick = () => $('.promo').hidden = true;

all('.search').forEach(form => {
  const field = form.querySelector('input');
  const results = form.querySelector('.results');
  function suggest() {
    results.replaceChildren();
    designs.forEach((d,i) => {
      if (!matches(d,field.value)) return;
      const link = document.createElement('a');
      link.href = url(i);
      link.textContent = d.name + ' · ' + d.group;
      results.append(link);
    });
    if (!results.childElementCount) results.textContent = 'No matches. Try “mug” or “sticker”.';
    results.hidden = !field.value.trim();
  }
  field.oninput = field.onfocus = suggest;
  form.onfocusout = e => { if (!form.contains(e.relatedTarget)) results.hidden = true; };
  form.onkeydown = e => {
    if (e.key === 'Escape') { field.focus(); results.hidden = true; }
    if (e.key === 'ArrowDown' && !results.hidden) {
      e.preventDefault();
      (e.target.nextElementSibling || results.firstElementChild)?.focus();
    }
  };
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#menu').classList.contains('open')) {
    menu(false);
    toggle.focus();
  }
});

const tabs = all('[role="tab"]');
function selectTab(tab) {
  const i = tab.dataset.id;
  tabs.forEach(t => {
    t.setAttribute('aria-selected',t === tab);
    t.tabIndex = t === tab ? 0 : -1;
  });
  $('#panel').setAttribute('aria-labelledby',tab.id);
  $('#panel img').src = './_assets/design-'+i+'.svg';
  $('#panel img').alt = $('#panel figcaption').textContent = designs[i].name;
  $('#edit').href = url(i);
}
tabs.forEach((tab,i) => {
  tab.onclick = () => selectTab(tab);
  tab.onkeydown = e => {
    if (!['ArrowRight','ArrowLeft'].includes(e.key)) return;
    e.preventDefault();
    const target = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    target.focus();
    selectTab(target);
  };
});
if (tabs.length) selectTab(tabs[0]);

if ($('#calculator')) {
  function estimate() {
    const [w,h] = $('#paper').value.split(',').map(Number);
    const x = $('#wide').valueAsNumber, y = $('#tall').valueAsNumber;
    const fit = (sheet,size) => Math.floor((sheet - .375 + 1e-9)/(size + .125));
    const cols = fit(w,x), rows = fit(h,y);
    $('output').textContent = !(x >= .1 && y >= .1) ? 'Enter sizes of at least 0.1 in.' :
      cols && rows ? cols * rows + ' per sheet · ' + cols + ' across × ' + rows + ' down' : 'Too large for this sheet.';
  }
  $('#calculator').oninput = estimate;
  estimate();
}
all('details').forEach(item => item.ontoggle = () => {
  if (item.open) all('details').forEach(other => { if (other !== item) other.open = false; });
});

if ($('#studio')) {
  const params = new URLSearchParams(location.search);
  const filter = $('#filter'), template = $('#template'), letters = $('#letters'), ink = $('#ink');
  filter.value = params.get('q') || '';
  function filterLibrary() {
    let count = 0;
    all('[data-index]').forEach(card => {
      card.hidden = !matches(designs[card.dataset.index],filter.value);
      if (!card.hidden) count++;
    });
    $('#count').textContent = count ? count + (count === 1 ? ' design' : ' designs') : 'No matches. Clear the filter to see all designs.';
  }
  filter.oninput = filterLibrary;
  filterLibrary();
  function update() {
    const svg = $('#art svg'), text = svg.querySelector('text');
    svg.setAttribute('color', ink.value);
    text.textContent = letters.value;
    text.setAttribute('textLength', Math.min(designs[template.value].width, Math.max(1,Array.from(letters.value).length * Number(text.getAttribute('font-size')) * .62)));
    $('#download').href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
  }
  function loadDesign() {
    const d = designs[template.value];
    $('#art').innerHTML = graphics[template.value];
    $('#hint').textContent = d.description;
    letters.value = d.label;
    ink.value = d.color;
    $('#download').download = 'Gotovas-'+d.name.replace(/ /g,'-')+'.svg';
    update();
  }
  template.value = params.get('design') || '0';
  if (template.selectedIndex < 0) template.selectedIndex = 0;
  template.onchange = loadDesign;
  letters.oninput = ink.oninput = update;
  loadDesign();
}

'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const menu = $('.menu');
menu.onclick = () => menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
$('#nav').onclick = () => menu.setAttribute('aria-expanded', 'false');
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});

if ($('#timer')) {
  const tabs = all('[role=tab]');
  const start = $('#start');
  const label = $('.face small');
  const title = document.title;
  let mode = 0, duration = 1500000, remaining = duration, deadline, interval;
  function paint() {
    const seconds = Math.ceil(remaining / 1000);
    const time = [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':');
    $('[role=timer]').textContent = time;
    $('#progress').style.strokeDashoffset = 100 * (1 - remaining / duration);
    document.title = remaining === duration ? title : (remaining ? time : 'Finished') + ' | Try Nilax';
  }
  function stop() {
    clearInterval(interval);
    interval = null;
    start.classList.remove('running');
  }
  function tick() {
    remaining = Math.max(0, deadline - Date.now());
    if (!remaining) {
      stop();
      label.textContent = mode ? 'Break complete' : 'Session complete';
      start.textContent = 'Restart';
    }
    paint();
  }
  function reset() {
    stop();
    remaining = duration;
    start.textContent = 'Start';
    label.textContent = mode ? 'Ready for a break' : 'Ready to focus';
    paint();
  }
  start.onclick = () => {
    if (interval) {
      tick();
      if (!remaining) return;
      stop();
      start.textContent = 'Resume';
      label.textContent = 'Paused';
    } else {
      if (!remaining) remaining = duration;
      deadline = Date.now() + remaining;
      interval = setInterval(tick, 200);
      start.classList.add('running');
      start.textContent = 'Pause';
      label.textContent = mode ? 'On break' : 'Focusing';
      tick();
    }
  };
  $('#reset').onclick = reset;
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-controls', 'clock-panel');
    tab.onclick = () => {
      if (mode === i) return;
      mode = i;
      tabs.forEach(t => {
        t.tabIndex = t === tab ? 0 : -1;
        t.setAttribute('aria-selected', String(t === tab));
      });
      $('.face').setAttribute('aria-labelledby', tab.id);
      duration = [25, 5, 15][i] * 60000;
      reset();
    };
    tab.onkeydown = event => {
      const next = {ArrowRight:(i+1)%3, ArrowLeft:(i+2)%3, Home:0, End:2}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      tabs[next].focus();
      tabs[next].click();
    };
  });
  $('.face').id = 'clock-panel';
}

if ($('.filters')) {
  const search = $('[type=search]');
  const buttons = all('.filters button');
  function filter() {
    const query = search.value.trim().toLowerCase();
    const group = $('.filters [aria-pressed=true]').textContent;
    let count = 0;
    for (const card of all('article')) {
      card.hidden = (group !== 'All' && group !== card.dataset.group) || !card.textContent.toLowerCase().includes(query);
      if (!card.hidden) count++;
    }
    $('#results').classList.toggle('sr', count > 0);
    $('#results').textContent = count ? count + ' tools found' : 'No matches. Try another word or choose All.';
  }
  buttons.forEach(button => button.onclick = () => {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    filter();
  });
  search.oninput = filter;
  filter();
}

all('details').forEach(item => item.ontoggle = () => {
  if (item.open) all('details').forEach(other => { if (other !== item) other.open = false; });
});

const words = text => (text.match(/\S+/gu) || []).length;
const minutes = time => Number(time.slice(0,2)) * 60 + Number(time.slice(3));
const tools = {
  count: ['Spaces and punctuation count toward the character total. Blank lines separate paragraphs.',
    [['Your text','text']], text => words(text) + ' words · ' + Array.from(text).length + ' characters · ' +
      (text.trim() ? text.trim().split(/\n\s*\n/).length : 0) + ' paragraphs'],
  read: ['Use 200 words per minute as a starting point. Adjust the pace for your audience.',
    [['Your text','text'],['Words per minute',200,1,1]], (text, pace) => {
      const seconds = Math.ceil(words(text)*60/pace);
      return Math.floor(seconds/60)+' min '+seconds%60+' sec for '+words(text)+' words';
    }],
  case: ['Choose a format, then select and copy the converted text.',
    [['Your text','text'],['Format','select']], (text,format) => text ? (format === 'UPPERCASE' ? text.toUpperCase() : text.toLowerCase()) : 'Enter text above.'],
  percent: ['Multiply the amount by the percentage and divide by 100. Results shown to four decimal places at most.',
    [['Percentage (%)',15],['Amount',240]], (p,n) => p+'% of '+n+' = '+Number((p*n/100).toFixed(4))],
  plan: ['Each full round includes one work block. Breaks only count between rounds.',
    [['Available minutes',90,1,1],['Work minutes',25,1,1],['Break minutes',5,0,1]], (time,work,rest) => {
      const rounds = Math.floor((time+rest)/(work+rest));
      return rounds+' full rounds · '+rounds*work+' min focused · '+(time-rounds*work-Math.max(0,rounds-1)*rest)+' min spare';
    }],
  split: ['Enter the bill in US dollars. The total is rounded to cents and any extra cents are distributed one per person.',
    [['Bill ($)',64.50,0,0.01],['Tip (%)',18,0],['People',3,1,1]], (bill,tip,people) => {
      const cents = Math.round(Math.round(bill*100)*(100+tip)/100);
      const share = Math.floor(cents/people), extra = cents%people;
      const money = n => '$'+(n/100).toFixed(2);
      return money(cents)+' total · '+(extra ? extra+' × '+money(share+1)+' and '+(people-extra)+' × '+money(share) : money(share)+' each');
    }],
  hours: ['An earlier finish means the next day. Matching times count as zero. Breaks are unpaid.',
    [['Start','09:00'],['Finish','17:30'],['Break minutes',30,0,1]], (from,to,rest) => {
      const net = (minutes(to)-minutes(from)+1440)%1440-rest;
      return net < 0 ? 'Break exceeds the shift.' : Math.floor(net/60)+' hr '+net%60+' min · '+(net/60).toFixed(2)+' hours';
    }],
  ratio: ['Keep the original proportions. The new height rounds to the nearest pixel.',
    [['Original width',1920,1,1],['Original height',1080,1,1],['New width',1280,1,1]], (w,h,target) => {
      const height = Math.round(h*target/w);
      return height ? target+' × '+height+' px' : 'Increase the width to reach one pixel in height.';
    }]
};

if ($('.workspace')) {
  const panel = $('.workspace');
  function openTool() {
    const key = location.hash.slice(1);
    panel.hidden = !Object.hasOwn(tools,key);
    if (panel.hidden) {
      if (key === 'tools') $('#tools').scrollIntoView();
      return;
    }
    const [description,fields,calculate] = tools[key];
    const heading = $('.workspace h2');
    heading.textContent = $('article a[href="explore.html#'+key+'"]').textContent;
    $('.workspace p').textContent = description;
    $('#fields').innerHTML = fields.map(([name,value,min=-100000000,step='any']) => {
      const input = value === 'text' ? '<textarea rows="4" placeholder="Paste or type here"></textarea>' :
        value === 'select' ? '<select><option>UPPERCASE</option><option>lowercase</option></select>' :
        typeof value === 'string' ? '<input required type="time" value="'+value+'">' :
        '<input required type="number" max="100000000" min="'+min+'" step="'+step+'" value="'+value+'">';
      return '<label>'+name+input+'</label>';
    }).join('');
    const inputs = all('#fields input,#fields textarea,#fields select');
    function update() {
      const invalid = inputs.find(el => !el.validity.valid);
      $('output').textContent = invalid ? invalid.validationMessage : calculate(...inputs.map(el => el.type === 'number' ? el.valueAsNumber : el.value));
    }
    $('#fields').oninput = update;
    update();
    heading.focus({preventScroll:true});
    panel.scrollIntoView();
  }
  window.addEventListener('hashchange', openTool);
  openTool();
}

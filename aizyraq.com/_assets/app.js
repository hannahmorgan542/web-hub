const guides = [
 ['coast','The Coastal Walk','Outdoors',45,'Find a public path with a view of the water. Start at a landmark you can identify on the way back.','Walk for twenty minutes, then stop and listen for three distinct sounds. Turn back along the same route, watching how the light changes.'],
 ['coffee','Slow Morning Coffee','Food',15,'Warm your favorite cup and start a small pot of coffee. Leave your phone in another room.','Take the first sip by a window. Try the next one after the cup has cooled for a few minutes. Which flavor shows up late?'],
 ['record','Vinyl After Hours','Music',25,'Choose one side of a record or the first five tracks of an album. Dim the overhead light.','Listen through once without skipping. Pick one instrument to follow and write down the moment it surprised you.'],
 ['room','A Sunlit Corner','Home',30,'Look for a patch of afternoon light. Clear a chair and a little space beside it.','Move a small table within reach, add a book and sit for five minutes. Adjust the angle of the chair until the page is free of glare.'],
 ['lake','Lakeside Escape','Outdoors',60,'Pack a drink and a folding seat. Pick a lakeside park with an easy route to a public overlook.','Spend half an hour watching the surface. Look for ripples from boats and compare them with the patterns the wind leaves behind.'],
 ['pasta','Tomato Pasta for Two','Food',25,'Boil 180 g of spaghetti in salted water. Meanwhile, halve two handfuls of cherry tomatoes.','Soften a sliced garlic clove in olive oil, add the tomatoes and cook until they collapse. Toss with drained pasta, a splash of cooking water and fresh basil.'],
 ['books','The Reading Stack','Books',20,'Pull out three books you already own. Choose one familiar voice and two you have barely met.','Read the first page of each aloud. Give the rest of the session to the one that sounds best today. Leave it on your nightstand.'],
 ['garden','Windowsill Garden','Home',15,'Bring your pots to the sink one at a time. Check the soil and look beneath the leaves.','Water only the plants that need it. Let each drain, wipe its saucer and take a photo to compare new growth next week.'],
 ['notes','A Page Before Bed','Writing',10,'Put a pen and notebook on your pillow before dinner. When you return, date the page.','Describe one small scene from today in five sentences. Include a color, a sound and one line of dialogue. Stop there.'],
 ['trail','Into the Pines','Outdoors',40,'Pick a familiar marked loop in a nearby park. Check the route and daylight before leaving.','At each bend, look for a different leaf shape. Sketch the most distinctive one from memory when you return.'],
 ['tea','Citrus Tea Break','Food',10,'Brew a cup of black tea. Wash a lemon and peel off a narrow strip of yellow zest.','Twist the zest over the cup to release the oils. Rub it along the rim, then add a little honey to taste.'],
 ['sunset','Golden Hour Playlist','Music',20,'Choose four songs that move from bright and rhythmic to quiet. Queue them in that order.','Start the first track just before sunset and sit near a west-facing window. Swap two tracks tomorrow and notice how the ending feels.']
].map(([id,title,topic,time,intro,step])=>({id,title,topic,time,intro,step}))
const $=q=>document.querySelector(q)
const icon='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 4Q6 3 7 3H17Q18 3 18 4V21L12 17 6 21Z"/></svg>'
let saved=[]
try { saved=JSON.parse(localStorage.getItem('aizyraq-shelf')).filter(id=>guides.some(g=>g.id===id)) } catch {}
function mark(){
 document.querySelectorAll('[data-save]').forEach(btn=>{
  const active=saved.includes(btn.dataset.save)
  btn.setAttribute('aria-pressed',active)
  btn.setAttribute('aria-label',(active?'Remove from saved: ':'Save: ')+guides.find(g=>g.id===btn.dataset.save).title)
 })
 $('#count').textContent=saved.length||''
}
function cards(el,list,rank=false){
 el.innerHTML=list.map((g,i)=>`<article><button class="open" data-open="${g.id}"><span class="cover"><img src="./_assets/${g.id}.svg" alt="">${rank?`<b>${i+rank}</b>`:''}</span><strong>${g.title}</strong><small>${g.topic} · ${g.time} min</small></button><button class="save" data-save="${g.id}">${icon}</button></article>`).join('') || '<p class="empty">No guides here yet. Try another filter or bookmark a guide.</p>'
 mark()
}
function filters(el,labels,change){
 el.innerHTML=labels.map(name=>`<button aria-pressed="false">${name}</button>`).join('')
 el.onclick=ev=>{
  if(ev.target.tagName!=='BUTTON')return
  for(const btn of el.children)btn.setAttribute('aria-pressed',btn===ev.target)
  change(ev.target.textContent)
 }
 el.firstChild.click()
}
const topics=['All',...new Set(guides.map(g=>g.topic))]
function matches(g,topic,term=''){
 return (topic==='All'||topic===g.topic)&&[g.title,g.topic,g.intro,g.step].join(' ').toLowerCase().includes(term.trim().toLowerCase())
}
if($('#rank')){
 let order,start
 function renderRank(){ $("#rank").scrollLeft=0; cards($('#rank'),order.slice(start,start+5),start+1)}
 filters($('#sort'),['Trending','Popular'],name=>{
  order=name==='Trending'?guides:[6,5,9,7,10,8,11,0,3,1,2,4].map(i=>guides[i])
  start=0
  renderRank()
 })
 $('#next').onclick=()=>{const rail=$('#rank')
  if(rail.scrollLeft+rail.clientWidth<rail.scrollWidth-2){
   rail.scrollBy({left:rail.clientWidth*.85})
   return
  }
  start=start?0:5
  renderRank()}
 filters($('#topics'),topics,name=>cards($('#category'),guides.slice(5).concat(guides.slice(0,5)).filter(g=>matches(g,name)).slice(0,6)))
 const plan=()=>{
  const total=Number($('#days').value)*Number($('#minutes').value)
  $('#total').textContent=Math.floor(total/60)+' hr '+total%60+' min'
  $('#daysOut').textContent=$('#days').value
  $('#minsOut').textContent=$('#minutes').value
  $('#bars').innerHTML=Array.from({length:7},(_,i)=>`<rect x="${i*40}" y="${120-2*$('#minutes').value}" width="30" height="${2*$('#minutes').value}" rx="5" fill="${i<$('#days').value?'#00dc64':'#ddd'}"/>`).join('')
 }
 $('#planner').oninput=plan
 plan()
}
if($('#library')){
 let topic
 const refresh=()=>cards($('#library'),guides.filter(g=>matches(g,topic,$('#query').value)))
 filters($('#topics'),topics,name=>{topic=name;refresh()})
 $('#query').oninput=refresh
}
const shelf=$('#shelf'),detail=$('#detail')
function results(){
 cards($('#results'),guides.filter(g=>$('#search').hidden?saved.includes(g.id):matches(g,'All',$('#search').value)))
}
$('#search').oninput=results
document.addEventListener('click',ev=>{
 const btn=ev.target.closest('button')
 if(!btn)return
 const {open,save,panel}=btn.dataset
 if(panel){
  $('#search').hidden=panel==='Saved'
  $('#search').value=''
  $('#panelTitle').textContent=panel
  results()
  shelf.showModal()
  if(!$('#search').hidden)$('#search').focus()
 }
 if(open){
  const g=guides.find(item=>item.id===open)
  $('#story').innerHTML=`<img src="./_assets/${open}.svg" alt=""><small>${g.topic} · ${g.time} min</small><h2>${g.title}</h2><p>${g.intro}</p><p>${g.step}</p><button class="pill" data-save="${open}">${icon} Bookmark</button>`
  mark()
  detail.showModal()
  detail.scrollTop=0
 }
 if(save){
  saved=saved.includes(save)?saved.filter(id=>id!==save):[...saved,save]
  try{localStorage.setItem('aizyraq-shelf',JSON.stringify(saved))}catch{$('#notice').textContent='Bookmarks are available for this page visit only.'}
  mark()
  if(shelf.open&&$('#search').hidden)results()
 }
 if(btn.matches('.close'))btn.closest('dialog').close()
 if(btn.id==='menu'){
  const state=$('nav').classList.toggle('shown')
  btn.setAttribute('aria-expanded',state)
 }
})
document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>{
 $('nav').classList.remove('shown')
 $('#menu').setAttribute('aria-expanded','false')
})
mark()

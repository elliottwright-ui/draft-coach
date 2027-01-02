const artwork={"BR":["Rakdos Headliner","aad6576b-605c-4007-a2a7-0d7550520d6d","Ekaterina Burmak"],"RW":["Arcbound Shikari","8d54c510-19bf-4da4-a51b-1caadf960654","Campbell White"],"WU":["Chrome Courier","a11d8da1-a183-470a-b4ed-2e35ac5ab9a9","Hector Ortiz"],"UB":["Lazotep Chancellor","82e68f3d-ef94-4651-a256-c72017f64b21","Josu Hernaiz"],"RG":["Goblin Anarchomancer","633a3423-501d-4b22-95a6-743233be521e","Joe Slucher"],"GW":["Arcus Acolyte","d8546eaa-1e64-4e70-b6a5-85892bab8c47","Volkan Baǵa"],"WB":["Graceful Restoration","f03d7c3c-02f2-4c42-bcfa-0b83de30f607","Robbie Trevino"],"UR":["Prophetic Titan","468b92ae-eb84-4548-a5e5-a07c79b77f7f","Slawomir Maniak"],"BG":["Ravenous Squirrel","9f44a15c-1bb4-4fb8-88a0-e4d3f2dee1b4","Dan Murayama Scott"],"GU":["Combine Chrysalis","f7d54ec2-a458-4e13-97b8-be99b7338548","Hector Ortiz"],"W":["Plains","d5aa2449-6b74-4319-858f-caa9282da5c1","Eric Peterson"],"U":["Island","423927e6-2419-4d88-b0c4-425e5cac1a3f","Donato Giancola"],"B":["Swamp","ac8546d1-bfea-4cf7-bfa1-48555ea81bd4","Jerry Tiritilli"],"R":["Mountain","a4be3032-c55b-43b5-9ae0-f4e7470f4f83","Heather Hudson"],"G":["Forest","17393110-c57e-487b-b07e-dc21a164efa7","John Avon"]};

const $=s=>document.querySelector(s),key='mh2.notes.1'
function loadState(){
 let raw
 try{raw=JSON.parse(localStorage.getItem(key))}catch{}
 const valid=(n,max,fallback=0,min=0)=>Number.isInteger(n)&&n>=min&&n<=max?n:fallback
 const result={pair:valid(raw?.pair,decks.length-1),tab:valid(raw?.tab,3),photos:raw?.photos===true,counts:{}}
 for(const [id,,,,,,targets] of decks){
  const saved=raw?.counts?.[id]
  if(!saved)continue
  const m=saved.mana,total=valid(m?.[0],40,17,1)
  result.counts[id]={
   deck:Array.from({length:targets.split('|').length+1},(_,i)=>valid(saved.deck?.[i],40)),
   mana:[total,valid(m?.[1],99),valid(m?.[2],99),valid(m?.[3],total)],
   early:[0,1].map(i=>saved.early?.[i]===true)
  }
 }
 return result
}
let state=loadState(),tab=state.tab
function save(){
 state.tab=tab
 state.photos=photos
 try{localStorage.setItem(key,JSON.stringify(state))}
 catch{$('#warning').textContent='Storage unavailable. Keep this page open to retain counts.'}
}
let photos=state.photos
const difficulty={BR:'Straightforward',RW:'Straightforward',GW:'Straightforward',UB:'Demanding',RG:'Demanding'}
function art(uuid,size){
 return 'https://cards.scryfall.io/'+size+'/front/'+uuid[0]+'/'+uuid[1]+'/'+uuid+'.jpg'
}
function showCard(trigger){
 const name=trigger.dataset.name
 const dialog=$('#zoom'),status=dialog.querySelector('small'),img=new Image()
 const root=document.documentElement,y=scrollY,top=trigger.getBoundingClientRect().top
 // Freeze the list before the browser moves focus to the modal.
 root.style.setProperty('--card-offset',-y+'px')
 root.classList.add('card-open')
 dialog.onclose=()=>{
  root.classList.remove('card-open')
  root.style.removeProperty('--card-offset')
  if(trigger.isConnected){
   trigger.focus({preventScroll:true})
   // Anchor to the same card even if the device unfolded while it was open.
   window.scrollBy(0,trigger.getBoundingClientRect().top-top)
  }else window.scrollTo(0,y)
  dialog.onclose=null
 }
 dialog.querySelector('b').textContent=name
 status.textContent='Loading card…'
 img.alt=name;img.crossOrigin='anonymous'
 img.referrerPolicy='no-referrer'
 img.onload=()=>{if(img.isConnected)status.textContent=''}
 img.onerror=()=>{if(img.isConnected){img.remove();status.textContent='Image unavailable. Check your connection.'}}
 $('#face').replaceChildren(img)
 dialog.showModal()
 dialog.scrollTop=0
 img.src=art(cardInfo[name][0],'normal')
}
function gallery(names){
 return '<div class="gallery'+(photos?' photos':'')+'">'+names.split('|').map(n=>{
 const [uuid,r]=cardInfo[n]
 const spoken={C:'Common',U:'Uncommon',R:'Rare',M:'Mythic rare'}[r]
 const img=photos?'<img crossorigin="anonymous" loading="lazy" referrerpolicy="no-referrer" alt="" src="'+art(uuid,'small')+'" onerror="this.hidden=true">':''
 return '<button class="pick" data-name="'+n+'" onclick="showCard(this)">'+img+'<em class="'+r+'" title="'+spoken+'" aria-label="'+spoken+'"><svg class="set-icon" aria-hidden="true" viewBox="0 0 17 11"><use href="#mh2" width="17" height="11"/></svg>'+r+'</em>'+n+'</button>'
 }).join('')+'</div>'
}
function recommended(cards,id){
 return section('Recommended cards','<button id="toggle" onclick="photos=!photos;save();render()">'+(photos?'Hide':'Show')+' images</button><small>Tap a name for the full card. New images need a connection.</small><h3 class="group">Commons &amp; uncommons</h3>'+gallery(cards)+'<h3 class="group">Rares &amp; mythics</h3><small>Look out for these if they come your way.</small>'+gallery(rares[id])+'<small>Images & symbols © Wizards of the Coast via Scryfall.</small>')
}
function early(i,v){(data().early??=[false,false])[i]=v;save();render($('main .early input'))}
function warn(m,split,need,colors){
 if(!split)return ''
 return split.map((n,i)=>{
 const sources=n+m[3],color=colors[i][0].toLowerCase()
 if(need[i]&&sources<8)return '<p class="short">Only '+sources+' '+color+' sources. Early plays may be unreliable.</p>'
 if(need[i]&&n<8&&m[3])return '<p class="low">Only '+n+' '+color+' basics. Tapped duals cannot help on turn one.</p>'
 if(m[1+i]&&sources<7)return '<p class="low">Just '+sources+' '+color+' sources. Check your early and double-colour costs.</p>'
 return ''
 }).join('')
}
function lands([total,a,b,dual],need=[]){
 const slots=total-dual
 if(!a&&!b)return null
 // Reserve a floor for each colour, then bias remaining sources towards demand.
 const floor=(p,i)=>Math.max(0,(need[i]?8:p?7:0)-dual)
 const lo=floor(a,0),hi=slots-floor(b,1)
 const raw=Math.round((total+dual)*a/(a+b)-dual)
 const first=lo<=hi?Math.max(lo,Math.min(hi,raw)):Math.round(slots*lo/(lo+floor(b,1)))
 return [first,slots-first]
}
function section(title,body){return '<article><h2>'+title+'</h2>'+body+'</article>'}
const deckDefinitions={
 'Creatures':'Count each creature card, including artifact creatures. Leave out tokens.',
 'Early plays':'Cards you can use by turn two with just your lands, such as a cheap creature or removal spell.',
 'Creatures costing 1–2':'Creatures you can cast for one or two mana without help from other cards.',
 'Removal':'Cards that kill, exile or permanently disable an opposing creature.',
 'Discard outlets':'Cards that let you discard from your hand to enable madness.',
 'Madness cards':'Cards with madness that you can cast when you discard them.',
 'Artifact creatures':'Cards with both Artifact and Creature on the type line.',
 'Modular creatures':'Creatures with modular that can pass their +1/+1 counters to an artifact creature when they die.',
 'Artifacts incl. lands':'Count every artifact card, including artifact lands and artifact creatures.',
 'Affinity cards':'Cards with affinity for artifacts. Each artifact you control reduces the cost by one generic mana.',
 'Cycling or outlets':'Cards you can cycle or use to discard a card from your hand.',
 'Discard payoffs':'Cards that reward you for discarding, including when you cycle a card.',
 'Spells costing 1–2':'Spells you can cast for one or two mana, including creatures.',
 'Storm payoffs':'Spells with storm that copy themselves for each spell cast earlier that turn.',
 'Counter sources':'Cards that put +1/+1 counters on your creatures or enter with them.',
 'Proliferate cards':'Cards that say “proliferate” and can add to counters already in play.',
 'Graveyard setup':'Cards that help fill your graveyard by milling yourself or discarding cards.',
 'Revival spells':'Cards that bring a creature from your graveyard back to the battlefield.',
 'Large targets':'Big or expensive creatures worth bringing back with a revival spell.',
 'Types in deck':'Count each card type once. An artifact creature gives you two types. Land counts too.',
 'Delirium payoffs':'Cards that get stronger with four or more card types in your graveyard.',
 'Token makers':'Cards that create tokens. Count the card once, however many tokens it makes.',
 'Sacrifice outlets':'Cards that let you sacrifice your creatures or tokens for a benefit.',
 'Interaction':'Cards that disrupt opponents, such as removal, counterspells or spells that return creatures to hand.',
 'Token payoffs':'Cards that reward you for creating or controlling tokens.'
}
function step(i,label,n,hint=''){
 const definition=tab===1?deckDefinitions[label]:null
 const description=definition?' aria-describedby="count-'+i+'"':''
 const note=definition?'<small class="definition" id="count-'+i+'">'+definition+'</small>':''
 const spoken=label.replace(/<[^>]+>/g,''); return '<div class="row"><div><b>'+label+'</b>'+hint+'</div><div class="step"><button aria-label="Decrease '+spoken+'" onclick="change('+i+',-1)">−</button><input'+description+' aria-label="'+spoken+'" inputmode="numeric" enterkeyhint="done" autocomplete="off" maxlength="2" value="'+n+'" onfocus="startEdit(this)" onclick="this.select()" oninput="typeCount(this,'+i+')" onblur="this.value=counts()['+i+']||0" onkeydown="if(event.key===\'Enter\')this.blur()"><button aria-label="Increase '+spoken+'" onclick="change('+i+',1)">+</button></div>'+note+'</div>'
}
function go(t){
 if(tab===t)return
 tab=t;save();render();window.scrollTo(0,0)
 const main=$('main')
 main.classList.add('enter')
 main.onanimationend=()=>main.classList.remove('enter')
}
function choose(i){state.pair=i;save();render()}
function data(){let id=decks[state.pair][0];return state.counts[id]??={deck:[],mana:[17,0,0,0]}}
function counts(){return tab===1?data().deck:data().mana}
function startEdit(field){
 delete field.initialDuals
 field.select()
}
function typeCount(field,i){
 field.value=field.value.replace(/\D/g,'')
 if(!field.value && tab===2 && i===0)return
 // While typing 17, the first digit must not permanently discard dual lands.
 if(tab===2 && i===0)data().mana[3]=(field.initialDuals??=data().mana[3])
 setCount(i,Number(field.value))
 if(field.value)field.value=counts()[i]
 render(field)
}
function change(i,d){
 setCount(i,(counts()[i]||0)+d)
 const field=$('main').querySelectorAll('.step input')[i]
 field.value=counts()[i]
 render(field)
}
function setCount(i,value){
 let arr=counts()
 let max=tab===1?40:[40,99,99,arr[0]][i]
 arr[i]=Math.min(max,Math.max(tab===2&&i===0?1:0,value))
 if(tab===2)arr[3]=Math.min(arr[0],arr[3])
 save()
}
function reset(){if(confirm('Reset just these counters for '+decks[state.pair][1]+'?')){if(tab===1)data().deck=[];else {data().mana=[17,0,0,0];data().early=[]}save();render()}}
function feedback(n,r){
 const lo=parseInt(r),gap=lo-n
 const status=gap<=0?'Sufficient':gap<=Math.ceil(lo/3)?'Could use more':'Short by '+gap
 return '<small class="'+(gap<=0?'good':gap<=Math.ceil(lo/3)?'low':'short')+'">'+r+' · '+status+'</small>'
}
const tones={W:'#f7dfa8',B:'#9886ae',U:'#55acfc',R:'#ed6244',G:'#51c88a'}
const styleNames=['Aggro','Aggro','Tempo','Control','Combo','Midrange','Reanimator','Tempo','Midrange','Value']
function mana(c){
 return '<img crossorigin="anonymous" referrerpolicy="no-referrer" onerror="this.hidden=true" class="mana" alt="'+c+'" src="https://svgs.scryfall.io/card-symbols/'+c+'.svg">'
}
function picker(id,theme,guild,a,b){
 const options=decks.map(([pair,name,t],i)=>'<option '+(state.pair===i?'selected':'')+'>'+[...pair].map(c=>colours[c][0]).join('/')+' · '+t+'</option>').join('')
 return '<div class="choose"><div class="pips">'+[...id].map(mana).join('')+'</div><div><small>'+a[0]+' / '+b[0]+'</small><b>'+guild+' · '+theme+'</b></div><select aria-label="Colour pair" onchange="choose(this.selectedIndex)">'+options+'</select></div>'
}
function frame(id,guild,theme,plan,trap,a,b){
 const [card,uuid,artist]=artwork[id]
 const emblem=document.querySelector('header svg').outerHTML
 return '<article class="foil"><figure><img crossorigin="anonymous" onerror="this.parentNode.hidden=true" alt="'+card+'" referrerpolicy="no-referrer" src="'+art(uuid,'art_crop')+'"><figcaption>'+card+' · '+artist+'</figcaption></figure><div class="typebar"><b>'+styleNames[state.pair]+'</b><span>'+ (difficulty[id]||'Moderate')+'</span>'+emblem+'</div><div class="rules"><p>'+plan+'</p><div class="advice">'+trap+'</div></div></article>'
}
function landCards(id,split,m){
 return '<div class="terrain">'+split.map((n,i)=>{
 const [name,uuid,artist]=artwork[id[i]]
 return '<div><img crossorigin="anonymous" onerror="this.hidden=true" alt="'+name+' by '+artist+'" src="'+art(uuid,'small')+'" referrerpolicy="no-referrer"><div class="amount">'+mana(id[i])+'<strong>'+n+'</strong></div><b>'+name+'</b><small>'+(n+m[3])+' sources</small></div>'
 }).join('')+'</div>'
}
function render(editing){
 const [id,guild,theme,plan,trap,cards,targets]=decks[state.pair], [a,b]=[...id].map(c=>colours[c])
 const rows=targets.split('|').map(x=>x.split(':')).map(([label,range])=>[label,range.split('-')[0]+'+'])
 // Append so existing saved counts keep their original positions.
 rows.push(['Creatures costing 1–2',({RW:6,BR:5,GW:5,UB:3,WB:3,UR:3}[id]||4)+'+'])
 if(editing&&tab===1){
  const i=Array.from($('main').querySelectorAll('.step input')).indexOf(editing)
  editing.closest('.row').querySelector('small').outerHTML=feedback(counts()[i]||0,rows[i][1])
  return
 }
 if(!editing){
 $('nav').innerHTML=['Guides','Deck check','Lands','Keywords'].map((n,i)=>'<button aria-pressed="'+(tab===i)+'" onclick="go('+i+')">'+n+'</button>').join('')
 document.body.dataset.tab=tab
 document.body.style.setProperty('--one',tones[id[0]])
 document.body.style.setProperty('--two',tones[id[1]])
 $('#pair').innerHTML=picker(id,theme,guild,a,b)
 $('#number').textContent=String(state.pair+1).padStart(3,'0')+' / 010'

 }
 let html=''
 const stack=body=>'<div class="stack">'+body+'</div>'
 if(tab===3)return showKeywords(id,guild)
 const planBox=frame(id,guild,theme,plan,trap,a,b)
 const picks=tab===2||editing?'':recommended(cards,id)
 const resetButton='<button class="link" onclick="reset()">Reset '+(tab===1?'deck':'land')+' counters</button>'
 if(tab===0){
 html=stack(planBox+section('40-card deck · rough targets',rows.map(([name,r])=>'<div class="row">'+name+'<b>'+r+'</b></div>').join(''))+
 '<button class="primary" onclick="go(1)">Check this deck →</button>')+stack(picks)
 }else if(tab===1){
 html=stack(section('40 cards · usually 23 spells and 17 lands',rows.map(([name,r],i)=>{
 const n=data().deck[i]||0
 return step(i,name,n,feedback(n,r))
 }).join(''))+resetButton)+stack(section('How to count','These are rough goals. Count each copy in every role it fills. For example, a two-mana artifact creature can count as a creature, an early play and an artifact.')+picks)
 }else{
 const m=data().mana,need=data().early||[],split=lands(m,need)
 const checks=[a,b].map((c,i)=>'<label class="early"><input type="checkbox" '+(need[i]?'checked':'')+' onchange="early('+i+',this.checked)">I need '+c[0].toLowerCase()+' by turn two</label>').join('')
 html=stack(section('Mana requirements',['Total lands',a[0]+' symbols',b[0]+' symbols','Dual lands'].map((n,i)=>step(i,i===1||i===2?mana(id[i-1])+n:n,m[i])).join('')+'<small>Count coloured symbols on spells. A cost of 1'+id[0]+id[0]+' counts as two '+a[0].toLowerCase()+'. Include dual lands in the total.</small>'+checks)+resetButton)+stack(
 section('Basic lands to add',split?landCards(id,split,m)+'<p>'+split.reduce((s,n)=>s+n,0)+' basics + '+m[3]+(m[3]===1?' dual = ':' duals = ')+m[0]+' lands</p>'+warn(m,split,need,[a,b]):'Enter mana symbols above.')+
 '<aside>Two main colours only. Aim for at least 7 sources per colour, 8 for early plays, when possible. Dual lands count for both. Check double costs separately.</aside>')
 }
 if(!editing){$('main').innerHTML=html;return}
 // Keep the focused field and keyboard in place while updating feedback.
 const next=document.createElement('div')
 next.innerHTML=html
 {
  $('main').lastElementChild.replaceWith(next.lastElementChild)
  const dual=$('main').querySelectorAll('input')[3]
  if(dual!==editing)dual.value=data().mana[3]
 }
}
render()

// Keep the same visible control near the top when the display changes width.
let anchor,offset,lastWidth=innerWidth
function remember(){
 if(innerWidth!==lastWidth)return
 anchor=Array.from(document.querySelectorAll('main .row,main .pick,main h2')).find(el=>el.getBoundingClientRect().bottom>0)
 offset=anchor?.getBoundingClientRect().top
}
addEventListener('scroll',remember,{passive:true})
addEventListener('resize',()=>{
 if(lastWidth===innerWidth)return
 lastWidth=innerWidth
 if(anchor?.isConnected&&scrollY>0&&!document.querySelector('input:focus')){
  scrollBy(0,anchor.getBoundingClientRect().top-offset)
 }
 remember()
})

const offline=$('#offline'),download=$('#download'),progress=$('#progress')
const thumbs=[
 ...Object.values(cardInfo).map(([id])=>art(id,'small')),
 ...Object.entries(artwork).map(([key,[,uuid]])=>art(uuid,key.length===1?'small':'art_crop')),
 ...[...'WUBRG'].map(c=>'https://svgs.scryfall.io/card-symbols/'+c+'.svg')
]
async function saveThumbs(){
 download.disabled=true
 let done=0
 try{
  const cache=await caches.open('draft-coach-images-1')
  for(const url of thumbs){
   if(!await cache.match(url)){
    const response=await fetch(url,{referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000)})
    if(!response.ok||!response.headers.get('content-type')?.startsWith('image/'))throw Error()
    if(!await cache.match(url))await cache.put(url,response)
    await new Promise(resolve=>setTimeout(resolve,200))
   }
   progress.textContent=++done+' of '+thumbs.length+' images saved'
  }
  download.hidden=true
 }catch{
  progress.textContent=done+' saved. Check connection and available storage, then resume.'
  download.textContent='Resume saving images'
 }finally{download.disabled=false}
}
let updateReady=false
async function setup(){
 if(!('serviceWorker' in navigator)||!('caches' in window))throw Error()
 const sw=navigator.serviceWorker
 const wasControlled=!!sw.controller
 const reg=await sw.register('./service-worker.js',{updateViaCache:'none'})
 let updated=false
 sw.addEventListener('controllerchange',()=>{
  if(wasControlled||updated){updateReady=true;offline.textContent='Update ready · pull down to apply'}
  updated=true
 })
 const ready=await Promise.race([sw.ready,new Promise(resolve=>setTimeout(resolve,15000))])
 if(!ready)throw Error()
 if(!wasControlled||!updated)offline.textContent='Guides & calculators ready offline'
 download.onclick=saveThumbs
 const stored=await (await caches.open('draft-coach-images-1')).keys()
 const saved=new Set(stored.map(req=>req.url))
 if(thumbs.every(url=>saved.has(url)))progress.textContent='All images saved'
 else download.hidden=false
 let lastCheck=Date.now()
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden&&Date.now()-lastCheck>300000){
   lastCheck=Date.now()
   reg.update().catch(()=>{})
  }
 })
}
setup().catch(()=>{offline.textContent='Offline setup unavailable · reopen online to retry'})

async function checkForUpdate(){
 const reg=await navigator.serviceWorker?.getRegistration()
 if(!reg)return
 if(!reg.installing&&!reg.waiting)await reg.update()
 const worker=reg.installing||reg.waiting||reg.active
 if(!worker||worker.state==='activated')return
 // Wait for the new offline files before navigating.
 await new Promise((resolve,reject)=>{
  function check(){
   if(worker.state==='activated')resolve()
   else if(worker.state==='redundant')reject()
   else worker.addEventListener('statechange',check,{once:true})
  }
  check()
 })
}
// Top-of-feed refresh. A short or reversed drag settles without an update.
const pull=$('#pull'),hint=$('#pull small'),page=document.body
const threshold=76
let gesture=null,refreshing=false
function drop(px){
 page.style.setProperty('--drop',px+'px')
 page.style.setProperty('--reveal',Math.min(1,px/38))
}
function settle(){
 gesture=null
 page.classList.remove('dragging')
 if(!refreshing){
  drop(0)
  hint.textContent=''
 }
}
function blocked(){
 return scrollY>1||$('#zoom').open||!!document.querySelector('input:focus')||!!window.getSelection()?.toString()
}
document.addEventListener('touchstart',e=>{
 settle()
 if(refreshing||e.touches.length!==1||blocked()||e.target.closest('input,textarea'))return
 const t=e.touches[0]
 if(t.clientX<20||t.clientX>innerWidth-20)return
 gesture={x:t.clientX,y:t.clientY,ready:false}
},{passive:true})
document.addEventListener('touchmove',e=>{
 if(!gesture)return
 if(e.touches.length!==1||blocked()||!e.cancelable)return settle()
 const t=e.touches[0],dy=t.clientY-gesture.y
 if(dy<=0||Math.abs(t.clientX-gesture.x)>dy)return settle()
 e.preventDefault()
 const ratio=dy/threshold
 page.classList.add('dragging')
 drop(108*(1-Math.exp(-dy/108)))
 pull.style.setProperty('--arc',Math.min(310,ratio*310)+'deg')
 pull.style.setProperty('--turn',Math.min(360,ratio*140)+'deg')
 const ready=ratio>=1
 if(ready!==gesture.ready||!hint.textContent){
  pull.className=ready?'ready':''
  hint.textContent=ready?'Release to refresh':'Pull to refresh'
 }
 gesture.ready=ready
},{passive:false})
document.addEventListener('touchcancel',settle,{passive:true})
document.addEventListener('touchend',e=>{
 const ready=gesture?.ready&&e.touches.length===0&&!blocked()
 if(ready)refreshApp()
 else settle()
},{passive:true})
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
async function refreshApp(){
 refreshing=true
 settle()
 drop(52)
 pull.className='ready busy'
 hint.textContent='Refreshing'
 let timer,apply=false
 try{
  if(!download.hidden&&download.disabled)throw 'Finish saving images first'
  if($('#warning').textContent)throw 'Unable to save · refresh paused'
  if(!navigator.onLine)throw 'Offline · using saved version'
  const sw=navigator.serviceWorker,previous=sw?.controller
  await Promise.all([wait(650),Promise.race([
   checkForUpdate(),new Promise((_,reject)=>{timer=setTimeout(reject,12000)})
  ])])
  // Static guides only need a page navigation when the installed release changed.
  apply=updateReady||!previous||previous!==sw?.controller
  if(!apply){
   for(const img of document.querySelectorAll('.pick img[hidden],.mana[hidden],.terrain img[hidden],.foil figure[hidden] img')){
    if(img.closest('figure'))img.closest('figure').hidden=false
    img.hidden=false
    img.src=img.src
   }
  }
 }catch(error){
  pull.className='message'
  hint.textContent=typeof error==='string'?error:'Couldn’t refresh · try again'
  await wait(1500)
 }finally{clearTimeout(timer)}
 drop(0)
 await wait(360)
 refreshing=false
 settle()
 pull.className=''
 if(apply&&!blocked()&&!$('#warning').textContent&&(download.hidden||!download.disabled))location.reload()
}

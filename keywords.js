// Short MH2 reminders. Pair shortcuts use the same entries as search.
const glossary={
'Set mechanics':{
'Affinity':'Each permanent you control of the named kind reduces the spell’s cost by one generic mana. Check whether the card counts artifacts, tokens or something else.',
'Cycling':'Pay the cycling cost and discard this card to draw a card. You can do this whenever you have priority.',
'Delirium':'Look for four or more different card types among the cards in your graveyard. Count each type once.',
'Delve':'Each card you exile from your graveyard while paying for this spell covers one generic mana.',
'Echo':'At the start of your upkeep, if this came under your control since your last upkeep began, sacrifice it unless you pay the echo cost.',
'Evoke':'Cast the creature for its evoke cost. When it enters, you must sacrifice it. Its other enter abilities still trigger.',
'Investigate':'Create a Clue, an artifact token you can sacrifice for a card by paying {2}.',
'Landcycling':'Pay the cost and discard this card. Search your library for a land of the stated kind, reveal it, put it into your hand, then shuffle. Basic landcycling finds a basic land.',
'Living weapon':'When this Equipment enters, create a 0/0 black Phyrexian Germ creature token and attach the Equipment to it.',
'Madness':'When you discard this card, exile it. As the madness trigger resolves, you may cast it for its madness cost, even on an opponent’s turn. Otherwise put it in your graveyard.',
'Modular':'Modular N gives the creature N +1/+1 counters as it enters. When it dies, you may put a +1/+1 counter on target artifact creature for each +1/+1 counter it had when it died.',
'Proliferate':'Choose any number of players or permanents that already have counters. Give each one more counter of every kind it has.',
'Rebound':'If you cast this from your hand, exile it as it resolves. At the start of your next upkeep you may cast it from exile without paying its mana cost.',
'Reinforce':'Pay the cost and discard this card to put the stated number of +1/+1 counters on target creature.',
'Scavenge':'Pay the cost and exile this creature card from your graveyard. Put +1/+1 counters equal to its power on target creature. Use only at sorcery speed.',
'Storm':'When you cast this spell, copy it once for each other spell cast earlier this turn by any player. You may choose new targets for the copies.',
'Suspend':'From your hand, pay the suspend cost and exile the card with the stated time counters. Remove one at each of your upkeeps. When the last comes off, you may cast it without paying its mana cost. A creature cast this way gains haste.',
'Surveil':'Look at the stated number of cards from the top of your library. Put any in your graveyard and the rest back on top in any order.',
'Unearth':'At sorcery speed, pay the cost to return this creature from your graveyard to the battlefield with haste. Exile it at the next end step or if it would leave the battlefield.'
},
'Tokens':{
'Clue':'Artifact. Pay {2} and sacrifice it to draw a card. No tapping required.',
'Food':'Artifact. Pay {2}, tap it and sacrifice it to gain 3 life.',
'Squirrel':'Usually a 1/1 green creature. Check the effect that created it for its exact characteristics.',
'Thopter':'Usually a 1/1 colourless artifact creature with flying.',
'Treasure':'Artifact. Tap and sacrifice it to add one mana of any colour.'
},
'Other abilities':{
'Amass':'Choose an Army you control. If you have none, create a 0/0 black Army token of the specified kind. Add the stated number of +1/+1 counters to that Army and give it the specified creature type. In MH2, amass means amass Zombies.',
'Deathtouch':'Any positive amount of damage this source deals to a creature is enough to destroy it unless something prevents destruction.',
'Double strike':'Deals combat damage in both the first-strike and regular damage steps if still in combat.',
'Enrage':'An ability that triggers whenever this creature is dealt damage, even if the damage kills it.',
'Entwine':'Pay the extra cost as you cast the spell to choose all its modes.',
'Equip':'Pay the equip cost at sorcery speed to attach this Equipment to target creature you control.',
'Eternalize':'At sorcery speed, pay the cost and exile this card from your graveyard. Create a token copy that is 4/4, black, has no mana cost and is also a Zombie.',
'Fight':'Each creature deals damage equal to its power to the other. This is noncombat damage.',
'First strike':'Deals combat damage before creatures without first strike or double strike.',
'Flash':'You can cast this spell whenever you could cast an instant.',
'Flying':'Only creatures with flying or reach can block this creature.',
'Forestwalk':'This creature can’t be blocked if the defending player controls a Forest.',
'Haste':'This creature can attack and use its tap abilities the turn it comes under your control.',
'Hellbent':'An ability that rewards you for having no cards in hand.',
'Hexproof':'Opponents can’t target this with spells or abilities they control.',
'Indestructible':'Lethal damage and effects that say “destroy” won’t destroy this. Exile, sacrifice and zero toughness still work.',
'Landfall':'An ability that triggers whenever a land enters under your control.',
'Lifelink':'Damage dealt by this source also causes its controller to gain that much life.',
'Menace':'This creature can only be blocked by two or more creatures.',
'Mill':'Put the stated number of cards from the top of your library into your graveyard.',
'Morbid':'An ability that checks whether a creature died this turn, including a token or an opponent’s creature.',
'Outlast':'At sorcery speed, pay the cost and tap this creature to put a +1/+1 counter on it.',
'Reach':'This creature can block creatures with flying.',
'Renown':'When this creature deals combat damage to a player, if it isn’t renowned, put the stated number of +1/+1 counters on it and it becomes renowned.',
'Scry':'Look at the stated number of cards from the top of your library. Put any on the bottom and the rest on top, in any order.',
'Support':'Put one +1/+1 counter on each of up to the stated number of target creatures. A permanent with support can’t choose itself.',
'Trample':'After assigning lethal damage to all blockers, you can assign excess combat damage to the player, planeswalker or battle being attacked.',
'Vigilance':'Attacking doesn’t cause this creature to tap.'
},
'Common mistakes':{
'Affinity and coloured costs':'Affinity only reduces generic costs. An artifact land counts towards affinity for artifacts, even when tapped.',
'Counting types for delirium':'An artifact creature counts as two types. Two artifact creatures still give you just those same two types. Legendary is a supertype and Zombie is a subtype.',
'Cycling vs milling':'Cycling discards a card from your hand and triggers discard abilities. Milling moves cards from your library and won’t trigger them.',
'Proliferating from zero':'A creature needs a +1/+1 counter already for proliferate to give it another one.',
'Storm copies':'Spells cast by opponents count towards storm. The copies storm creates aren’t cast, so they don’t increase the count.',
'Tokens dying':'A creature token that goes from the battlefield to the graveyard triggers relevant dies abilities before it ceases to exist.'
}}
const pairTerms={
 BR:['Madness','Echo','Rebound'], RW:['Modular','First strike','Living weapon'],
 WU:['Affinity','Living weapon','Thopter'], UB:['Cycling','Landcycling','Madness'],
 RG:['Storm','Suspend'], GW:['Proliferate','Reinforce','Outlast'],
 WB:['Evoke','Landcycling','Unearth'], UR:['Delirium','Surveil','Rebound'],
 BG:['Squirrel','Morbid','Investigate'], GU:['Investigate','Affinity','Clue','Food','Treasure']
}

function showKeywords(id,guild){
 const main=$('main')
 const all=Object.assign({},...Object.values(glossary))
 const entries=names=>names.map(name=>{
  const body=all[name].replaceAll('{2}','<span class="generic">2</span>')
  return '<details class="term"><summary>'+name+'</summary><p>'+body+'</p></details>'
 }).join('')
 const groups=Object.entries(glossary).map(([title,items],i)=>
  '<details class="group" '+(i===0?'open':'')+'><summary>'+title+'</summary>'+entries(Object.keys(items))+'</details>')
 main.innerHTML='<div class="kwSearch"><input type="search" aria-label="Search keywords and definitions" placeholder="Search keywords and definitions" autocomplete="off" autocapitalize="off"><small role="status"></small></div>'+
 '<article class="featured"><h2>Key terms for '+guild+'</h2><div>'+entries(pairTerms[id])+'</div></article>'+
 '<div class="stack">'+groups[0]+'</div><div class="stack">'+groups.slice(1).join('')+'</div>'
 const input=main.querySelector('input')
 input.oninput=()=>{
  const q=input.value.trim().toLowerCase()
  main.querySelector('.featured').hidden=!!q
  let total=0
  for(const group of main.querySelectorAll('.group')){
   if(q && !group.hasAttribute('data-before'))group.dataset.before=String(group.open)
   let found=0
   for(const item of group.querySelectorAll('.term')){
    item.hidden=!!q && ![group.firstChild.textContent,item.firstChild.textContent,item.lastChild.textContent].join(' ').toLowerCase().includes(q)
    if(!item.hidden)found++
   }
   group.hidden=!found
   if(q)group.open=!!found
   else if(group.hasAttribute('data-before')){
    group.open=group.dataset.before==='true'
    delete group.dataset.before
   }
   total+=found
  }
  main.querySelector('[role=status]').textContent=!q?'':total?total+(total===1?' result':' results'):'No matches. Try a term like “cycling”.'
 }
}

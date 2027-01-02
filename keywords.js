const pairTerms={
 "BR": [
  "Madness",
  "Discard",
  "Echo",
  "Rebound"
 ],
 "RW": [
  "Modular",
  "Artifact creature",
  "First strike",
  "Living weapon"
 ],
 "WU": [
  "Affinity",
  "Artifact land",
  "Landcycling",
  "Thopter",
  "Living weapon"
 ],
 "UB": [
  "Cycling",
  "Landcycling",
  "Discard",
  "Amass",
  "Madness"
 ],
 "RG": [
  "Storm",
  "Suspend",
  "Rebound"
 ],
 "GW": [
  "Proliferate",
  "Reinforce",
  "Outlast",
  "Scavenge",
  "Support"
 ],
 "WB": [
  "Reanimate",
  "Evoke",
  "Landcycling",
  "Unearth"
 ],
 "UR": [
  "Delirium",
  "Surveil",
  "Mill",
  "Rebound",
  "Delve"
 ],
 "BG": [
  "Sacrifice",
  "Squirrel",
  "Morbid",
  "Investigate"
 ],
 "GU": [
  "Investigate",
  "Affinity",
  "Clue",
  "Food",
  "Treasure"
 ]
}
const glossary={
 "Affinity": "Each permanent you control of the named kind reduces the spell’s cost by one generic mana. Check whether the card counts artifacts, tokens or something else.",
 "Amass": "Choose an Army you control. If you have none, create a 0/0 black Army token of the specified kind. Add the stated number of +1/+1 counters to that Army and give it the specified creature type. In MH2, amass means amass Zombies.",
 "Artifact creature": "Both an artifact and a creature. It can receive counters from modular even if it doesn’t have modular itself.",
 "Artifact land": "Both a land and an artifact. It counts for affinity even when tapped. Playing one doesn’t count as casting a spell.",
 "Clue": "Artifact. Pay {2} and sacrifice it to draw a card. No tapping required.",
 "Cycling": "Pay the cycling cost and discard this card to draw a card. You can do this whenever you have priority. This triggers discard abilities.",
 "Delirium": "You need at least four card types among cards in your graveyard. An artifact creature counts as two types. Count each type only once.",
 "Delve": "Each card you exile from your graveyard while paying for this spell covers one generic mana.",
 "Discard": "Move a card from your hand to your graveyard. Cycling counts as discarding. Milling does not.",
 "Echo": "At the start of your upkeep, if this came under your control since your last upkeep began, sacrifice it unless you pay the echo cost.",
 "Evoke": "Cast the creature for its evoke cost. When it enters, you must sacrifice it. Its other enter abilities still trigger.",
 "First strike": "Deals combat damage before creatures without first strike or double strike.",
 "Food": "Artifact. Pay {2}, tap it and sacrifice it to gain 3 life.",
 "Investigate": "Create a Clue, an artifact token you can sacrifice for a card by paying {2}.",
 "Landcycling": "Pay the cost and discard this card. Search your library for a land of the stated kind, reveal it, put it into your hand, then shuffle. Basic landcycling finds a basic land.",
 "Living weapon": "When this Equipment enters, create a 0/0 black Phyrexian Germ creature token and attach the Equipment to it.",
 "Madness": "When you discard this card, exile it. As the madness trigger resolves, you may cast it for its madness cost, even on an opponent’s turn. Otherwise put it in your graveyard.",
 "Mill": "Put the stated number of cards from the top of your library into your graveyard.",
 "Modular": "Modular N gives the creature N +1/+1 counters as it enters. When it dies, you may put a +1/+1 counter on target artifact creature for each +1/+1 counter it had when it died.",
 "Morbid": "An ability that checks whether a creature died this turn, including a token or an opponent’s creature.",
 "Outlast": "At sorcery speed, pay the cost and tap this creature to put a +1/+1 counter on it.",
 "Proliferate": "Choose any number of players or permanents that already have counters. Give each one more counter of every kind it has.",
 "Reanimate": "Bring a creature card from a graveyard straight onto the battlefield. Its enter abilities trigger again.",
 "Rebound": "If you cast this from your hand, exile it as it resolves. At the start of your next upkeep you may cast it from exile without paying its mana cost.",
 "Reinforce": "Pay the cost and discard this card to put the stated number of +1/+1 counters on target creature.",
 "Sacrifice": "Choose a permanent you control of the required kind and put it into its owner’s graveyard. Creature tokens can die this way and trigger dies abilities.",
 "Scavenge": "Pay the cost and exile this creature card from your graveyard. Put +1/+1 counters equal to its power on target creature. Use only at sorcery speed.",
 "Squirrel": "Usually a 1/1 green creature. Check the effect that created it for its exact characteristics.",
 "Storm": "When you cast this spell, copy it once for each other spell cast earlier this turn by any player. You may choose new targets for the copies. These copies aren’t cast, so they don’t increase your storm count.",
 "Support": "Put one +1/+1 counter on each of up to the stated number of target creatures. A permanent with support can’t choose itself.",
 "Surveil": "Look at the stated number of cards from the top of your library. Put any in your graveyard and the rest back on top in any order.",
 "Suspend": "From your hand, pay the suspend cost and exile the card with the stated time counters. Remove one at each of your upkeeps. When the last comes off, you may cast it without paying its mana cost. A creature cast this way gains haste.",
 "Thopter": "Usually a 1/1 colourless artifact creature with flying.",
 "Treasure": "Artifact. Tap and sacrifice it to add one mana of any colour.",
 "Unearth": "At sorcery speed, pay the cost to return this creature from your graveyard to the battlefield with haste. Exile it at the next end step or if it would leave the battlefield."
}

function showKeywords(id,guild){
 const terms=pairTerms[id].map(name=>{
  const body=glossary[name].replaceAll('{2}','<span class="generic">2</span>')
  return '<details class="term"><summary>'+name+'</summary><p>'+body+'</p></details>'
 }).join('')
 $('main').innerHTML='<article class="featured"><h2>Key terms for '+guild+'</h2><div>'+terms+'</div></article>'
}

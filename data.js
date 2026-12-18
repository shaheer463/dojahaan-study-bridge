/* DoJahaan Study Bridge — CONTENT ONLY.
   Claude reads homework photos and adds content here. The app (index.html) never needs rebuilding.
   RULES: only what is on the pages, in the teacher's format. Every question has ONE clear right answer —
   a "Name one…/Write one…" question becomes choices with one right option (no open answers a child can't check).
   SHARED APP: no child's marks or scores are stored here. Every child starts fresh; progress lives only on their device.
   match(...) also shows as a "Draw lines" page, exactly as on paper.
   Teacher marks on a page (red circles, red written answers) are the answer key.
   To add a subject later (Maths): subject(...), then unit(...), then mc/fill/match/oral. */
(function(){
const SB = window.SB = {
  kids:[{id:'A',name:'Child A',grade:'Grade 1'},{id:'B',name:'Child B',grade:'Grade 1'}],
  quranUrl:'https://shaheer463.github.io/dojahaan-hifz-bridge/',
  updated:'Dec 18, 2026',
  subjects:[], words:[], plan:[]
};
let S=null, U=null;
function subject(id,name,kid,color,blurb){S={id,name,kid,color,blurb,units:[]};SB.subjects.push(S)}
function unit(id,title,sub){U={id:S.id+'.'+id,title,sub,items:[]};S.units.push(U)}
/* read-only study notes for the current unit: [{h:'title', src:'page', p:'intro', list:[...], ol:true}] */
function notes(pages){U.notes=(U.notes||[]).concat(pages)}
/* item ids are the progress keys, so they must be unique across the whole app.
   An id used earlier keeps its plain name (keeps saved progress); a later clash gets its unit id in front. */
const USED=new Set();
const add=o=>{if(USED.has(o.id))o.id=U.id+'.'+o.id;USED.add(o.id);U.items.push(o)};
/* go back to a unit made earlier, to add more practice to it */
function inUnit(id){U=S.units.find(u=>u.id===S.id+'.'+id)}
/* bonus: harder "think" questions built only from facts on the pages. Kept apart from the normal quiz; why = the reason shown after answering. */
function bonus(id,src,q,o,a,why){(U.bonus=U.bonus||[]).push({id:'B.'+U.id+'.'+id,src,q,o,a,why,m:0,v:'',t:Array.isArray(a)?'multi':'mc'})}
function mc(id,src,q,o,a,m=0,v=''){add({id,src,q,o,a,m,v,t:Array.isArray(a)?'multi':'mc'})}
function oral(id,src,q,ans,m=0,v=''){add({id,src,q,ans,m,v,t:'oral'})}
function match(id,src,words,clues,ans,m=[]){if(USED.has(id+'_0'))id=U.id+'.'+id;(U.match=U.match||[]).push({id,src,words,clues,ans});words.forEach((w,i)=>add({id:id+'_'+i,src,q:'Which one goes with “'+w+'”?',o:clues,a:ans[i],m:m[i]||0,v:'',t:'mc'}))}
function fill(id,src,bank,rows,m=[]){rows.forEach(([s,w],i)=>add({id:id+'_'+i,src,q:s,o:bank,a:bank.indexOf(w),m:m[i]||0,v:'',t:'mc',bank:true}))}
/* order: tap the words in the order they make a sentence. w = the words exactly as printed (scrambled), ans = the sentence; alts = other right orders. */
function order(id,src,q,w,ans,m=0,alts){add({id,src,q,w,ans,alts,m,v:'',t:'order'})}
/* num: type a number on the number pad (blanks on maths pages with no choices). */
function num(id,src,q,ans,m=0,v=''){add({id,src,q,ans,m,v,t:'num'})}
/* list: "write the 4 …" questions answered from memory. Works like a talk card; in Say it first the grown-up ticks each part.
   need = how many parts make it right (e.g. "any 4" of 8). */
function list(id,src,q,parts,need){add({id,src,q,ans:parts.join(' · '),list:parts,need:need||parts.length,m:0,v:'',t:'oral'})}
const TF=['True','False'];

/* ===================== SOCIAL STUDIES ===================== */
subject('ss','Social Studies','A','ss','Families, maps, land and water, good citizens.');

/* ---- Where I Live + Maps & Pictures (original practice). {community} {city} {state} {country} {continent} are filled from
   Settings → Where we live (parent types them; community is left blank until the parent fills it).
   [[where]] draws the nested "where I live" diagram; [[map_town]] / [[map_na]] draw clean practice maps; [[flag]] [[ocean]] … draw pictures. ---- */
unit('wil','Where I Live','Community → city → state → country → continent');
notes([{h:'Where I live',src:'Where I live',p:'[[where]] Each place fits inside a bigger place. My community is inside my city. My city is inside my state. My state is inside my country. My country is on a continent.'},
 {h:'Smallest to biggest',src:'Where I live',ol:1,list:['community: the neighborhood where I live and play ({community})','city: a big town with many communities ({city})','state: a part of a country with many cities ({state})','country: a land with its own leaders and flag ({country})','continent: a very large area of land with many countries ({continent})']}]);
const WL='Where I live';
mc('w1',WL,'[[where]] {city} is a ___.',['community','city','state','country'],1);
mc('w2',WL,'[[where]] {state} is a ___.',['city','state','country','continent'],1);
mc('w3',WL,'[[where]] {country} is a ___.',['state','continent','country','city'],2);
mc('w4',WL,'[[where]] {continent} is a ___.',['country','state','city','continent'],3);
mc('w5',WL,'{city} is in which state?',['Ohio','{state}','Texas','Florida'],1);
mc('w6',WL,'{state} is in which country?',['Canada','Mexico','{country}'],2);
mc('w7',WL,'{country} is on which continent?',['{continent}','Europe','Africa','Asia'],0);
mc('w8',WL,'Which is the SMALLEST place?',['country','community','state','city'],1);
mc('w9',WL,'Which is the BIGGEST place?',['state','city','continent','country'],2);
mc('w10',WL,'Which place is INSIDE a state?',['a country','a continent','a city'],2);
mc('w11',WL,'A state is inside a ___.',['city','country','community'],1);
mc('w12',WL,'My community is inside my ___.',['city','street','house'],0);
mc('w13',WL,'How many states are in the United States?',['7','13','50','100'],2);
order('w14',WL,'Put the places in order, smallest to biggest.',['country','community','continent','city','state'],'community city state country continent');
order('w15',WL,'Put the places in order, biggest to smallest.',['city','continent','community','state','country'],'continent country state city community');
match('wm1',WL+' · draw lines',['city','state','country','continent'],['{continent}','{state}','{city}','{country}'],[2,1,3,0]);
match('wm2',WL+' · draw lines',['community','city','state','country','continent'],['a part of a country','a very large area of land','the neighborhood where I live','a land with its own leaders and flag','a big town with many communities'],[2,4,0,3,1]);

unit('mpic','Maps and Pictures','Read a map · map key · north, south, east, west · land and water pictures · the flag');
notes([{h:'Land and water',src:'Maps and pictures',list:['[[ocean]] ocean: very big salt water','[[lake]] lake: water with land all around','[[river]] river: water that flows across land','[[island]] island: land with water all around','[[mountain]] mountain: very high land','[[hill]] hill: land that is higher than the land around it, but not as high as a mountain','[[plain]] plain: a wide area of flat land']},
 {h:'Places',src:'Maps and pictures',list:['[[city]] city: many tall buildings and many people','[[town]] town: smaller than a city, fewer houses','[[farm]] farm: a place to grow crops and raise animals','[[globe]] globe: a round model of Earth','[[flag]] the U.S. flag: 50 stars for the 50 states, 13 stripes']},
 {h:'Reading a map',src:'Maps and pictures',list:['[[compass]] North is up, south is down, east is right, west is left.','The map key tells what each symbol (small picture) means.','[[map_town]]']}]);
const MP='Maps and pictures', MT='Maps and pictures · town map', MN='Maps and pictures · North America map';
mc('p1',MP,'[[ocean:l]] What is this?',['a lake','an ocean','a hill','a farm'],1);
mc('p2',MP,'[[mountain:l]] What is this?',['a mountain','a plain','a river','an island'],0);
mc('p3',MP,'[[river:l]] What is this?',['a lake','an ocean','a river','a road'],2);
mc('p4',MP,'[[lake:l]] What is this? (It has land all around it.)',['an island','a lake','a mountain','a plain'],1);
mc('p5',MP,'[[island:l]] What is this? (It has water all around it.)',['an island','a lake','a city','a hill'],0);
mc('p6',MP,'[[city:l]] What is this?',['a farm','a city','an ocean','a lake'],1);
mc('p7',MP,'[[farm:l]] What is this?',['a school','a store','a farm','a city'],2);
mc('p8',MP,'[[globe:l]] What is this?',['a ball','a globe','a map key','a flag'],1);
mc('p9',MP,'[[hill:l]] What is this?',['a hill','an ocean','a river','a city'],0);
mc('p10',MP,'[[plain:l]] What is this?',['a mountain','a lake','a plain','an island'],2);
mc('p11',MP,'Tap the OCEAN.',['[[mountain]]','[[ocean]]','[[farm]]','[[city]]'],1);
mc('p12',MP,'Tap the RIVER.',['[[lake]]','[[hill]]','[[river]]','[[globe]]'],2);
mc('p13',MP,'Tap the CITY.',['[[city]]','[[farm]]','[[island]]','[[plain]]'],0);
mc('p14',MP,'Which one is water that flows across land?',['[[lake]] lake','[[river]] river','[[island]] island','[[hill]] hill'],1);
mc('p15',MP,'Which one is water with land all around it?',['[[ocean]] ocean','[[river]] river','[[lake]] lake','[[mountain]] mountain'],2);
mc('p16',MP,'Which one is very high land?',['[[plain]] plain','[[mountain]] mountain','[[lake]] lake','[[farm]] farm'],1);
mc('p17',MP,'[[flag:l]] This is the flag of the ___.',['United States','Canada','Mexico'],0);
mc('p18',MP,'[[flag:l]] How many stars are on the U.S. flag?',['7','13','50','100'],2);
mc('p19',MP,'[[flag:l]] The 50 stars stand for the 50 ___.',['cities','states','oceans'],1);
mc('p20',MP,'[[flag:l]] How many stripes are on the U.S. flag?',['7','13','50'],1);
mc('p29',MT,'[[compass:l]] On a map, which way is NORTH?',['up','down','left','right'],0);
mc('p21',MT,'[[map_town]] What is next to the river?',['the store','the park','the mountains'],1);
mc('p22',MT,'[[map_town]] What is SOUTH of the school (below it)?',['the houses','the park','the store'],0);
mc('p23',MT,'[[map_town]] The store is ___ of the school.',['north','south','east','west'],2);
mc('p24',MT,'[[map_town]] What is between the school and the houses?',['the river','the road','the park'],1);
mc('p25',MT,'[[map_town]] On the map key, what does [[tree]] stand for?',['a park','a store','a school'],0);
mc('p26',MT,'[[map_town]] How many houses are on the map?',['2','3','4','5'],2);
mc('p27',MT,'[[map_town]] The mountains are ___ of the houses.',['north','west','east'],2);
mc('p28',MT,'[[map_town]] What is WEST of the park?',['the river','the store','the road'],0);
mc('p30',MT,'[[map_town]] What tells us what the small pictures on a map mean?',['the map key','the road','the title'],0);
mc('p31',MN,'[[map_na]] Which country is ABOVE (north of) the United States?',['Mexico','Canada'],1);
mc('p32',MN,'[[map_na]] Which country is BELOW (south of) the United States?',['Mexico','Canada'],0);
mc('p33',MN,'[[map_na]] Which ocean is on the RIGHT (east) of the United States?',['Pacific Ocean','Atlantic Ocean'],1);
mc('p34',MN,'[[map_na]] Which ocean is on the LEFT (west) of the United States?',['Pacific Ocean','Atlantic Ocean'],0);
mc('p35',MN,'[[map_na]] The star ★ shows Michigan. Michigan is in which country?',['Canada','United States','Mexico'],1);
mc('p36',MN,'[[map_na]] Canada, the United States and Mexico are on which continent?',['Europe','Africa','North America'],2);
match('pm1',MP+' · draw lines',['ocean','river','mountain','island','city'],['[[city]]','[[island]]','[[ocean]]','[[mountain]]','[[river]]'],[2,4,3,1,0]);
match('pm2',MP+' · draw lines',['[[lake]]','[[farm]]','[[globe]]','[[flag]]'],['the U.S. flag','a round model of Earth','water with land all around','a place to grow crops and raise animals'],[2,3,1,0]);

unit('u1','Unit 1','Families · Getting around · Then and now');
notes([{h:'Unit 1 words: All About Families',src:'SS Vocabulary Practice 1 of 4',list:[
 'family = people who care for one another.','celebrate = to do something special for a happy event.','holiday = a special day.',
 'transportation = ways to move from place to place. A bus is a kind of transportation.','address = the number and street name of a place.',
 'rules = directions for what to do.','chart = I use a chart to find information in rows.','problem = something we need to work out.','solve = I solve a problem when I find an answer.']}]);
match('v1','SS Vocab Unit 1',['family','celebrate','holiday','transportation','address','rules'],['A special day.','Ways to move from place to place.','People who care for one another.','Directions for what to do.','The number and street name of a place.','To do something special for a happy event.'],[2,5,0,1,4,3]);
fill('v2','SS Vocab Unit 1',['chart','solve','problem','family','holiday','transportation'],[['I use a ___ to find information in rows.','chart'],['We take a bus. A bus is a kind of ___.','transportation'],['A ___ is something we need to work out.','problem'],['I ___ a problem when I find an answer.','solve'],['My ___ helps me learn and grow.','family'],['A ___ is a special day.','holiday']]);
const U1='Unit 1 classwork';
mc('a1',U1+' p1','How do family members show care?',['Help each other','Hide each other’s things'],0);
mc('a2',U1+' p1','Which event might a family celebrate?',['A broken pencil','A birthday'],1);
mc('a3',U1+' p1','Which one is a kind of home?',['An apartment','A train'],0);
match('a4',U1+' p1',['Holiday','Family reunion','Family rule'],['A direction to follow at home','A special day','A time for relatives to get together'],[1,2,0]);
mc('a5',U1+' p1','Name one special time a family might celebrate.',['A birthday','A red light','A map key'],0);
mc('a6',U1+' p3','Which vehicle travels on tracks?',['A boat','A train'],1);
mc('a7',U1+' p3','Which tool helped people wash clothes long ago?',['A washboard','A telephone'],0);
mc('a8',U1+' p3','Which invention did Thomas Edison help develop?',['A light bulb','An airplane'],0);
['bus','boat','airplane'].forEach((w,i)=>mc('a9'+i,U1+' p3',`Where does a ${w} travel?`,['Land','Water','Air'],i));
mc('a10',U1+' p3','In 24 Oak Street, which part is the building number?',['24','Oak Street'],0);

unit('u2a','Unit 2 · Part 1','Community · state · country · continent');
notes([{h:'Unit 2 words: Where We Live',src:'SS Vocabulary Practice 2 of 4',list:[
 'community = a place where people live, work, and play.','city = a big community.','neighbor = a person who lives near you.',
 'farm = a place where people grow crops or raise animals.','state = a part of a country. Michigan is a state.','country = a land and the people who live there.',
 'globe = a round model of Earth.','map = shows where places are.','continent = North America is a continent.','ocean = a large body of water.',
 'weather = tells us how things are outside.','season = winter is a season.']},
 {h:'Places inside places',src:'Unit 2 lessons',p:'Each one fits inside the next one.',ol:true,list:['My home','My community (town or city)','My state: Michigan','My country: the United States (50 states)','My continent: North America (7 continents)','Earth']}]);
match('v3','SS Vocab Unit 2',['community','city','neighbor','farm','state','country'],['A person who lives near you.','A part of a country.','A place where people live, work, and play.','A place where people grow crops or raise animals.','A land and the people who live there.','A big community.'],[2,5,0,3,1,4]);
fill('v4','SS Vocab Unit 2',['map','ocean','continent','weather','globe','season'],[['A ___ is a round model of Earth.','globe'],['A ___ shows where places are.','map'],['North America is a ___.','continent'],['An ___ is a large body of water.','ocean'],['The ___ tells us how things are outside.','weather'],['Winter is a ___.','season']]);
const U2='Unit 2 classwork';
mc('b1',U2+' p5','Which continent includes the United States?',['Africa','North America'],1);
mc('b2',U2+' p5','Which is a wide area of flat land?',['A plain','A mountain'],0);
mc('b3',U2+' p5','Is an ocean land or water?',['Water','Land'],0);
mc('b4',U2+' p5','Earth has ___ continents.',['7','50'],0);
const L3='Unit 2 · neighbor countries';
mc('b5',L3,'Which country is above the United States?',['Canada','Mexico'],0);
mc('b6',L3,'Which country is below the United States?',['Canada','Mexico'],1);
match('b7','Unit 2 · where I live',['State','Country','Continent','Planet'],['Earth','North America','Michigan','United States'],[2,3,1,0]);
mc('b8','Unit 2 · where I live','Name or write your community.',['Michigan','My town','North America'],1);

unit('u2b','Unit 2 · Part 2','Land · water · map key · seasons · resources');
notes([{h:'Unit 2 words: Land, Water, and Resources',src:'SS Vocabulary Practice 3 of 4',list:[
 'lake = water with land all around it.','river = water that flows across land.','plain = a wide area of flat land.','hill = land that rises above the land around it.',
 'mountain = very high land.','map key = a guide to the symbols on a map.','symbols = the small pictures on a map.','resources = air and water are natural resources.',
 'water = we drink water when we feel thirsty.','plants = apples and corn come from plants.','oil = people use oil to make gasoline.','reuse = when I use my bag again, I reuse it.']}]);
match('v5','SS Vocab Unit 2 (Land, Water)',['lake','river','plain','hill','mountain','map key'],['A wide area of flat land.','Water that flows across land.','Very high land.','Water with land all around it.','A guide to the symbols on a map.','Land that rises above the land around it.'],[3,1,0,5,2,4]);
fill('v6','SS Vocab Unit 2 (Land, Water)',['symbols','resources','water','oil','plants','reuse'],[['The small pictures on a map are ___.','symbols'],['Air and water are natural ___.','resources'],['We drink ___ when we feel thirsty.','water'],['Apples and corn come from ___.','plants'],['People use ___ to make gasoline.','oil'],['When I use my bag again, I ___ it.','reuse']]);
mc('b9','Unit 2 · kinds of land','Which kind of land is flat?',['Plain','Mountain'],0);
mc('b10','Unit 2 · kinds of land','Which is usually higher?',['Hill','Mountain'],1);
mc('b11','Unit 2 · kinds of land','Write the name of one kind of land.',['Lake','Mountain','River'],1);
mc('b12','Unit 2 · map key','What does the barn symbol mean?',['Farm','Tree'],0);
mc('b13','Unit 2 · seasons','Which season is often the coldest?',['Summer','Winter'],1);
mc('b14','Unit 2 · weather','What helps you stay dry in the rain?',['Umbrella','Sandals'],0);
mc('b15','Unit 2 · weather','What helps you plan what to wear?',['Weather','Map key'],0);
mc('b16','Unit 2 · resources','Where do coal and oil come from?',['Under the ground','The sky'],0);
mc('b17','Unit 2 · resources','What is used to make gasoline?',['Leaves','Oil'],1);
mc('b18','Unit 2 · resources','Name one resource found under the ground.',['Coal','Air','Trees'],0);
mc('b19','Unit 2 · caring for Earth','Which action saves water?',['Turn off the tap','Leave the tap on'],0);
mc('b20','Unit 2 · caring for Earth','Which action helps keep land clean?',['Drop litter','Pick up litter'],1);

unit('u2t','Unit 2 · Review & Test','Unit Review · Review Practice 2 · Unit Test');
const UR='Unit 2 Review';
mc('c1',UR+' p1','Who is a neighbor?',['A person who lives nearby','A kind of map'],0);
mc('c2',UR+' p1','Which shows what a place looks like from above?',['A map','A lunch box'],0);
mc('c3',UR+' p1','Name a place in your community.',['Michigan','A park','A continent'],1);
mc('c4',UR+' p2','How many states are in the United States?',['7','50'],1);
mc('c5',UR+' p2','Which one is our country?',['United States','Michigan'],0);
oral('c6',UR+' p2','Copy the name of our state.','Michigan');
mc('c7',UR+' p3','Which continent is our country in?',['North America','Africa'],0);
mc('c8',UR+' p3','How many continents are on Earth?',['7','50'],0);
mc('c9',UR+' p3','Tap the TWO countries next to the United States.',['Canada','Mexico','Australia'],[0,1]);
mc('c10',UR+' p3','Is an ocean land or water?',['Land','Water'],1);
mc('c11',UR+' p5','Which helps you stay dry on a rainy day?',['Umbrella','Sunglasses'],0);
mc('c12',UR+' p6','Tap ALL the things people get from nature.',['air','plastic toy','water','plants'],[0,2,3]);
mc('c13',UR+' p6','Where do we get coal and oil?',['Under the ground','In the sky'],0);
mc('c14',UR+' p6','What helps save water?',['Leave the tap on','Turn off the tap'],1);
mc('c15',UR+' p6','Name one way to keep land or water clean.',['Put the garbage in the bin.','Leave the tap on.','Throw trash in the lake.'],0);
const RP='Review Practice 2';
mc('d1',RP+' p1','Jay lives next door to Ana. What is Jay to Ana?',['A neighbor','A state'],0);
fill('d2',RP+' p1',['state','country','50'],[['Michigan is a ___.','state'],['The United States is a ___.','country'],['The United States has ___ states.','50']]);
match('d3',RP+' p2',['Country','Continent','Planet'],['Earth','United States','North America'],[1,2,0]);
mc('d4',RP+' p2','Which two countries are next to the United States?',['Canada and Mexico','France and Spain'],0);
mc('d5',RP+' p2','Earth has ___ continents.',['7','50'],0);
mc('d6',RP+' p3','What does the green tree shape mean?',['A school','A tree'],1);
mc('d7',RP+' p3','Which item helps on a rainy day?',['An umbrella','Sunglasses'],0);
match('d8',RP+' p4',['Spring','Summer','Fall','Winter'],['Snow and sledding','Leaves change color','Flowers start to grow','Swimming on a hot day'],[2,3,1,0]);
mc('d9',RP+' p4','Tap THREE natural resources.',['water','plastic toy','air','plants'],[0,2,3]);
mc('d10',RP+' p4','Which resource is used to make gasoline?',['Oil','Leaves'],0);
mc('d11',RP+' p4','Write one way to take care of nature.',['Pick up litter.','Leave the tap on.','Throw trash on the ground.'],0);
const UT='Unit 2 Test';
mc('e1',UT+' p1','Which is a big community?',['City','Ocean'],0);
mc('e2',UT+' p1','Who is a neighbor?',['Someone who lives near you','A river'],0);
mc('e3',UT+' p1','Michigan is a ___',['Country','State'],1);
mc('e4',UT+' p1','How many states are in the United States?',['50','7'],0);
mc('e5',UT+' p2','What country is above the United States?',['Canada','Mexico'],0);
mc('e6',UT+' p2','What country is below the United States?',['Canada','Mexico'],1);
mc('e7',UT+' p2','What continent is the United States in?',['Europe','North America'],1);
mc('e8',UT+' p2','A continent is a large area of ___',['Land','Water'],0);
mc('e9',UT+' p2','How many continents are on Earth?',['50','7'],1);
mc('e10',UT+' p3','What is a wide area of flat land?',['Plain','Mountain'],0);
mc('e11',UT+' p3','What kind of water flows across land?',['Lake','River'],1);
mc('e12',UT+' p4','What helps you stay dry in the rain?',['Umbrella','Sunglasses'],0);
mc('e13',UT+' p4','Which is a natural resource?',['Water','Plastic toy'],0);
mc('e14',UT+' p4','Which resource is used to make gasoline?',['Oil','Trees'],0);
mc('e15',UT+' p4','Which action helps care for nature?',['Drop litter','Reuse a bag'],1);

unit('u3','Unit 3','Getting along · laws · leaders · voting · symbols · good citizens');
mc('f1','Unit 3 · getting along','Name one group you belong to.',['A family','A red light','Michigan'],0);
mc('f2','Unit 3 · getting along','A family is a group.',TF,0);
mc('f3','Unit 3 · getting along','Sharing helps us get along.',TF,0);
mc('f4','Unit 3 · getting along','It is a good idea to grab a friend’s toy.',TF,1);
mc('f5','Unit 3 · getting along','People in a group make plans together.',TF,0);
mc('f6','Unit 3 · getting along','It is safe to run in the classroom.',TF,1);
match('f7','Unit 3 · getting along',['Listen','Share','Take turns','Follow a rule'],['Wait until it is your turn.','Do what the rule says.','Pay attention when others talk.','Let a friend use your crayons.'],[2,3,0,1]);
mc('f8','Unit 3 · laws','How does stopping at a red light help people?',['It keeps people safe.','It makes cars go faster.'],0);
mc('f9','Unit 3 · laws','People must follow laws.',TF,0);
mc('f10','Unit 3 · laws','Drivers should go through a red light.',TF,1);
mc('f11','Unit 3 · laws','Laws help people get along.',TF,0);
mc('f12','Unit 3 · laws','A crosswalk is a place to cross the street.',TF,0);
mc('f13','Unit 3 · laws','Laws only help people who drive.',TF,1);
match('f14','Unit 3 · laws',['Law','Red light','Crosswalk','Driver'],['A place to cross a street.','A person who drives a car.','A rule people must follow.','A signal that tells drivers to stop.'],[2,3,0,1]);
fill('f15','Leaders Fill in the Blanks',['mayor','leader','President','governor','teacher'],[['A ___ helps a group make plans.','leader'],['A ___ helps children learn in class.','teacher'],['A ___ helps run a city.','mayor'],['A ___ helps run a state.','governor'],['The ___ helps lead our country.','President']]);
mc('f16','Unit 3 · leaders','What did Mary McLeod Bethune start?',['A school','A park'],0);
mc('f17','Unit 3 · leaders','How does a leader at your school help you?',['A teacher helps me learn.','A teacher drives the bus.'],0);
fill('f18','Votes Fill in the Blanks',['fair','count','vote','choice','more'],[['To ___ means to make a choice.','vote'],['I pick tag. Tag is my ___.','choice'],['We ___ the votes to see how many there are.','count'],['One vote for each person is ___.','fair'],['Five votes are ___ than three votes.','more']]);
oral('f19','Count the Class Votes','How many votes did soccer get?','5',0,'votes');
oral('f20','Count the Class Votes','How many votes did tag get?','3',0,'votes');
mc('f21','Count the Class Votes','Which game got more votes?',['Soccer','Tag'],0,0,'votes');
mc('f22','Unit 3 · symbols','Name one U.S. symbol.',['The bald eagle','A red light','A lake'],0);
mc('f23','Symbols True or False','The U.S. flag has 50 stars.',TF,0);
mc('f24','Symbols True or False','The bald eagle is a U.S. symbol.',TF,0);
mc('f25','Symbols True or False','Uncle Sam stands for a school.',TF,1);
mc('f26','Symbols True or False','A pledge is a kind of bird.',TF,1);
match('f27','Symbols Matching',['Uncle Sam','Statue of Liberty','Liberty Bell','Bald eagle'],['A bird.','A bell in Philadelphia.','A man in red, white, and blue.','A statue in New York Harbor.'],[2,3,1,0]);
mc('f28','Unit 3 · calendar','July 4 is Independence Day. What day is July 4?',['Tuesday','Friday'],1,0,'jul');
oral('f29','Unit 3 · calendar','How many days are in July?','31',0,'jul');
fill('f30','Good Citizens Fill in the Blanks',['army','end','help','citizen','soldiers'],[['A person who belongs to a country is a ___.','citizen'],['Good citizens ___ other people.','help'],['Nathan Hale served in the ___.','army'],['Frederick Douglass worked to ___ slavery.','end'],['Clara Barton helped hurt ___.','soldiers']]);
mc('f31','Good Citizens True or False','Good citizens help others.',TF,0);
mc('f32','Good Citizens True or False','Nathan Hale started the American Red Cross.',TF,1);
mc('f33','Good Citizens True or False','Clara Barton helped people who were hurt.',TF,0);
mc('f34','Good Citizens True or False','Only adults are able to help their community.',TF,1);
match('f35','Good Citizens Matching',['Clara Barton','Frederick Douglass','Nathan Hale','Eleanor Roosevelt'],['Served in the army.','Worked with Mary McLeod Bethune.','Started the American Red Cross.','Worked to end slavery.'],[2,3,0,1]);
mc('f36','Unit 3 · helping','Which action helps a friend?',['Share your crayons.','Grab a toy.'],0);
mc('f37','Unit 3 · helping','Which action helps a park?',['Drop trash.','Pick up litter.'],1);
mc('f38','Unit 3 · helping','Write one thing you do to help.',['I pick up litter.','I leave the tap on.'],0);

unit('mt','Midterm Reviews','Midterm Review 1 and 3 (Units 1–3)');
fill('g1','SS Midterm Review 1 p1',['holiday','geography','group'],[['A class is a ___.','group'],['A special day is a ___.','holiday'],['Maps help us learn about ___.','geography']]);
match('g2','SS Midterm Review 1 p1',['transportation','globe','law'],['A rule people must follow.','A way to travel.','A round model of Earth.'],[1,2,0]);
mc('g3','SS Midterm Review 1 p2','Which is a way to help at home?',['Leave toys out','Set the table'],1);
mc('g4','SS Midterm Review 1 p2','Where do people grow crops?',['On a farm','In a gym'],0);
mc('g5','SS Midterm Review 1 p2','Who helps run a state?',['A mayor','A governor'],1);
mc('g6','SS Midterm Review 1 p2','All families live in the same kind of home.',TF,1);
mc('g7','SS Midterm Review 1 p2','Summer is a season.',TF,0);
mc('g8','SS Midterm Review 1 p2','Taking turns helps a group get along.',TF,0);
mc('g9','SS Midterm Review 1 p3','Who takes out the trash?',['Chris','Sara','Tim'],2,0,'chart');
mc('g10','SS Midterm Review 1 p3','Who sets the table?',['Chris','Sara','Tim'],0,0,'chart');
fill('g11','SS Midterm Review 3 p1',['vote','city','celebrate'],[['We ___ when we do something special for a holiday.','celebrate'],['A ___ is a place where many people live and work.','city'],['We ___ to choose a class game.','vote']]);
match('g12','SS Midterm Review 3 p1',['chart','river','citizen'],['A person who belongs to a country.','A way to show information in rows.','Water that flows across land.'],[1,2,0]);
mc('g13','SS Midterm Review 3 p2','Two kids want the same toy. What should they do?',['Take turns','Grab the toy'],0);
mc('g14','SS Midterm Review 3 p2','Which has land all around it?',['A river','A lake'],1);
mc('g15','SS Midterm Review 3 p2','What do the stars on the U.S. flag stand for?',['The states','The oceans'],0);
mc('g16','SS Midterm Review 3 p2','Families may celebrate in different ways.',TF,0);
mc('g17','SS Midterm Review 3 p2','A hill is a body of water.',TF,1);
mc('g18','SS Midterm Review 3 p2','A teacher is a leader in class.',TF,0);
mc('g19','SS Midterm Review 3 p3','What DAY of the week is Thanksgiving?',['25','Thursday'],1,0,'nov');
mc('g20','SS Midterm Review 3 p3','What is the DATE of Amy’s birthday?',['21','Sunday'],0,0,'nov');
mc('g21','SS Midterm Review 3 p4','Name something you ride in.',['A bus','A river','A globe'],0);
mc('g22','SS Midterm Review 3 p4','Which season is usually colder, summer or winter?',['Summer','Winter'],1);
mc('g23','SS Midterm Review 3 p4','What do you do to help at home?',['I set the table.','I leave my toys on the floor.'],0);
oral('g24','SS Midterm Review 3 p4','What bird is a symbol of our country?','The bald eagle');

unit('rv','Big Review','Grade 1 Social Studies Review (46 questions)');
const RV='SS Review';
mc('h1',RV+' p1','How do family members help each other?',['Share jobs at home','Leave every job to one person'],0);
mc('h2',RV+' p1','Which is a home?',['A bus stop','An apartment'],1);
mc('h3',RV+' p1','What might a family celebrate?',['A new baby','A lost sock'],0);
mc('h4',RV+' p1','Two children want the same toy. What should they do?',['Grab the toy','Take turns'],1);
mc('h5',RV+' p1','How do most families wash clothes today?',['In a washing machine','On a washboard'],0);
match('h6',RV+' p1',['Holiday','Transportation','Address'],['Ways people or things travel.','The number and street name of a home.','A special day people celebrate.'],[2,0,1]);
match('h7',RV+' p2',['Globe','Geography','City','Farm','Lake'],['Learning about places and what they are like.','A place to grow crops or raise animals.','Water with land all around it.','A round model of Earth.','A large community.'],[3,0,4,1,2]);
mc('h8',RV+' p2','Michigan is a state. What is North America?',['A city','A continent'],1);
mc('h9',RV+' p2','Where would you see a wide area of flat land?',['On a plain','On a mountain'],0);
mc('h10',RV+' p2','What tells you what it is like outside?',['The weather','The map key'],0);
mc('h11',RV+' p3','Which group learns together at school?',['A class','A family at home'],0);
mc('h12',RV+' p3','What do drivers do at a red light?',['Keep going','Stop'],1);
mc('h13',RV+' p3','Why do we vote to pick a class game?',['So each person gets a choice','So one person always picks'],0);
mc('h14',RV+' p3','What do the 50 stars on the U.S. flag stand for?',['The states','The rivers'],0);
mc('h15',RV+' p3','What is a pledge?',['A kind of map','A promise'],1);
match('h16',RV+' p3',['Mayor','Governor','President','Citizen'],['Helps lead our country.','Helps run a city or town.','A person who belongs to a country.','Helps run a state.'],[1,3,0,2]);
mc('h17',RV+' p4','Who sets the table?',['Chris','Sara','Tim'],0,0,'chart');
mc('h18',RV+' p4','Who takes out the trash?',['Chris','Sara','Tim'],2,0,'chart');
mc('h19',RV+' p4','What is Kim’s house number?',['10','Pine Street'],0,0,'house');
mc('h20',RV+' p4','What is Kim’s street name?',['10','Pine Street'],1,0,'house');
mc('h21',RV+' p5','What DAY of the week is Thanksgiving?',['25','Thursday'],1,0,'nov');
mc('h22',RV+' p5','What is the DATE of Amy’s birthday?',['21','Sunday'],0,0,'nov');
[['Family members help one another.',0],['Every family lives in the same kind of home.',1],['A bus is a kind of transportation.',0],['A river is a kind of mountain.',1],['A map key tells what map symbols mean.',0,1],['Winter and summer are seasons.',0],['Water is a natural resource.',0,1],['A governor helps run a city.',1],['Taking turns helps a group get along.',0],['The U.S. flag has ten stars.',1]].forEach(([s,a,m],i)=>mc('h3'+i,RV+' p6',s,TF,a));
mc('h41',RV+' p6','How do you help at home?',['I set the table.','I leave my toys on the floor.'],0);
mc('h42',RV+' p6','Why do families need rules?',['Rules keep us safe and help us get along.','Rules make us sick.'],0);
oral('h43',RV+' p6','Where is the Statue of Liberty?','In New York Harbor.');

/* ===================== SCIENCE ===================== */
subject('sci','Science','A','sci','Body, senses, plants, animals, healthy food.');
const SR='Science Midterm Review';
unit('m1','Living Things & Senses','Midterm Review 1 · pages 1, 2 and 6');
mc('s1',SR+' p1','Arms, shoulders and the neck are parts of our ___',['head','body'],1);
mc('s2',SR+' p1','We drink enough ___ to be healthy.',['air','water'],1);
mc('s3',SR+' p1','Animals are ___ things.',['living','non-living'],0);
mc('s4',SR+' p1','One of the biggest land animals is the ___',['bear','elephant'],1);
mc('s5',SR+' p1','Flowers can come in only one colour.',TF,1);
fill('s6',SR+' p1',['Lunch','Breakfast','Dinner'],[['We eat ___ in the morning.','Breakfast'],['We eat ___ in the afternoon.','Lunch'],['We eat ___ in the evening.','Dinner']]);
fill('s7',SR+' p2',['see','feel','smell','hear','taste'],[['We use our eyes to ___.','see'],['We use our skin to ___.','feel'],['We use our nose to ___.','smell'],['We use our ears to ___.','hear'],['We use our tongue to ___.','taste']]);
mc('s8',SR+' p2','Tap ALL the animals that live in the WATER.',['Whale','shark','owl','monkey'],[0,1]);
mc('s9',SR+' p2','Tap ALL the animals that live on LAND.',['Water snail','cow','fox','squirrel'],[1,2,3]);
mc('s10',SR+' p2','Tap ALL the animals that fly in the AIR.',['Lion','birds','fish','eagle'],[1,3]);
match('s19',SR+' p6 · Match each picture to what living things can do',['👧 Girl holding her baby photo','⚽ Boy kicking a ball','🐦 Bird lying still in a cage','🐘 Mother elephant and baby'],['Living things can die.','Living things can grow and change.','Living things can have young.','Living things can respond to changes.'],[1,3,0,2]);

unit('m2','Plants, Body & Food','Midterm Review 1 · pages 3–5');
const PLANT=['stem','fruit','flower','leaf','root'];
['flower','fruit','leaf','stem','root'].forEach((p,i)=>mc('s11'+i,SR+' p3','Name the part of the plant at the ★.',PLANT,PLANT.indexOf(p),0,'plant:'+p));
mc('s12',SR+' p3','Living things need only air and water to stay alive.',TF,1);
mc('s13',SR+' p3','Non-living things can have young.',TF,1);
mc('s14',SR+' p3','Fish live on land.',TF,1);
const BODY=['neck','ankle','elbow','shoulder','head','arm','waist','knee','hand','toe','finger','foot','leg'];
const pick3=(p,i)=>{const o=[p,BODY[(i+4)%13],BODY[(i+7)%13]];const r=i%3;return r===0?o:r===1?[o[1],o[0],o[2]]:[o[1],o[2],o[0]]};
BODY.forEach((p,i)=>{const o=pick3(p,i);mc('s15'+String.fromCharCode(97+i),SR+' p4','Name the body part at the ★.',o,o.indexOf(p),0,'body:'+p)});
mc('s16',SR+' p5','Food such as fish, ___ and ___ help us to grow.',['candy, milk','fruit, cheese','eggs, chicken','vegetables, rice'],2);
mc('s17',SR+' p5','Fried chicken and french fries are ___ food. We should eat ___ of it.',['oily, less','oily, more','sweet, less','sweet, more'],0);
mc('s18',SR+' p5','To avoid an accident, we should ___',['not talk when eating','touch something that is hot','keep all our toys on the floor','poke a spoon into a power socket'],0);

/* ===================== ISLAMIC STUDIES (weekend school midterm review) =====================
   Pages: Midterm Key Words + Fiqh / Ahadith / Tarikh / Aqaid / Adab review sheets + "Salih (AS) Questions" classwork.
   Write-in questions became one-clear-answer choices. Duas are in English letters as on the sheets; no Arabic retyped. */
subject('isl','Islamic Studies','A','isl','Wudu, ahadith, Ad and Thamud, angels, Al-Ahad, manners.');
const IF='Fiqh review', IH='Ahadith review', IT='Tarikh review', IS='Salih (AS) Questions', IA='Aqaid review', IB='Adab review';

unit('fiqh','Fiqh · Wudu','Wudu, fard, sunan, nawaqid, makruhat');
notes([
 {h:'Fiqh key words',src:'Midterm Key Words',list:[
  'Wudu = washing certain parts of the body to get ready for Salah. It is a type of worship.',
  'Faraid (Fard) = compulsory. Wudu is not complete without it.','Sunan (Sunnah) = acts practised by Prophet Muhammad (SAW).',
  'Nawaqid = actions that break wudu.','Makruhat = actions that are disliked.','Mustahabbat = good to do.',
  'Taharah = being clean and pure.','Istinja = washing the private parts with water after using the toilet.','Ghusl = washing the whole body.']},
 {h:'Why we make wudu',src:'Fiqh review p1',list:['Wudu cleans our body to get ready for Salah.','By doing wudu, sins are washed away.','Salah cannot be performed without wudu.','The Quran cannot be touched without wudu, but we may recite it from memory.']},
 {h:'How many in wudu?',src:'Fiqh review p3',list:['Fard: 4','Sunnah: 13','Nawaqid (things that break wudu): 8','Makruhat (disliked): 4','Mustahabbat (good to do): 5']},
 {h:'The 4 Fard of wudu',src:'Fiqh review p4',p:'If one of these is missed, the wudu is not done.',ol:true,list:['Wash the whole face once.','Wash both arms up to and including the elbows.','Do masah of the head (wipe at least a quarter of the head).','Wash both feet up to and including the ankles.']},
 {h:'The 13 Sunnah of wudu',src:'Fiqh review p3 (Put the actions in order)',p:'Written in the usual order. If your teacher gave a different order, follow the teacher.',ol:true,list:[
  'Make an intention.','Always say Bismillah.','Wash both hands 3 times each (up to the wrists).','Brush your teeth with a siwak.','Wash your mouth 3 times.',
  'Pass water into your nostrils 3 times.','Khilal of the beard (pass wet hands through the beard).','Khilal of the fingers and toes.','Wash each part 3 times.',
  'Do masah of the whole head once.','Do masah of both ears once.','Make sure to wash each part in order.','Wash each part before the other part dries.']},
 {h:'The 8 Nawaqid: things that break wudu',src:'Fiqh review p2 and p4 Q2',p:'The review asks for 4 of these. Any 4 are a good answer.',ol:true,list:[
  'Passing urine or stool (anything coming out of the private parts).','Passing wind.','Vomiting a mouthful.','Blood or pus coming out and flowing.',
  'Sleeping lying down or leaning on something.','Fainting.','Losing your senses (becoming unconscious).','Laughing out loud during Salah.']},
 {h:'The 4 Makruhat: disliked in wudu',src:'Fiqh review p5 Q3',ol:true,list:['Wasting water.','Using too little water.','Splashing water hard on the face.','Talking about worldly things during wudu.']},
 {h:'The 5 Mustahabbat: good to do in wudu',src:'Fiqh review p5 Q5',p:'Doing these brings more reward.',ol:true,list:['Face the Qiblah.','Sit on a high, clean place.','Do wudu yourself, without help.','Do masah of the back of the neck.','Make dua after wudu (say the Shahadah).']},
 {h:'Three ways water gives Taharah',src:'Fiqh review p6 Q6',ol:true,list:['Wudu','Ghusl','Istinja'],p:'Salah is NOT one of them. That is why Salah is the odd one out.'}
]);
fill('i1',IF+' p1',['Wudu','Quran','Sins','Body','Salah','Nawaqid'],[
 ['Wudu is preparing us for Salah by cleaning our ___.','Body'],
 ['By doing wudu, ___ are washed away.','Sins'],
 ['___ cannot be performed without wudu.','Salah'],
 ['___ cannot be touched without wudu, but it is permissible to recite from memory.','Quran'],
 ['___ is a type of worship which includes washing certain parts of the body.','Wudu'],
 ['___: actions that break wudu.','Nawaqid']]);
match('i2',IF+' p2 · Match the following',['Nawaqid','Actions that are disliked','Sunan','Mustahabbat','Fard'],['Acts practised by Prophet Muhammad (SAW)','Compulsory (wudu is incomplete without it)','Actions by which wudu breaks','Good to do','Makruhat'],[2,4,0,3,1]);
[['Vomiting a mouthful breaks wudu.',0],['Passing wind does not break wudu.',1],['Wasting water while doing wudu is good.',1],['Passing urine or stool breaks wudu.',0,1],['Doing masah of the head is not fard.',1]]
 .forEach(([q,a,m],i)=>mc('i3_'+i,IF+' p2 · True or False',q,TF,a));
mc('i4',IF+' p3 · Pick the odd one',"Pick the odd one: Salah, Wudu, Istinja, Ghusl",['Salah','Wudu','Istinja','Ghusl'],0);
[['Fard',0],['Sunnah',3],['Makruhat',0],['Nawaqid',2],['Mustahabbat',1]]
 .forEach(([w,a],i)=>mc('i5_'+i,IF+' p3 · How many of each in wudu?','How many '+w+' are in wudu?',['4','5','8','13'],a));
mc('i6',IF+' p4 Q1','Write the fard of wudu. (Tap ALL 4.)',['Wash the face','Wash both arms up to the elbows','Do masah of the head','Wash both feet up to the ankles','Say Bismillah','Brush with a siwak'],[0,1,2,3]);
mc('i7',IF+' p4 Q2','Write 4 Nawaqid (things that break wudu). Tap ALL that break wudu.',['Passing urine or stool','Passing wind','Vomiting a mouthful','Sleeping lying down','Drinking water','Smiling'],[0,1,2,3]);
mc('i8',IF+' p5 Q3','Which one is a Makruh (disliked) act in wudu?',['Wasting water','Saying Bismillah'],0);
mc('i9',IF+' p5 Q4','By doing Mustahabbat of wudu, do you get more rewards?',['Yes','No'],0);
mc('i10',IF+' p6 Q6','What are the three times we use water to gain taharah? (Tap ALL 3.)',['Wudu','Ghusl','Istinja','Salah'],[0,1,2]);


/* Which group? each wudu action from the notes, sorted the way the review sheet asks */
(()=>{const G=['Fard','Sunnah','Breaks wudu (Nawaqid)','Makruh (disliked)','Mustahab (good to do)'];
 [['Wash the whole face once.',0],['Wash both arms up to the elbows.',0],['Do masah of the head.',0],['Wash both feet up to the ankles.',0],
  ['Make an intention.',1],['Say Bismillah.',1],['Brush your teeth with a siwak.',1],['Wash your mouth 3 times.',1],['Khilal of the fingers and toes.',1],['Do masah of both ears once.',1],['Wash each part before the other part dries.',1],
  ['Passing wind.',2],['Vomiting a mouthful.',2],['Sleeping lying down.',2],['Fainting.',2],['Blood flowing out.',2],
  ['Wasting water.',3],['Talking about worldly things during wudu.',3],
  ['Face the Qiblah.',4],['Do masah of the back of the neck.',4]]
 .forEach(([q,a],i)=>mc('iw_'+i,'Fiqh notes · Which group?','Which group is this? “'+q+'”',G,a));})();
mc('iw_s','Fiqh notes · The 13 Sunnah','Tap ALL the Sunnah of wudu.',['Make an intention','Say Bismillah','Wash the whole face','Brush with a siwak','Wash both feet to the ankles','Khilal of the beard'],[0,1,3,5]);
/* ---- midterm-style recall (Dec 9 midterm asked these with no choices) ---- */
list('wf1','Fiqh midterm style','Write the 4 Fard of wudu.',['Wash the whole face','Wash both arms up to the elbows','Do masah of the head','Wash both feet up to the ankles']);
list('wf2','Fiqh midterm style','Write 4 Nawaqid (things that break wudu). Any 4.',['Passing urine or stool','Passing wind','Vomiting a mouthful','Blood or pus flowing','Sleeping lying down','Fainting','Losing your senses','Laughing out loud in Salah'],4);
list('wf3','Fiqh midterm style','What are the 4 Makruhat of wudu?',['Wasting water','Using too little water','Splashing water hard on the face','Talking about worldly things']);
list('wf4','Fiqh midterm style','Write 2 Mustahabbat that you remember.',['Face the Qiblah','Sit on a high, clean place','Do wudu yourself','Masah of the back of the neck','Dua after wudu (Shahadah)'],2);
list('wf5','Fiqh midterm style','What are the three times we use water to gain taharah?',['Wudu','Ghusl','Istinja']);
order('wo1','Fiqh midterm style · Sunnah order, part 1','Put the first 7 Sunnah of wudu in order.',['Wash mouth 3 times','Make an intention','Khilal of the beard','Wash both hands 3 times','Say Bismillah','Water into the nose 3 times','Brush with a siwak'],'Make an intention Say Bismillah Wash both hands 3 times Brush with a siwak Wash mouth 3 times Water into the nose 3 times Khilal of the beard');
order('wo2','Fiqh midterm style · Sunnah order, part 2','Put the last 6 Sunnah of wudu in order.',['Masah of both ears','Wash each part 3 times','Wash each part before the other dries','Khilal of fingers and toes','Wash each part in order','Masah of the whole head'],'Khilal of fingers and toes Wash each part 3 times Masah of the whole head Masah of both ears Wash each part in order Wash each part before the other dries');
unit('had','Ahadith','Truth hadith · Salam hadith');
notes([{h:'Ahadith key words',src:'Midterm Key Words',list:['Truth: always tell the truth.','Lies: if you lie, people won\'t trust you.','Salam: when we say "Assalamu alaykum", we pray for peace for the other person.','Reward: we get many rewards for saying Salam.','Trust: people trust someone who tells the truth.']},
 {h:'Learn by heart',src:'Ahadith review',p:'Say these with their meaning to your teacher.',list:['The hadith about telling the truth.','The hadith about spreading Salam.']}]);
fill('i11',IH+' · Fill in the blanks',['Peace','Lie','Rewards'],[
 ["If you ___, people won't trust you.",'Lie'],
 ['When we say "Assalamu alaykum", we are praying for ___ for the other person.','Peace'],
 ['We get many ___ for saying Salam.','Rewards']]);

unit('tar','Tarikh · Ad and Thamud','Hud (AS) and Salih (AS)');
notes([{h:'The people of Ad',src:'Midterm Key Words · Tarikh review',list:['Iram was one of the grandsons of Nuh (AS). The Ad tribe were from the children of Iram.','Ad were rich, tall and skilful builders, blessed with cattle, children and gardens.','They worshipped idols.','Allah sent Prophet Hud (AS) to them.','They did not listen. First a drought came, then a strong wind blew for 8 days and 7 nights.']},
 {h:'The people of Thamud',src:'Midterm Key Words · Salih (AS) Questions',list:['Thamud were from the children of Nuh (AS). They made houses in the mountains and had castles.','They worshipped idols. Allah sent Prophet Salih (AS).','They asked for a she-camel to come out of a rock. Allah sent the she-camel as a miracle.','They killed the she-camel. The punishment came after 3 days: a loud noise and the earth shaking (a rumbling sound and an earthquake).']},
 {h:'Lessons',src:'Tarikh review',list:['Always remember the blessings of Allah.','Respect the signs of Allah and do not reject them.']}]);
fill('i12',IT+' p1 · Fill in the blanks',['Nuh (AS)','Ad','Hud'],[
 ['Iram was one of the grandsons of ___.','Nuh (AS)'],
 ['The ___ tribe were from the children of Iram.','Ad'],
 ['The Prophet ___ (AS) was sent to the people of Ad.','Hud']]);
mc('i13',IT+' p1','The wind blew for ___ days and ___ nights.',['8 days and 7 nights','3 days and 3 nights','1 day and 1 night'],0);
mc('i14',IT+' p1 Q1','How did Allah bless the people of Ad?',['They were rich and strong, with cattle, children and gardens.','They were poor and weak.'],0);
match('i15',IT+' p3 · Match the following',['Iram','Ad','Thamud','Punishment of Thamud','Punishment of Ad'],['Hud (AS)','Grandson of Nuh (AS)','Salih (AS)','Rumbling sound and earth shaking','Strong wind blew'],[1,0,2,3,4]);
[['Thamud were a weak tribe.',1],['Ad were rich and blessed with cattle, children and gardens.',0],['People of Thamud wanted to kill Salih (AS).',0],['Ad and Thamud tribes prayed to idols.',0],['We should always remember the blessings of Allah and respect His signs.',0]]
 .forEach(([q,a],i)=>mc('i16_'+i,IT+' p3–4 · True or False',q,TF,a));

unit('sal','Salih (AS) Questions','Classwork · the story of Thamud');
[['Who was the messenger of Thamud?',['Salih (AS)','Hud (AS)'],0],
 ['Who were Thamud?',['They were from the children of Nuh (AS).','They were angels.'],0],
 ['What did Thamud do?',['They worshipped idols.','They worshipped only Allah.'],0],
 ['In what ways were Thamud blessed?',['They made houses from the mountains and had castles.','They had no homes.'],0],
 ['What did Salih (AS) invite Thamud to do?',['Do not worship idols; worship only Allah.','Build more castles.'],0],
 ['How did the disbelievers threaten Salih (AS)?',['They said they would kill him.','They said they would follow him.'],0],
 ['What did Salih (AS) remind the people of Thamud?',['The favours Allah gave them; do not be ungrateful.','To eat more food.'],0],
 ['What did Thamud call Salih (AS)?',['A liar and a fool.','A good friend.'],0],
 ['What proof did Thamud ask for?',['Ask Allah to make a she-camel come out of a rock.','A strong wind.'],0],
 ['What did Salih (AS) tell Thamud about the camel?',['Do not hurt the she-camel; it is a miracle of Allah.','You can hurt the camel.'],0],
 ['Did the people of Thamud believe after the sign from Allah (SWT)?',['No, they did not believe.','Yes, they all believed.'],0],
 ['What did Thamud plan to do to the camel?',['They planned to kill the she-camel.','They planned to feed it.'],0],
 ['What did Salih (AS) inform Thamud after they killed the camel?',['The punishment will come in 3 days.','Nothing will happen.'],0,1],
 ['What did Thamud plan to do to Salih (AS)?',['They planned to kill Salih (AS).','They planned to listen to him.'],0],
 ['When did the punishment come?',['After 3 days.','After 3 years.'],0],
 ['What was the punishment?',['A loud sound and an earthquake.','A big flood.'],0],
 ['How should we behave when we go to the houses of those who were punished?',['Do not enter. If you enter, cry and be humble.','Laugh and play there.'],0],
 ['One lesson from the story of Thamud:',['Always remember the blessings of Allah, and respect His signs.','Do not thank Allah.'],0]]
 .forEach(([q,o,a,m],i)=>mc('i17_'+i,IS+' Q'+(i+1),q,o,a));

unit('aq','Aqaid','Angels · articles of faith · Al-Ahad');
notes([{h:'The angels and their jobs',src:'Aqaid review p1',p:'Angels are made of Nur (light). We cannot see them. They always obey Allah.',list:['Jibrail: brings the revelation.','Mikail: angel of climate (rain and weather).','Izrail (Malakul Mawt): angel of death.','Israfil: will blow the trumpet.','Munkar and Nakir: the questioners in the grave.','Kiraman Katibin: record our deeds.']},
 {h:'Articles of Faith (Iman-e-Mufassal)',src:'Aqaid review p2',p:'Recite Iman-e-Mufassal to your teacher. In English, we believe in:',ol:true,list:['Allah','His angels','His books','His messengers','The Last Day','Qadr: good and bad are from Allah','Life after death']},
 {h:'Al-Ahad and Shirk',src:'Al-Ahad page · Aqaid p3',list:['Al-Ahad means The One. Surah Ikhlas tells us Allah is One.','Allah is the first; there was no one before Him. The creation came after. Allah will remain forever.','Allah has no mother or father. He does not need anything from us, but we need Him for everything.','Shirk means joining partners with Allah. It is the worst sin. Praying to idols is shirk.','Qadr: everything, good and bad, happens by the will of Allah.']}]);
match('i18',IA+' p1 · Match the angel names to their main duty',['Jibrail','Mikail','Izrail','Israfil','Munkar Nakir','Kiraman Katibin'],['Questioners in the grave','Angel of Death','Angel of climate','Blows the trumpet','Recording deeds','Revelation'],[5,2,1,3,0,4]);
mc('i19',IA+' p2 Q3','Write all the Articles of Faith. (Tap ALL of them.)',['Allah','His angels','His books','His messengers','The Last Day','Qadr (good and bad is from Allah)','Life after death','Idols'],[0,1,2,3,4,5,6]);
[['Shirk is the worst sin.',0],['We can see angels.',1],['Angels are made of clay.',1],['Allah is the One without mother or father.',0],['Allah does not need anything from us, but we need Him for everything.',0]]
 .forEach(([q,a],i)=>mc('i20_'+i,IA+' p2 · True or False',q,TF,a));
mc('i21',IA+' p3 Q1','Which one is an example of shirk?',['Praying to idols','Praying to Allah'],0);
mc('i22',IA+' p3 Q2','What does Qadr mean?',['Everything, good and bad, happens by the will of Allah.','Things happen by luck.'],0);
mc('i23',IA+' p4 Q3','Write 3 things about Allah’s creations, the Angels. (Tap ALL that are true.)',['Angels are made of light.','Angels always obey Allah.','We cannot see angels.','Angels are made of clay.'],[0,1,2]);
mc('i24',IA+' p4 Q4','Which of Allah’s names does Surah Ikhlas talk about?',['Al-Ahad (The One)','Ar-Rahman'],0);
fill('i25','Al-Ahad · Fill in the blanks',['The One','Allah','no one','Shirk','after','forever'],[
 ['Al-Ahad means ___.','The One'],
 ['___ means to have partners joined together with something.','Shirk'],
 ['___ gave us everything.','Allah'],
 ['Allah is the first; there was ___ before Him.','no one'],
 ['Allah is the first, the creation came ___.','after'],
 ['Allah will remain ___.','forever']]);

/* ---- midterm-style recall ---- */
list('wa1','Aqaid midterm style','Write all the Articles of Faith.',['Allah','His angels','His books','His messengers','The Last Day','Qadr: good and bad are from Allah','Life after death']);
list('wa2','Aqaid midterm style','Write 3 things about Allah’s creations, the Angels.',['Angels are made of light','Angels always obey Allah','We cannot see angels']);
oral('wa3','Aqaid midterm style','What is Jibrail’s job?','He brings the revelation.');
oral('wa4','Aqaid midterm style','What is Mikail’s job?','He is the angel of climate (rain and weather).');
oral('wa5','Aqaid midterm style','What is Izrail’s job?','He is the angel of death.');
oral('wa6','Aqaid midterm style','What is Israfil’s job?','He will blow the trumpet.');
oral('wa7','Aqaid midterm style','What do Munkar and Nakir do?','They ask the questions in the grave.');
oral('wa8','Aqaid midterm style','What do Kiraman Katibin do?','They record our deeds.');
oral('wa9','Aqaid midterm style','What does Qadr mean?','Good and bad are from Allah.');
unit('adab','Adab · Manners','Salam, sneezing, visiting, speaking');
notes([{h:'Salam and sneezing',src:'Adab review · Key Words',list:['"Assalamu alaykum wa rahmatullahi wa barakatuhu" means: may the peace, mercy and blessings of Allah be upon you.','Reply: "Wa alaykumus salam wa rahmatullahi wa barakatuhu."','When you sneeze, say: Alhamdulillah (praise be to Allah).','When you hear it, say: Yarhamukallah (may Allah have mercy on you).','The one who sneezed replies: Yahdikumullah wa yuslihu balakum.']},
 {h:'Five rights of a Muslim over another Muslim',src:'Adab review',ol:true,list:['Return the Salam.','Visit the sick.','Attend the funeral.','Accept the invitation.','Respond to the one who sneezes.']},
 {h:'Good manners',src:'Adab review',list:['Knock the door no more than three times.','Say Salam when you enter a house, and enter with your right foot.','Never enter someone\'s house or room without permission.','Never say a word to hurt others.','When someone speaks to you, listen.','Speak clearly, don\'t raise your voice, and smile when you can.','Yawning comes from Shaytan, so cover your mouth.']}]);
oral('i26',IB+' Oral Q1','What does "Assalamu alaykum wa rahmatullahi wa barakatuhu" mean?','May the peace, mercy and blessings of Allah be upon you.');
oral('i27',IB+' Oral Q2','What do you say when you sneeze?','Alhamdulillah');
oral('i28',IB+' Oral Q3','What do you say when you hear someone say Alhamdulillah after sneezing?','Yarhamukallah');
oral('i29',IB+' Oral Q4','What does the one who sneezed say back?','Yahdikumullah wa yuslihu balakum');
oral('i30',IB+' Oral Q5','How do you answer "Assalamu alaykum" (complete)?','Wa alaykumus salam wa rahmatullahi wa barakatuhu');
fill('i31',IB+' · Five rights of a Muslim over another Muslim',['return the Salam','the sick','funeral','the invitation','the one who sneezes'],[
 ['To ___.','return the Salam'],
 ['To visit ___.','the sick'],
 ['To attend / accompany the ___.','funeral'],
 ['To accept ___.','the invitation'],
 ['To respond to ___.','the one who sneezes']]);
[['Do not speak clearly.',1],['Raise your voice when speaking.',1],['When possible, smile while talking.',0],['Enter the house with your right foot.',0],['When you enter homes, do not say Salam.',1]]
 .forEach(([q,a],i)=>mc('i32_'+i,IB+' · True or False',q,TF,a));
fill('i33',IB+' · Fill in the blanks',['Listen','Salam','Permission','Never','Three','Shaytan'],[
 ['Knock the door no more than ___ times.','Three'],
 ['Say ___ upon entering a house.','Salam'],
 ["Never enter another person's house or room without ___.",'Permission'],
 ['___ say a word to hurt others.','Never'],
 ['When someone speaks to you, ___ attentively.','Listen'],
 ['Yawning comes from ___.','Shaytan']]);

/* ---- More practice (Dec 10): the same facts asked in new ways, plus Key Words and Bonus questions ---- */
const KW='Midterm Key Words', KWo=['Fiqh','Ahadith','Tarikh','Aqaid','Adab'];
/* ---- midterm-style recall ---- */
list('wd1','Adab midterm style','Every Muslim has five rights over another Muslim. Write them.',['Return the Salam','Visit the sick','Attend the funeral','Accept the invitation','Respond to the one who sneezes']);
oral('wd2','Adab midterm style','How do you say the full Salam, and what is the full reply?','Assalamu alaykum wa rahmatullahi wa barakatuhu. Reply: Wa alaykumus salam wa rahmatullahi wa barakatuhu.');
unit('kw','Midterm Key Words','Which part of the midterm does each word belong to?');
notes([{h:'Midterm key words',src:KW,list:['Fiqh: Wudu, Faraid, Sunan, Nawaqid, Makruhat, Mustahabbat, Taharah, Istinja, Ghusl.','Ahadith: Truth, lies, Salam, Peace, Reward, Trust.','Tarikh: Ad, Hud (AS), drought, strong wind, rich, cattle, tall, skilful builders, idol worship, she-camel, punishment, Thamud, Salih (AS), loud noise, rumbling sound, earth shaking.','Aqaid: Jibrail, Mikail, Izrail (Malakul Mawt), Israfil, Kiraman Katibin, Munkar and Nakir, Nur, Qadr, Iman-e-Mufassal, Articles of faith, Al-Ahad, Shirk, Surah Ikhlas.','Adab: Salam, sneezing duas, greeting, funeral, yawning, Shaytan, praise, mercy, knock, permission.']}]);
[['Nawaqid',0],['Istinja',0],['Ghusl',0],['Mustahabbat',0],['Trust',1],['Reward',1],['Lies',1],['Drought',2],['Skilful builders',2],['She-camel',2],['Rumbling sound',2],['Hud (AS)',2],['Kiraman Katibin',3],['Munkar and Nakir',3],['Qadr',3],['Al-Ahad',3],['Shirk',3],['Sneezing duas',4],['Knock',4],['Permission',4],['Yawning',4],['Funeral',4]]
 .forEach(([w,a],i)=>mc('k'+(i+1),KW,'Which part of the midterm is the key word “'+w+'” from?',KWo,a));
bonus('kw1',KW,'Which key word is in BOTH Ahadith and Adab?',['Salam','Drought','Shirk','Ghusl'],0,'Salam is a key word in Ahadith (the Salam hadith) and in Adab (greeting with Salam).');
bonus('kw2',KW,'Tap ALL the key words that are angels.',['Jibrail','Israfil','Hud (AS)','Munkar and Nakir','Salih (AS)'],[0,1,3],'Jibrail, Israfil and Munkar and Nakir are angels. Hud (AS) and Salih (AS) are prophets.');

inUnit('fiqh');
const FM='Fiqh notes · More practice';
mc('mp1',FM,'Wudu is not complete without the ___.',['Fard','Sunnah','Mustahabbat','Makruhat'],0);
mc('mp2',FM,'Which part of the body is washed up to and including the ankles?',['Feet','Arms','Face','Head'],0);
mc('mp3',FM,'Which part of the body is washed up to and including the elbows?',['Feet','Arms','Face','Neck'],1);
mc('mp4',FM,'Which part do we do masah of (wipe), as a Fard?',['Head','Feet','Face','Arms'],0);
mc('mp5',FM,'How many times do we wash our mouth in wudu?',['1 time','2 times','3 times','5 times'],2);
mc('mp6',FM,'What do we say at the start of wudu?',['Bismillah','Alhamdulillah','Yarhamukallah','Assalamu alaykum'],0);
mc('mp7',FM,'Makruhat means actions that are ___.',['disliked','compulsory','good to do','breaking wudu'],0);
mc('mp8',FM,'Mustahabbat means actions that are ___.',['good to do','disliked','breaking wudu','not allowed'],0);
mc('mp9',FM,'Which one is a Mustahab (good to do) act?',['Face the Qiblah','Wasting water','Passing wind','Talking during wudu'],0);
mc('mp10',FM,'Using too little water in wudu is…',['Makruh (disliked)','Fard','Sunnah','Mustahab'],0);
mc('mp11',FM,'Laughing out loud during Salah…',['breaks wudu','is Sunnah','is Fard','is good to do'],0);
mc('mp12',FM,'Taharah means being ___.',['clean','hungry','tired','late'],0);
bonus('f1',FM,'Ahmed washed his face, arms and feet, but forgot the masah of his head. Is his wudu complete?',['No, masah of the head is Fard','Yes, the head does not matter','Yes, if he washed his feet twice'],0,'Masah of the head is one of the 4 Fard. Wudu is not complete without a Fard.');
bonus('f2',FM,'Yusuf did wudu but did not use a siwak. Is his wudu still complete?',['Yes, siwak is Sunnah, not Fard','No, he must start again','No, siwak breaks wudu'],0,'Using a siwak is a Sunnah. Missing a Sunnah loses reward, but the wudu is still complete.');
bonus('f3',FM,'Sara made wudu, then fell asleep lying down. Now it is time for Salah. What should she do?',['Make wudu again','Pray, her wudu is fine','Only wash her feet'],0,'Sleeping lying down breaks wudu (Nawaqid). She needs a new wudu before Salah.');
bonus('f4',FM,'Which one does NOT break wudu?',['Talking about worldly things during wudu','Vomiting a mouthful','Fainting','Passing wind'],0,'Talking about worldly things is Makruh (disliked), but it does not break wudu. The others are Nawaqid.');
bonus('f5',FM,'Bilal keeps the tap running fast the whole time he makes wudu. Which group is this?',['Makruh (disliked)','Sunnah','Fard','Mustahab'],0,'That is wasting water, one of the 4 Makruhat.');
bonus('f6',FM,'Maryam has no wudu. She wants to recite Surah Ikhlas from memory. Can she?',['Yes, reciting from memory is allowed','No, never'],0,'Without wudu we may not touch the Quran, but we may recite it from memory.');
bonus('f7',FM,'Add them up: the Fard of wudu + the Mustahabbat of wudu = ?',['9','8','13','17'],0,'Fard = 4 and Mustahabbat = 5. 4 + 5 = 9.');
bonus('f8',FM,'Which comes first in wudu?',['Make an intention and say Bismillah','Wash the feet','Masah of the head','Wash the arms'],0,'We start wudu with the intention and Bismillah, then wash the hands and mouth. The feet come last.');
bonus('f9',FM,'Tap ALL the things that need water for Taharah.',['Wudu','Ghusl','Istinja','Salah'],[0,1,2],'Water gives Taharah in 3 ways: Wudu, Ghusl and Istinja. Salah is prayer; it needs wudu first.');

inUnit('had');
const HM='Ahadith notes · More practice';
mc('mp1',HM,'What should a Muslim always tell?',['The truth','Lies','Secrets','Jokes that hurt'],0);
mc('mp2',HM,'If you lie, people will not ___ you.',['trust','see','hear','help'],0);
mc('mp3',HM,'People trust someone who…',['tells the truth','tells lies','shouts','takes things'],0);
mc('mp4',HM,'“Assalamu alaykum” is a prayer for ___.',['peace','food','rain','money'],0);
mc('mp5',HM,'Saying Salam gives us many ___.',['rewards','sins','troubles','toys'],0);
mc('mp6',HM,'Telling the truth is good.',TF,0);
mc('mp7',HM,'Lying makes people trust you more.',TF,1);
mc('mp8',HM,'When we say Salam, we pray for peace for the other person.',TF,0);
oral('mp9','Ahadith review Oral','Say the truth hadith and its meaning.','Say it as your teacher taught it, then its meaning: always tell the truth.');
oral('mp10','Ahadith review Oral','Say the Salam hadith and its meaning.','Say it as your teacher taught it, then its meaning: spread Salam, it brings peace and reward.');
bonus('h1',HM,'Zaid told a lie and his friends found out. What will happen when he says something next time?',['They may not trust him','They will give him a reward','Nothing at all'],0,'If you lie, people won’t trust you.');
bonus('h2',HM,'You say “Assalamu alaykum” to 3 friends. What do you get, and what do they get?',['You get rewards; they get a prayer for peace','You get nothing','They get a lie'],0,'Salam is a prayer for peace for them, and we get many rewards for saying it.');
bonus('h3',HM,'Amina broke a cup. Which is the best thing to do?',['Tell the truth: “I broke it”','Say her brother did it','Hide the cup'],0,'A Muslim always tells the truth. Then people trust you.');

inUnit('tar');
const TM='Tarikh notes · More practice';
mc('mp1',TM,'Who was sent to the people of Thamud?',['Salih (AS)','Hud (AS)','Nuh (AS)','Iram'],0);
mc('mp2',TM,'Who was sent to the people of Ad?',['Hud (AS)','Salih (AS)','Nuh (AS)','Israfil'],0);
mc('mp3',TM,'Which tribe were tall and skilful builders?',['Ad','Thamud'],0);
mc('mp4',TM,'Which tribe made houses in the mountains and had castles?',['Thamud','Ad'],0);
mc('mp5',TM,'Which tribe asked for a she-camel to come out of a rock?',['Thamud','Ad'],0);
mc('mp6',TM,'What came to Ad first?',['A drought','A strong wind','A loud sound'],0);
mc('mp7',TM,'The she-camel was a ___ of Allah.',['miracle','punishment','gift to Ad','idol'],0);
mc('mp8',TM,'What did the people of Ad and Thamud worship?',['Idols','Only Allah','The sun only','Nothing'],0);
mc('mp9',TM,'Ad were from the children of ___.',['Iram','Salih (AS)','Thamud','Hud (AS)'],0);
bonus('t1',TM,'Tap ALL the things that are true for BOTH Ad and Thamud.',['They worshipped idols','Allah blessed them','They did not listen to their prophet','They were punished','They had a she-camel'],[0,1,2,3],'Both tribes were blessed, worshipped idols, did not listen, and were punished. Only Thamud had the she-camel.');
bonus('t2',TM,'Thamud killed the she-camel on a Monday. The punishment came 3 days later. Which day was that?',['Thursday','Tuesday','Wednesday','Friday'],0,'Monday + 3 days: Tuesday (1), Wednesday (2), Thursday (3).');
bonus('t3',TM,'The wind blew on Ad for 8 days and 7 nights. How many days and nights is that together?',['15','8','7','16'],0,'8 + 7 = 15.');
bonus('t4',TM,'Why did the punishment come to Thamud?',['They did not believe and killed the she-camel','They built castles','They had too many cattle'],0,'They rejected the sign of Allah: they did not believe and they killed the she-camel.');
bonus('t5',TM,'Which punishment went with which tribe?',['Ad: strong wind · Thamud: loud sound and earth shaking','Ad: loud sound · Thamud: strong wind','Both: a flood'],0,'Ad had a drought, then a strong wind. Thamud had a loud, rumbling sound and the earth shaking.');
bonus('t6',TM,'What lesson do Ad and Thamud teach us?',['Remember Allah’s blessings and respect His signs','Build bigger houses','Have more cattle'],0,'Lessons: always remember the blessings of Allah, and respect the signs of Allah.');

inUnit('aq');
const AM='Aqaid notes · More practice';
mc('mp1',AM,'Which angel brings the revelation?',['Jibrail','Mikail','Israfil','Izrail'],0);
mc('mp2',AM,'Which angel will blow the trumpet?',['Israfil','Jibrail','Mikail','Munkar'],0);
mc('mp3',AM,'Which angel is the angel of death (Malakul Mawt)?',['Izrail','Mikail','Jibrail','Israfil'],0);
mc('mp4',AM,'Which angels ask questions in the grave?',['Munkar and Nakir','Kiraman Katibin','Jibrail and Mikail'],0);
mc('mp5',AM,'Angels are made of ___ (Nur).',['light','clay','fire','water'],0);
mc('mp6',AM,'Shirk means ___.',['joining partners with Allah','saying Salam','making wudu','telling the truth'],0);
mc('mp7',AM,'Surah Ikhlas tells us Allah is ___.',['One','two','three','many'],0);
mc('mp8',AM,'Angels always ___ Allah.',['obey','forget','disobey'],0);
mc('mp9',AM,'Iman-e-Mufassal is also called the ___.',['Articles of Faith','Five rights','Key words'],0);
bonus('a1',AM,'You helped your mother carry the shopping. Which angels write it down?',['Kiraman Katibin','Munkar and Nakir','Israfil'],0,'Kiraman Katibin record our deeds, good and bad.');
bonus('a2',AM,'It is raining a lot today. Which angel’s job is rain and weather?',['Mikail','Jibrail','Izrail'],0,'Mikail is the angel of climate: rain and weather.');
bonus('a3',AM,'Someone asks a statue for help. What is this?',['Shirk','Qadr','Salam'],0,'Asking anything other than Allah for help is joining partners with Allah: Shirk, the worst sin.');
bonus('a4',AM,'Which is NOT an Article of Faith?',['Belief in the five senses','Belief in His angels','Belief in His books','Belief in the Last Day'],0,'The Articles of Faith are: Allah, His angels, His books, His messengers, the Last Day, Qadr, and life after death.');
bonus('a5',AM,'Allah was there before everything, and He will remain forever. Who came after Him?',['The creation','No one, ever','Another god'],0,'Allah is the first; there was no one before Him. The creation came after. Allah will remain forever.');
bonus('a6',AM,'Your sister lost her toy, then found it. A good thing and a bad thing both happened. Which belief tells us both are from Allah?',['Qadr','Shirk','Salam'],0,'Qadr: everything, good and bad, happens by the will of Allah.');

inUnit('adab');
const DM='Adab notes · More practice';
mc('mp1',DM,'What do we say when we sneeze?',['Alhamdulillah','Bismillah','Yarhamukallah'],0);
mc('mp2',DM,'Alhamdulillah means ___.',['praise be to Allah','may Allah have mercy on you','peace be upon you'],0);
mc('mp3',DM,'Yarhamukallah means ___.',['may Allah have mercy on you','praise be to Allah','good morning'],0);
mc('mp4',DM,'Which foot do we enter a house with?',['Right foot','Left foot'],0);
mc('mp5',DM,'How many times can we knock the door?',['No more than 3 times','10 times','Until they open'],0);
mc('mp6',DM,'Visiting the sick is a right of a Muslim.',TF,0);
mc('mp7',DM,'We should raise our voice to be heard.',TF,1);
mc('mp8',DM,'When someone talks to us, we should ___.',['listen','look away','talk over them'],0);
bonus('d1',DM,'Ali sneezes. Put what is said in the right order.',['Ali: Alhamdulillah → You: Yarhamukallah → Ali: Yahdikumullah wa yuslihu balakum','You: Yarhamukallah → Ali: Alhamdulillah → Ali: Yahdikumullah','Ali: Bismillah → You: Alhamdulillah'],0,'The one who sneezes praises Allah, the listener asks for mercy, then the one who sneezed makes dua back.');
bonus('d2',DM,'You knocked 3 times and no one opened the door. What should you do?',['Stop knocking and come back later','Keep knocking','Open the door and go in'],0,'Knock no more than three times, and never enter without permission.');
bonus('d3',DM,'Your classmate is sick at home. Which right of a Muslim can you do?',['Visit the sick','Accept the invitation','Attend the funeral'],0,'One of the five rights of a Muslim is to visit the sick.');
bonus('d4',DM,'Tap ALL the good manners when you visit a friend’s house.',['Knock and wait','Say Salam','Enter with your right foot','Go into rooms without asking'],[0,1,2],'Knock, say Salam, enter with the right foot. Never enter a room without permission.');
bonus('d5',DM,'Your friend says “Assalamu alaykum”. What is the best reply?',['Wa alaykumus salam wa rahmatullahi wa barakatuhu','Hi','Alhamdulillah'],0,'Reply to Salam with the same or better: Wa alaykumus salam wa rahmatullahi wa barakatuhu.');

/* the new practice and bonus questions were written with the right answer first: shuffle their choices (same order every time, from the id) */
(function(){const h=t=>{let x=7;for(const c of t)x=(x*31+c.charCodeAt(0))>>>0;return x};
 const mix=it=>{if(!it.o||it.o[0]==='True'||it.bank)return;const n=it.o.length,ord=it.o.map((_,k)=>k);let x=h(it.id);
  for(let k=n-1;k>0;k--){x=(x*1103515245+12345)>>>0;const j=(x>>>16)%(k+1);[ord[k],ord[j]]=[ord[j],ord[k]]}
  const o=ord.map(k=>it.o[k]),pos=k=>ord.indexOf(k);it.a=Array.isArray(it.a)?it.a.map(pos).sort((p,q)=>p-q):pos(it.a);it.o=o};
 S.units.forEach(u=>{u.items.filter(it=>/More practice/.test(it.src)).forEach(mix);(u.bonus||[]).forEach(mix)})})();

/* ===================== ELA (Grade 1 Review Packet) =====================
   Teacher's red circles / red written answers are used as the answer key.
   Reading passages are original short stories written for this app (same skills as the class packet). */
subject('ela','ELA','A','ela','Sounds, rhymes, word meanings, sentences, spelling, reading.');
const E='ELA Review Packet';

unit('snd','Sounds and Rhymes','Packet pages 1–2');
[['Which letter does flag begin with?',['f','p','m','t'],0,1],
 ['Which letter does book begin with?',['m','b','p','t'],1,1],
 ['Which word ends with the same sound as duck?',['web','rock','sun','mice'],1],
 ['Which word rhymes with log?',['frog','tip','men','cup'],0,1],
 ['Which word has the same vowel sound as rope?',['pin','mud','hen','boat'],3,1],
 ['Which word has the same vowel sound as map?',['feet','bike','moon','hat'],3],
 ['Which word has the same vowel sound as red?',['moon','leg','feet','bike'],1],
 ['Which word rhymes with fox?',['men','cup','box','tip'],2]]
 .forEach(([q,o,a,m],i)=>mc('L1_'+i,E+' p1 · Circle the best answer',q,o,a));
match('L2',E+' p2 · Draw a line to match each pair of rhyming words',['day','cap','pan','bear','ring','book','sun','rake'],['look','cake','chair','map','run','play','sing','fan'],[5,3,7,2,6,0,4,1]);
fill('L3',E+' p2 · Use the clues to write a word from the word bank',['make','came','late','take','gate'],[
 ['Starts like cup and ends like name: ___','came'],
 ['Starts like map and ends like take: ___','make'],
 ['Starts like lid and ends like gate: ___','late']]);

unit('mean','Word Meanings','Packet page 3');
match('L4',E+' p3 · Match words with the same meaning',['center','glad','begin','insects','speedy'],['bugs','start','fast','middle','happy'],[3,4,1,0,2]);
match('L5',E+' p3 · Match words with opposite meanings',['tiny','easy','wet','first','open'],['dry','closed','large','last','hard'],[2,4,0,3,1]);
mc('L6',E+' p3','Circle the word for something that rings.',['sock','bell','tree','pillow'],1);

unit('sent','Words in Sentences','Packet pages 4–5');
fill('L7',E+' p4 · Use the words to finish each sentence',['reads','float','books','bigger'],[
 ['Maya ___ a story each night.','reads'],
 ['The leaves ___ on top of the water.','float'],
 ['That box is ___ than this one.','bigger'],
 ['We put four ___ on the shelf.','books']]);
mc('L8',E+' p4 · Write each word in the group where it belongs','Tap ALL the Things to Eat.',['eggs','sing','toast','read','swim','jam'],[0,2,5]);
mc('L9',E+' p4 · Write each word in the group where it belongs','Tap ALL the Things to Do.',['eggs','sing','toast','read','swim','jam'],[1,3,4]);
mc('L10',E+' p4 · Circle the word that does not belong','Circle the word that does not belong: bird, truck, rabbit, dog',['bird','truck','rabbit','dog'],1);
mc('L11',E+' p4 · Circle the word that does not belong','Circle the word that does not belong: coat, dress, rice, hat',['coat','dress','rice','hat'],2);
[['Can i feed the birds?',['Can I feed the birds?','can i feed the birds?'],0],
 ['My aunt lives in dearborn.',['My aunt lives in Dearborn.','My aunt lives in dearborn.'],0],
 ['Our trip starts on tuesday.',['Our trip starts on Tuesday.','our trip starts on tuesday.'],0,2]]
 .forEach(([q,o,a,m],i)=>mc('L12_'+i,E+' p5 · Rewrite each sentence with the capital letter it needs','Fix the capital letter: “'+q+'”',o,a));
[['I read a book',0],['Where did the bird land',1],['What a fun day',2]]
 .forEach(([q,a],i)=>mc('L13_'+i,E+' p5 · Write a period, question mark, or exclamation point',q+' ___',['.','?','!'],a));
mc('L14',E+' p5','Circle the complete sentence.',['Lia fed the birds.','The small birds.','In the yard.'],0);
mc('L15',E+' p5','Circle the sentence with correct capitals and punctuation.',['the bell rang.','The bell rang','The bell rang.'],2);

unit('spell','Spelling, ABC Order, Word Endings','Packet pages 6–7');
[['first','frst','furst',0],['sumthing','somethin','something',2],['prety','pretty','pretey',1],['watr','water','watter',1],['hows','house','hous',1]]
 .forEach(([a,b,c,k],i)=>mc('L16_'+i,E+' p6 · Circle the word that is spelled correctly','Circle the word that is spelled correctly.',[a,b,c],k));
[['white','brown','grean',2],['park','trunck','bank',1],['birde','cat','dog',0]]
 .forEach(([a,b,c,k],i)=>mc('L17_'+i,E+' p6 · Circle the word that is spelled wrong','Circle the word that is spelled wrong.',[a,b,c],k));
mc('L18',E+' p6 · Circle the word that comes first in ABC order','Which word comes first in ABC order?',['dog','turtle','fish'],0);
mc('L19',E+' p6 · Write these words in ABC order','Put cat, ant, dog in ABC order.',['ant, cat, dog','cat, ant, dog','dog, cat, ant'],0);
fill('L20',E+' p7 · Add -s. Write the word for more than one',['kites','piles'],[['kite → ___','kites'],['pile → ___','piles']]);
mc('L21',E+' p7','Circle the word that means more than one.',['glass','glasses'],1);
mc('L22',E+' p7','Circle the word that means more than one.',['foxes','fox'],0);
fill('L23',E+' p7 · Add -ing. Write the new word',['asking','resting','packing','helping','planting'],[
 ['ask + ing = ___','asking'],['rest + ing = ___','resting'],['pack + ing = ___','packing'],['help + ing = ___','helping'],['plant + ing = ___','planting']]);
mc('L24',E+' p7','She is ___ a bag.',['packing','packs','pack'],0);

unit('read','Reading: Pet Rabbits and The Hidden Gate','Two short stories · read them in the notes first');
notes([{h:'Pet Rabbits',src:'Original reading passage',p:'Rabbits are small animals with long ears and soft fur. Some rabbits live in fields. Others are pets that live in a hutch or a pen. Pet rabbits eat hay, leafy greens and a few carrots. Rabbits like to hop, dig and chew. Some gardeners do not like wild rabbits, because the rabbits nibble the plants in their gardens.'},
 {h:'The Hidden Gate',src:'Original reading passage',p:'Behind Omar’s school was an old gate covered in vines. Most children walked past it, because it looked dark and spooky. One day Omar pushed the gate open. Inside he found a quiet yard with tall sunflowers, a little pond and a wooden bench. On the bench sat a note: “Please water the flowers.” Omar smiled. Every day after school, he came back with a watering can. He told only his best friend about the yard.'}]);
const RD='Reading · Pet Rabbits', RG='Reading · The Hidden Gate';
mc('L25',RD,'What is “Pet Rabbits” mostly about?',['rabbits','cars','the sea'],0);
mc('L26',RD,'Where do pet rabbits live?',['in a nest in a tree','in a hutch or a pen','under the sea'],1);
[['Why do some gardeners not like wild rabbits?',['The rabbits nibble the plants in their gardens.','The rabbits have long ears.'],0,RD],
 ['What do pet rabbits eat?',['Hay, leafy greens and a few carrots.','Candy and cake.'],0,RD],
 ['Why did most children walk past the gate?',['It looked dark and spooky.','It was too small.'],0,RG],
 ['What did Omar find inside the gate?',['Tall sunflowers, a little pond and a wooden bench.','Cars and a big road.'],0,RG],
 ['What did the note on the bench say?',['Please water the flowers.','Keep out.'],0,RG],
 ['What did Omar do every day after school?',['He came back to water the flowers.','He stayed away from the gate.'],0,RG],
 ['Who did Omar tell about the yard?',['Only his best friend.','Everyone at school.'],0,RG]]
 .forEach(([q,o,a,src],i)=>mc('L27_'+i,src+' (say or write a full sentence)',q,o,a));

unit('hw2','Homework Packet 2','Sounds, meanings, sentences, endings, reading “Clouds”');
notes([{h:'Clouds',src:'Original reading passage',p:'Look up! Clouds are made of tiny drops of water and tiny bits of ice. They float high in the sky. The wind pushes clouds from place to place. Some clouds are white and puffy; others are dark and gray. When the drops in a cloud get big and heavy, they fall as rain. Not every cloud brings rain. If you watch a cloud for a while, you will see it move and change shape.'}]);
const H2='ELA Homework Packet 2';
[['Which letter does nest begin with?',['m','t','s','n'],3],
 ['Which word starts with the same sound as dog (the picture)?',['moon','door','plant','sock'],1],
 ['Which word ends with the same sound as web?',['bug','job','hat','van'],1],
 ['Which word rhymes with hen?',['pan','ten','hop','dot'],1],
 ['Which word has the same vowel sound as cape?',['cake','cap','cot','kit'],0],
 ['Which word has the same vowel sound as duck?',['dark','rock','mud','day'],2]]
 .forEach(([q,o,a],i)=>mc('P2a_'+i,H2+' p1 · Circle the best answer',q,o,a));
match('P2b',H2+' p2 · Draw a line to match the rhyming words',['cat','ring','bed','tuck'],['red','duck','hat','wing'],[2,3,0,1]);
match('P2c',H2+' p2 · Match words with the same meaning',['path','choose','brave'],['pick','bold','trail'],[2,0,1]);
match('P2d',H2+' p2 · Match words with opposite meanings',['early','push','start'],['finish','late','pull'],[1,2,0]);
[['May i hold the bag?',['May I hold the bag?','May I hold the bag'],0],
 ['My friend luis packed a snack.',['My friend Luis packed a snack.','M friend Luis packed a snack'],0]]
 .forEach(([q,o,a],i)=>mc('P2e_'+i,H2+' p3 · Rewrite each sentence with the capital letter it needs','Fix the capital letter (and keep the end mark): “'+q+'”',o,a));
[['The bag is on the floor',0],['Did you find the bag',1],['What a big bag',2]]
 .forEach(([q,a],i)=>mc('P2f_'+i,H2+' p3 · Write a period, question mark, or exclamation point',q+' ___',['.','?','!'],a));
fill('P2g',H2+' p3 · Use the words in the box to finish each sentence',['apples','heavier','packs'],[
 ['Luis ___ his lunch.','packs'],['He puts two ___ in his bag.','apples'],['The full bag is ___ than the empty one.','heavier']]);
[['coud','cloud','clowd',1],['fish','fisch','fihs',0],['gren','grean','green',2]]
 .forEach(([a,b,c,k],i)=>mc('P2h_'+i,H2+' p4 · Circle the word spelled correctly in each row','Circle the word spelled correctly.',[a,b,c],k));
mc('P2i',H2+' p4 · Write these words in ABC order','Put sun, leaf, bug in ABC order.',['bug, leaf, sun','sun, leaf, bug','leaf, bug, sun'],0);
fill('P2j',H2+' p4 · Add -s or -es / add -ing',['stars','dishes','looking','painting'],[
 ['star → ___','stars'],['dish → ___','dishes'],['look + ing = ___','looking'],['paint + ing = ___','painting']]);
[['What is “Clouds” mostly about?',['clouds','kites','cotton'],0],
 ['What pushes clouds across the sky?',['rain','ice','wind'],2],
 ['When do the drops in a cloud fall as rain?',['when they freeze','when they get big and heavy','when the wind stops'],1],
 ['Every cloud brings rain.',TF,1],
 ['A cloud can change shape.',TF,0],
 ['What are clouds made of?',['Tiny drops of water and tiny bits of ice.','Cotton and paper.'],0],
 ['What will you see if you watch a cloud for a while?',['It moves and changes shape.','It turns into a bird.'],0]]
 .forEach(([q,o,a],i)=>mc('P2k_'+i,H2+' · Reading “Clouds” (read it in the notes first)',q,o,a));

/* ---- Sentences: Dec 4 homework + classwork, plus original sentence practice (same skills as the published grammar sheets, new sentences) ---- */
const D4='Dec 4 homework', C4='Dec 4 classwork', K5J='Sentence practice · word order', K5F='Sentence practice · fragments', K5P='Sentence practice · end marks';
const PAIR='Circle the complete sentence.';
const ORD='Put the words in order. Begin with a capital letter and end with a period.';
const RIGHT='Circle the sentence with the correct word order.';
const SQE='Is it a statement (S), a question (Q), or an exclamation (E)?', SQEo=['S — statement','Q — question','E — exclamation'];
const END='Which end mark goes at the end?', ENDo=['.  period','?  question mark','!  exclamation mark'];
const FIX='Which one is written correctly? (capital letter and end mark)';
const CC='Does the word order make sense? Write C if the sentence is correct.', CCo=['C — correct','Needs fixing'];
const JUM='Put the words in the correct order.';
const SF='Sentence (S) or fragment (F)?', SFo=['S — sentence','F — fragment'];
unit('frag','Complete Sentences','Dec 4 homework p1 · sentence or fragment practice');
notes([{h:'What makes a sentence',src:'Dec 4 classwork · sentence practice',list:[
 'A sentence is a complete thought. It tells who or what, and what they do: Josh brushes his teeth.',
 'Words in a sentence must be in the right order. Not “has a hat Ben” but “Ben has a hat.”',
 'A sentence begins with a capital letter.',
 'A fragment is only part of a thought: “Played tennis.” Who played? Add who: “Mom and dad played tennis.”']}]);
mc('c1',D4+' p1',PAIR,['A small fish.','The fish swims.'],1);
mc('c2',D4+' p1',PAIR,['We see a bus.','see a bus'],0);
mc('c3',D4+' p1',PAIR,['on the bed','The dog is on the bed.'],1);
mc('c4',D4+' p1',PAIR,['has a yellow hat','Leo has a yellow hat.'],1);
mc('c5',D4+' p1',PAIR,['My sister sings.','my sister'],0);
fill('wb',D4+' p1',['a ball','runs','Lily'],[['Tom kicks ___.','a ball'],['The horse ___.','runs'],['___ has a doll.','Lily']]);
[['Ran to school.',1],['Leo ran to school.',0],['Ate the apple.',1],['My sister ate the apple.',0],['The red kite is flying.',0],['The red kite.',1],['Painted the fence.',1],['Dad painted the fence.',0],['Books on the shelf.',1],['The books on the shelf are new.',0]]
 .forEach(([t,a],i)=>mc('s'+(i+1),K5F,SF+' “'+t+'”',SFo,a));
unit('ordr','Word Order','Dec 4 homework p2 · Dec 4 classwork · word order practice');
notes([{h:'Words in the right order',src:'Dec 4 classwork',list:['Words in a sentence must be in the right order. Not “has a hat Ben” but “Ben has a hat.”','Start with who or what the sentence is about, then what they do.','Begin with a capital letter. End with a period.']}]);
order('o1',D4+' p2',ORD,['big','is','The','dog','.'],'The dog is big.');
order('o2',D4+' p2',ORD,['a','has','Lily','doll','.'],'Lily has a doll.');
order('o3',D4+' p2',ORD,['park','the','to','We','go','.'],'We go to the park.');
order('o4',D4+' p2',ORD,['on','sits','Dad','chair','the','.'],'Dad sits on the chair.');
order('o5',D4+' p2',ORD,['books','reads','Kim','.'],'Kim reads books.');
mc('r1',D4+' p2',RIGHT,['The sun shines.','shines sun The.'],0);
mc('r2',D4+' p2',RIGHT,['a eats pear Leo.','Leo eats a pear.'],1);
mc('w1',C4+' p1','Tap EVERY sentence with words in the right order.',['The dog is big.','hat a has Kim.','I see a bird.','mat on sat Tom.','We like to play.','red is bag the.','The sun is hot.','can run she.'],[0,2,4,6]);
order('w2',C4+' p1','Say these words in the right order.',['a','see','I','cat','.'],'I see a cat.');
order('w3',C4+' p2',ORD,['see','I','a','dog','.'],'I see a dog.');
order('w4',C4+' p2',ORD,['has','Mia','a','pen','.'],'Mia has a pen.');
order('w5',C4+' p2',ORD,['mat','on','the','cat','sat','.'],'The cat sat on the mat.');
order('w6',C4+' p2',ORD,['can','Ben','jump','.'],'Ben can jump.');
order('w7',C4+' p2',ORD,['is','the','big','pig','.'],'The pig is big.');
order('w8',C4+' p2',ORD,['like','we','milk','.'],'We like milk.');
[['The fish swims.',0],['a hat has Sam.',1],['We play tag.',0],['is red the ball.',1],['My cat is small.',0],['can I hop.',1]]
 .forEach(([t,a],i)=>mc('k'+(i+1),C4+' p3',CC+' “'+t+'”',CCo,a));
order('k7',C4+' p3','Rewrite it in the right order.',['a','hat','has','Sam','.'],'Sam has a hat.');
order('k8',C4+' p3','Rewrite it in the right order.',['is','red','the','ball','.'],'The ball is red.');
order('k9',C4+' p3','Rewrite it in the right order.',['can','I','hop','.'],'I can hop.');
mc('u1',C4+' p4',RIGHT,['The bird flies.','flies bird the.'],0);
mc('u2',C4+' p4',RIGHT,['a book I have.','I have a book.'],1);
mc('u3',C4+' p4',RIGHT,['We see a dog.','dog a see we.'],0);
order('u4',C4+' p4','Unscramble the words.',['the','is','sky','blue','.'],'The sky is blue.');
order('u5',C4+' p4','Unscramble the words.',['likes','Kim','to','read','.'],'Kim likes to read.');
order('u6',C4+' p4','Unscramble the words.',['on','the','sits','cat','rug','.'],'The cat sits on the rug.');
order('j1',K5J+' 1',JUM,['under','cat','is','bed.','the','The'],'The cat is under the bed.');
order('j2',K5J+' 1',JUM,['the','toys','put','your','Please','away.'],'Please put your toys away.');
order('j3',K5J+' 1',JUM,['some','I','for','lunch.','rice','want'],'I want some rice for lunch.');
order('j4',K5J+' 1',JUM,['lives','farm.','Sam','on','a'],'Sam lives on a farm.');
order('j5',K5J+' 1',JUM,['reads','girl','The','book.','a'],'The girl reads a book.');
order('j6',K5J+' 1',JUM,['swim','pool.','the','in','kids','The'],'The kids swim in the pool.');
order('j7',K5J+' 2',JUM,['bus.','Ali','waiting','the','for','is'],'Ali is waiting for the bus.');
order('j8',K5J+' 2',JUM,['Nora','more','juice.','wants'],'Nora wants more juice.');
order('j9',K5J+' 2',JUM,['boys','ball.','play','with','the','The'],'The boys play with the ball.');
order('j10',K5J+' 2',JUM,['likes','cat','fish.','her','The'],'The cat likes her fish.');
order('j11',K5J+' 2',JUM,['and','Mia','Zara','to','park.','like','visit','the'],'Mia and Zara like to visit the park.',0,['Zara and Mia like to visit the park.']);
order('j12',K5J+' 2',JUM,['night.','teeth','I','my','brush','every'],'I brush my teeth every night.');
unit('endm','End Marks: . ? !','Dec 4 homework p3–p4 · end mark practice');
notes([{h:'Three end marks',src:'Dec 4 homework · end mark practice',list:[
 'Period ( . ) ends a statement, a telling sentence: My cat is soft.',
 'Question mark ( ? ) ends a question, an asking sentence: What is your name?',
 'Exclamation mark ( ! ) ends an exclamation, a sentence with strong feeling: Wow, the snow is deep!',
 'S = statement, Q = question, E = exclamation.']}]);
[['Is this your bag?',1],['My cat is soft.',0],['Wow, the snow is deep!',2],['We ride the bus.',0],['Hooray, I got a star!',2],['What is your name?',1]]
 .forEach(([t,a],i)=>mc('q'+(i+1),D4+' p3',SQE+' “'+t+'”',SQEo,a));
[['The apple is red',0],['Wow, the tower is tall',2],['Can you help me',1],['I like to read',0],['What is in the box',1],['Hooray, we won the game',2]]
 .forEach(([t,a],i)=>mc('e'+(i+1),D4+' p3',END+' “'+t+' ___”',ENDo,a));
mc('f1',D4+' p4',FIX+' “the bird has a nest”',['The bird has a nest.','the bird has a nest.','The bird has a nest?'],0);
mc('f2',D4+' p4',FIX+' “what is in your bag”',['What is in your bag.','What is in your bag?','what is in your bag?'],1);
mc('f3',D4+' p4',FIX+' “wow, the dog is fast”',['wow, the dog is fast!','Wow, the dog is fast?','Wow, the dog is fast!'],2);
mc('f4',D4+' p4',FIX+' “my dad likes to cook”',['My dad likes to cook.','my dad likes to cook.','My dad likes to cook?'],0);
mc('f5',D4+' p4',FIX+' “will you play with me”',['Will you play with me.','Will you play with me?','will you play with me?'],1);
[['Where is my hat',1],['Lily has a red bike',0],['Close the door, please',0],['Wow, that cake is huge',2],['The dog sleeps on the mat',0],['Can we go to the park',1],['Look out, the floor is wet',2],['Hand me the blue crayon',0]]
 .forEach(([t,a],i)=>mc('p'+(i+1),K5P+' 1',END+' “'+t+' ___”',ENDo,a));
[['Wash your hands before lunch',0],['Do you have my book',1],['This is the best day ever',2],['Omar and Lily walk to school',0],['What time does the bus come',1],['The baby is sleeping in her bed',0],['I love this song so much',2],['Put the lid on the box',0]]
 .forEach(([t,a],i)=>mc('pp'+(i+1),K5P+' 2',END+' “'+t+' ___”',ENDo,a));

unit('doodle','Reading: Mo and Lulu Find a Warm Spot','A short story · read it in the notes first');
notes([{h:'Mo and Lulu Find a Warm Spot',src:'Original reading passage',p:'Mo and Lulu are two little squirrels. Winter is coming, and the wind is icy. Their tree hole is cold and wet. “We need a warm place to sleep,” says Lulu. They hop across the yard to a garden shed and slip under the door. Inside is a basket full of old wool socks. “Perfect!” says Mo. The squirrels curl up in the socks and fall fast asleep.'}]);
const DD='Reading · Mo and Lulu';
mc('d1',DD,'Who are Mo and Lulu?',['Mo and Lulu are squirrels.','Mo and Lulu are mice.','Mo and Lulu are birds.','Mo and Lulu are cats.'],0);
mc('d2',DD,'Why do Mo and Lulu look for a new place?',['They are hungry.','Their tree hole is cold and wet.','They want to play a game.','None of the above.'],1);
mc('d3',DD,'Where do Mo and Lulu sleep at the end?',['In a bird’s nest.','In a doghouse.','In a basket of wool socks.','In a flower pot.'],2);

/* ===================== MATHS (original review sets: the same kinds of questions as the class tests, new numbers and stories) =====================
   Level: Grade 1 Singapore-style — add/subtract within 20, number bonds to 10 and 20, number words, ordinals, shapes, measuring with units.
   Picture-only questions (count triangles, rods, balance) stay on paper. */
subject('mth','Maths','A','mth','Adding and taking away to 20, stacked 2- and 3-digit sums, number words, order, shapes.');
unit('t16','Maths Review B · Units 1–6','Number words, number bonds, order, adding and taking away to 20');
const TB='Maths Review B';
mc('b1',TB,'Which number is spelled “six”?',['9','6','16','5'],1);
mc('b2',TB,'Which numbers make 10?',['4 and 5','7 and 3','6 and 3','2 and 7'],1);
mc('b3',TB,'In a line from left to right: Ben, Zoe, Raj, Lily. Who is 3rd from the right?',['Ben','Zoe','Raj','Lily'],1);
mc('b4',TB,'4 more than 11 is ___.',['14','15','16','17'],1);
mc('b5',TB,'18 − 4 = ___',['13','14','15','12'],1);
mc('b6',TB,'6 + 8 = ___',['12','13','14','15'],2);
mc('b7',TB,'7 and ___ make 20.',['13','12','14','11'],0);
mc('b8',TB,'16 − 7 = ___',['7','8','9','10'],2);
mc('b9',TB,'Omar has 14 stickers. He gives away 6 stickers. How many stickers does he have left?',['7','8','9','6'],1);
mc('b10',TB,'There are 9 kites. Mia makes 3 more. How many kites are there altogether?',['11','12','13','14'],1);
unit('t110','Maths Review A · Units 1–10','Plus or minus, adding, counting back, order, shapes');
const TA='Maths Review A', SIGN='Write + or − in the circle.';
mc('a1',TA,SIGN+' 14 ◯ 7 = 7',['+','−'],1);
mc('a2',TA,SIGN+' 11 ◯ 4 = 15',['+','−'],0);
mc('a3',TA,SIGN+' 16 ◯ 8 = 8',['+','−'],1);
mc('a4',TA,SIGN+' 17 ◯ 3 = 20',['+','−'],0);
num('a5',TA,'7 + 8 = ___',15);
num('a6',TA,'9 + 7 = ___',16);
mc('a7',TA,'There are 5 apples in a row. Which apple is 5th from the left?',['The apple at the far right','The apple at the far left','The middle apple'],0);
num('a8',TA,'Count backwards by 2: ___, 16, 14 … What number comes first?',18);
num('a9',TA,'Count backwards by 2: 16, 14, ___, 10 … What is the missing number?',12);
num('a10',TA,'Count backwards by 2: 10, ___, 6 … What is the missing number?',8);
num('a11',TA,'14 − 8 = ___',6);
mc('a12',TA,'Which shape has 4 corners and 4 sides the same length?',['triangle','square','circle','oval'],1);
unit('shp','Shapes','Flat shapes and solids, with pictures: names, sides, corners, roll or slide, patterns, groups');
/* [[name]] draws a shape picture (index.html SHAPES): circ sq rect tri pent hex oct plus sphere cube cyl cone box. [[name:s]] small, [[name:l]] large. */
notes([{h:'Flat shapes',src:'Shapes practice',list:['[[circ]] circle: round, 0 sides, 0 corners','[[tri]] triangle: 3 sides, 3 corners','[[sq]] square: 4 sides all the same, 4 corners','[[rect]] rectangle: 4 sides (2 long, 2 short), 4 corners','[[pent]] pentagon: 5 sides, 5 corners','[[hex]] hexagon: 6 sides, 6 corners','[[oct]] octagon: 8 sides, 8 corners (a stop sign)']},
 {h:'Solid shapes',src:'Shapes practice',list:['[[sphere]] sphere: a ball. It rolls. No flat faces','[[cube]] cube: a dice. 6 flat square faces. It slides and stacks','[[box]] rectangular prism: a cereal box. 6 flat faces. It slides and stacks','[[cyl]] cylinder: a can. 2 flat circle faces. It rolls, slides and stacks','[[cone]] cone: an ice-cream cone or party hat. 1 flat circle face and a point']},
 {h:'Roll, slide, stack',src:'Shapes practice',list:['ROLL: needs a curved side → [[sphere]] [[cyl]] [[cone]]','SLIDE: needs a flat face → [[cube]] [[box]] [[cyl]]','STACK: put things on a flat face → [[cube]] [[box]] [[cyl]]']}]);
const SH='Shapes practice';
mc('h1',SH,'Which solid can roll and has NO flat faces?',['[[cube]] cube','[[cyl]] cylinder','[[sphere]] sphere','[[box]] box'],2);
mc('h2',SH,'[[tri:l]] How many sides does this triangle have?',['2','3','4','5'],1);
mc('h3',SH,'[[sq:l]] How many corners does this square have?',['3','4','5','6'],1);
mc('h4',SH,'Which shape has no sides and no corners?',['[[circ]] circle','[[sq]] square','[[tri]] triangle','[[hex]] hexagon'],0);
mc('h5',SH,'[[hex:l]] This is a hexagon. How many sides does it have?',['4','5','6','8'],2);
mc('h6',SH,'Which shape has 4 sides, 2 long and 2 short?',['[[sq]] square','[[rect]] rectangle','[[tri]] triangle','[[circ]] circle'],1);
mc('h7',SH,'Which flat shape is a slice of pizza most like?',['[[circ]] circle','[[sq]] square','[[tri]] triangle','[[rect]] rectangle'],2);
mc('h8',SH,'A door is shaped most like a ___.',['[[circ]] circle','[[rect]] rectangle','[[tri]] triangle','[[hex]] hexagon'],1);
mc('h9',SH,'Which solid shape is a can of soup?',['[[cone]] cone','[[cube]] cube','[[cyl]] cylinder','[[sphere]] sphere'],2);
mc('h10',SH,'Which solid shape is a dice?',['[[cube]] cube','[[cone]] cone','[[sphere]] sphere','[[cyl]] cylinder'],0);
mc('h11',SH,'Which solid shape is an ice-cream cone?',['[[cyl]] cylinder','[[cone]] cone','[[cube]] cube','[[sphere]] sphere'],1);
mc('h12',SH,'[[cube:l]] How many flat faces does a cube have?',['4','5','6','8'],2);
mc('h13',SH,'Which solid can roll AND stack?',['[[sphere]] sphere','[[cyl]] cylinder','[[cube]] cube','[[cone]] cone'],1);
mc('h14',SH,'Tap ALL the shapes with 4 corners.',['[[sq]] square','[[tri]] triangle','[[rect]] rectangle','[[circ]] circle'],[0,2]);
mc('h15',SH,'Tap ALL the solids that can roll.',['[[sphere]] sphere','[[cube]] cube','[[cyl]] cylinder','[[box]] box'],[0,2]);
mc('h16',SH,'[[tri]][[tri]] 2 triangles put together can make a ___.',['[[circ]] circle','[[sq]] square','[[hex]] hexagon','[[cone]] cone'],1);
mc('h17',SH,'Which one can SLIDE? (It has a flat face.)',['[[sphere]] a ball','[[box]] a book','[[sphere:s]] a marble','[[sphere]] an orange'],1);
mc('h18',SH,'Tap ALL the things that can slide.',['[[box]] a cereal box','[[sphere]] a ball','[[cube]] a dice','[[sphere:s]] an orange'],[0,2]);
mc('h19',SH,'[[cyl:l]] Which part of this can do we stack another can on?',['the curved side','the flat circle at the end','the edge'],1);
mc('h20',SH,'Which one has ONLY flat faces?',['[[cyl]] a can','[[cone]] a cone','[[box]] a shoe box','[[sphere]] a ball'],2);
mc('h21',SH,'[[oct:l]] A stop sign has this shape. How many corners does it have?',['6','7','8','10'],2);
mc('h22',SH,'[[plus:l]] Count every side of this shape. How many sides?',['4','8','12','16'],2);
mc('h23',SH,'What comes next? [[cube]] [[cyl]] [[cone]] [[cube]] [[cyl]] [[cone]] [[cube]] [[cyl]] ___',['[[cube]]','[[cyl]]','[[cone]]','[[sphere]]'],2);
mc('h24',SH,'What comes next? [[sphere:l]] [[sphere:s]] [[cube]] [[sphere:l]] [[sphere:s]] [[cube]] [[sphere:l]] ___',['[[sphere:l]] big ball','[[sphere:s]] small ball','[[cube]] box'],1);
mc('h25',SH,'Which shape belongs in this group? [[rect]] [[rect:s]] [[rect:l]] [[rect]]',['[[circ]]','[[hex]]','[[rect]]','[[tri]]'],2);
mc('h26',SH,'Group by shape. How many groups? [[circ]] [[sq]] [[tri]] [[circ:s]] [[tri:l]] [[sq:s]] [[circ:l]] [[tri:s]] [[tri]]',['2','3','4','9'],1);
mc('h27',SH,'How many triangles? [[circ]] [[sq]] [[tri]] [[circ:s]] [[tri:l]] [[sq:s]] [[circ:l]] [[tri:s]] [[tri]]',['2','3','4','9'],2);
mc('h28',SH,'Which shape has MORE sides and corners?',['[[pent:l]] pentagon','[[hex:l]] hexagon','they are the same'],1);
mc('h29',SH,'What is the name of this shape? [[tri:l]]',['circle','square','triangle','rectangle'],2);
mc('h30',SH,'What is the name of this shape? [[rect:l]]',['square','rectangle','triangle','hexagon'],1);
mc('h31',SH,'What is the name of this shape? [[hex:l]]',['pentagon','octagon','hexagon','circle'],2);
mc('h32',SH,'What is the name of this solid? [[cyl:l]]',['cone','cylinder','cube','sphere'],1);
mc('h33',SH,'What is the name of this solid? [[cone:l]]',['cone','triangle','cylinder','cube'],0);
mc('h34',SH,'What is the name of this solid? [[cube:l]]',['square','box','cube','sphere'],2);
mc('h35',SH,'Tap the SQUARE.',['[[rect]]','[[sq]]','[[tri]]','[[circ]]'],1);
mc('h36',SH,'Tap the PENTAGON.',['[[hex]]','[[oct]]','[[pent]]','[[sq]]'],2);
mc('h37',SH,'Which is the smallest square?',['[[sq]]','[[sq:l]]','[[sq:s]]'],2);
mc('h38',SH,'Count the circles. [[circ]] [[sq]] [[circ:s]] [[tri]] [[sq:s]] [[circ:l]] [[tri]] [[sq]]',['1','2','3','4'],2);
match('hm1',SH+' · draw lines',['squares','triangles','circles','rectangles'],['[[circ]] [[circ:s]] [[circ:l]]','[[sq]] [[sq:s]] [[sq:l]]','[[rect]] [[rect:s]] [[rect:l]]','[[tri]] [[tri:s]] [[tri:l]]'],[1,3,0,2]);
match('hm2',SH+' · draw lines',['[[sphere]] sphere','[[cube]] cube','[[cyl]] cylinder','[[cone]] cone'],['a party hat','a can of soup','a ball','a dice'],[2,3,1,0]);
match('hm3',SH+' · draw lines',['[[tri]]','[[sq]]','[[pent]]','[[hex]]','[[oct]]'],['8 sides','5 sides','3 sides','6 sides','4 sides'],[2,4,1,3,0]);
match('hm4',SH+' · draw lines',['circle','rectangle','hexagon','cone','cylinder'],['[[cyl]]','[[hex]]','[[circ]]','[[cone]]','[[rect]]'],[2,4,1,3,0]);
/* ---- Stacked (column) adding and taking away: 2- and 3-digit, with and without carrying / borrowing.
   v 'col:A+B' / 'col:A-B' draws the numbers stacked, ones under ones. ---- */
function col(id,src,a,op,b){const ans=op==='+'?a+b:a-b;num(id,src,(op==='+'?'Add':'Subtract')+'. Start with the ones.',ans,0,'col:'+a+op+b)}
unit('cola','Stacked Adding','2-digit and 3-digit, no carrying, carrying, answers over 1000');
notes([{h:'Adding in columns',src:'Stacked practice',ol:1,list:['Write the numbers one under the other: ones under ones, tens under tens, hundreds under hundreds.','Add the ONES first.','If the ones make 10 or more, write the ones digit and carry 1 to the top of the tens.','Add the TENS (and the carried 1). Carry again if you make 10 or more.','Add the HUNDREDS.']}]);
const CA0='Stacked adding · 2-digit, no carrying',CA1='Stacked adding · 2-digit, carrying',CA2='Stacked adding · 3-digit, no carrying',CA3='Stacked adding · 3-digit, carrying';
[[23,14],[41,35],[52,26],[30,47],[64,25],[12,73]].forEach(([a,b],i)=>col('ca0_'+i,CA0,a,'+',b));
[[27,15],[38,46],[19,24],[56,37],[48,48],[65,29],[74,18]].forEach(([a,b],i)=>col('ca1_'+i,CA1,a,'+',b));
[[123,245],[312,406],[251,134],[420,365],[603,192]].forEach(([a,b],i)=>col('ca2_'+i,CA2,a,'+',b));
[[146,237],[258,315],[364,182],[275,148],[189,456],[367,265],[499,301]].forEach(([a,b],i)=>col('ca3_'+i,CA3,a,'+',b));
const CA4='Stacked adding · 3-digit, answer over 1000';
[[684,527],[758,469],[905,316],[639,872],[547,694],[818,295],[763,580],[996,409]].forEach(([a,b],i)=>col('ca4_'+i,CA4,a,'+',b));
match('cam1','Stacked adding · draw lines',['34 + 25','46 + 38','123 + 245','275 + 148'],['423','84','59','368'],[2,1,3,0]);
match('cam2','Stacked adding · draw lines',['57 + 26','312 + 406','684 + 527','189 + 456'],['645','1211','718','83'],[3,2,1,0]);
num('caw1','Stacked adding · story',  'A farm has 46 hens and 38 ducks. How many birds in all?',84);
num('caw2','Stacked adding · story',  'Ali read 125 pages last week and 143 pages this week. How many pages in all?',268);
num('caw3','Stacked adding · story',  'A school has 238 boys and 247 girls. How many children in all?',485);
unit('cols','Stacked Taking Away','2-digit and 3-digit, no borrowing and borrowing');
notes([{h:'Taking away in columns',src:'Stacked practice',ol:1,list:['Put the BIGGER number on top. Ones under ones, tens under tens.','Take away the ONES first.','If the top ones digit is too small, borrow: take 1 ten from the tens, and the ones get 10 more.','Take away the TENS (one less if you borrowed).','Take away the HUNDREDS. Check: answer + bottom number = top number.']}]);
const CS0='Stacked taking away · 2-digit, no borrowing',CS1='Stacked taking away · 2-digit, borrowing',CS2='Stacked taking away · 3-digit, no borrowing',CS3='Stacked taking away · 3-digit, borrowing';
[[48,23],[67,35],[59,14],[86,52],[75,40],[98,61]].forEach(([a,b],i)=>col('cs0_'+i,CS0,a,'-',b));
[[42,17],[53,28],[61,34],[80,46],[72,39],[94,58],[35,19]].forEach(([a,b],i)=>col('cs1_'+i,CS1,a,'-',b));
[[586,243],[749,326],[658,407],[975,512],[867,135]].forEach(([a,b],i)=>col('cs2_'+i,CS2,a,'-',b));
[[352,127],[641,258],[523,186],[714,365],[400,152],[306,149],[832,475]].forEach(([a,b],i)=>col('cs3_'+i,CS3,a,'-',b));
match('csm1','Stacked taking away · draw lines',['67 − 35','53 − 28','749 − 326','400 − 152'],['248','423','25','32'],[3,2,1,0]);
match('csm2','Stacked taking away · draw lines',['86 − 52','72 − 39','975 − 512','523 − 186'],['337','463','34','33'],[2,3,1,0]);
num('csw1','Stacked taking away · story','There were 62 balloons. 27 popped. How many are left?',35);
num('csw2','Stacked taking away · story','A shop had 458 apples and sold 235. How many are left?',223);
num('csw3','Stacked taking away · story','A book has 320 pages. Zara has read 165. How many pages are left?',155);
unit('fact','Fact Practice','More of the same kinds of questions, new numbers');
const FP='Practice (light twist)';
mc('x1',FP,'Which number is spelled “nine”?',['6','7','9','19'],2);
mc('x2',FP,'Which number is spelled “eight”?',['3','8','6','18'],1);
mc('x3',FP,'Which numbers make 10?',['7 and 3','7 and 2','5 and 4','6 and 3'],0);
mc('x4',FP,'Which numbers make 10?',['4 and 5','8 and 1','2 and 8','3 and 6'],2);
num('x5',FP,'3 more than 14 is ___.',17);
num('x6',FP,'2 more than 12 is ___.',14);
num('x7',FP,'19 − 4 = ___',15);
num('x8',FP,'18 − 3 = ___',15);
num('x9',FP,'16 − 7 = ___',9);
num('x10',FP,'Sam has 14 stickers. He gives away 6. How many are left?',8);
num('x11',FP,'7 + 8 = ___',15);
num('x12',FP,'6 + 7 = ___',13);
num('x13',FP,'4 and ___ make 10.',6);
num('x14',FP,'8 and ___ make 20.',12);
match('xm1',FP+' · draw lines',['seven','twelve','fifteen','nine','twenty'],['20','9','7','15','12'],[2,4,3,1,0]);
match('xm2',FP+' · draw lines',['6 + 4','9 + 11','19 − 3','5 + 9','17 − 8'],['14','9','10','16','20'],[2,4,3,0,1]);

/* ===================== SPELLING — words from the class pages =====================
   [word, kid, sentence]. */
SB.words=[
 ['and','A','We grow plants and raise animals.'],['animals','A','A farm is a place where people raise animals.'],['plants','A','Apples and corn come from plants.'],
 ['country','A','Michigan is a state, not a country.'],['dinner','A','We eat dinner in the evening.'],['neck','A','Arms, shoulders and the neck are parts of our body.'],
 ['hand','A',''],['knee','A',''],['ankle','A',''],['finger','A',''],['not','A','We should not talk when eating.'],['when','A','We should not talk when eating.'],
 ['eating','A','We should not talk when eating.'],['Michigan','A','Michigan is a state.'],['airplane','A','An airplane travels in the air.'],['my','A','My family helps me learn and grow.'],
 ['bus','A','A bus is a kind of transportation.'],['bald eagle','A','The bald eagle is a U.S. symbol.'],['leader','A','A leader helps a group make plans.'],
 ['teacher','A','A teacher helps children learn in class.'],['mayor','A','A mayor helps run a city.'],['governor','A','A governor helps run a state.'],
 ['President','A','The President helps lead our country.'],['sweater','A',''],['they','A',''],['sick','A',''],['place','A','A farm is a place where people grow crops.'],
 ['people','A','People must follow laws.'],['grow','A','A farm is a place where people grow crops.'],['raise','A','A place where people grow crops or raise animals.'],
 ['put','A','Put the garbage in the bin.'],['garbage','A','Put the garbage in the bin.'],['celebrate','A','We celebrate when we do something special for a holiday.'],
 ['group','A','A class is a group.'],['street','A','Kim lives on Pine Street.'],['library','A',''],['classroom','A',''],['breakfast','A','We eat breakfast in the morning.'],
 ['smell','A','We use our nose to smell.'],['fruit','A','The apple on the plant is the fruit.'],['cheese','A',''],
 ['Quran','A','The Quran cannot be touched without wudu.'],['body','A','Wudu cleans our body.'],['believe','A','The people of Thamud did not believe.'],
 ['killed','A','They killed the she-camel.'],['miracle','A','The she-camel was a miracle of Allah.'],['hurt','A','Do not hurt the she-camel.'],
 ['heavier','A','The full bag is heavier than the empty one.'],['painting','A','She is painting a cloud.'],['clouds','A','Wind moves clouds across the sky.'],['ice','A','Clouds are made of water and ice.'],
 ['special','A','This garden is special.'],['garden','A','Omar found a hidden garden.'],['bigger','A','That box is bigger than this one.'],['books','A','We put four books on the shelf.'],['Tuesday','A','Our trip starts on Tuesday.'],['vegetables','A','Rabbits eat vegetables.'],['grass','A','Rabbits eat grass.'],['flowers','A','Sophia saw flowers of all colors.'],
 ['liar','A','They called him a liar.'],['castles','A','Thamud had castles.'],['sounds','A','The punishment was a loud sound.'],['enter','A','Do not enter without permission.'],['should','A','We should remember the blessings of Allah.']
];

/* ===================== PARENT PLAN (this week) ===================== */
/* ---- pictures on the class Social Studies questions (same ids, same answers) ---- */
(function(){const ss=SB.subjects.find(x=>x.id==='ss');const PW={lake:'lake',river:'river',mountain:'mountain',ocean:'ocean',globe:'globe',island:'island',hill:'hill',plain:'plain',farm:'farm',city:'city',town:'town'};
 const PQ={b5:'map_na',b6:'map_na',e5:'map_na',e6:'map_na',b1:'map_na',c7:'map_na',e7:'map_na',h8:'map_na',f23:'flag',g15:'flag',h14:'flag',h39:'flag',h34:'map_town',b3:'ocean',c10:'ocean',h33:'river'};
 ss.units.forEach(u=>{if(u.id==='ss.wil'||u.id==='ss.mpic')return;u.items.forEach(i=>{const k=i.id.split('.').pop();if(PQ[k])i.q='[['+PQ[k]+']] '+i.q;
   const m=i.q.match(/^Which one goes with “(.+)”\?$/);if(m&&PW[m[1].toLowerCase()])i.q='[['+PW[m[1].toLowerCase()]+':l]] '+i.q});
  (u.match||[]).forEach(g=>{g.words=g.words.map(w=>PW[w.toLowerCase()]?'[['+PW[w.toLowerCase()]+']] '+w:w)})})})();
SB.plan=[];   /* weekly plan stays in the family's own notes, not in the shared app */
})();

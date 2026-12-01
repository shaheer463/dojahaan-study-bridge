/* DoJahaan Study Bridge — CONTENT ONLY.
   Claude reads homework photos and adds content here. The app (index.html) never needs rebuilding.
   RULES: only what is on the pages, in the teacher's format. Every question has ONE clear right answer —
   a "Name one…/Write one…" question becomes choices with one right option (no open answers a child can't check).
   m: 1 = wrong on paper (starts on the practice list), 2 = left blank / not done, 0 = right on paper.
   match(...) also shows as a "Draw lines" page, exactly as on paper.
   Teacher marks on a page (red circles, red written answers) are the answer key.
   To add a subject later (Maths): subject(...), then unit(...), then mc/fill/match/oral. */
(function(){
const SB = window.SB = {
  kids:[{id:'A',name:'Child A',grade:'Grade 1'},{id:'B',name:'Child B',grade:'pages not uploaded yet'}],
  quranUrl:'https://shaheer463.github.io/dojahaan-hifz-bridge/',
  updated:'Dec 1, 2026',
  subjects:[], words:[], plan:[]
};
let S=null, U=null;
function subject(id,name,kid,color,blurb){S={id,name,kid,color,blurb,units:[]};SB.subjects.push(S)}
function unit(id,title,sub){U={id:S.id+'.'+id,title,sub,items:[]};S.units.push(U)}
const add=o=>U.items.push(o);
function mc(id,src,q,o,a,m=0,v=''){add({id,src,q,o,a,m,v,t:Array.isArray(a)?'multi':'mc'})}
function oral(id,src,q,ans,m=0,v=''){add({id,src,q,ans,m,v,t:'oral'})}
function match(id,src,words,clues,ans,m=[]){(U.match=U.match||[]).push({id,src,words,clues,ans});words.forEach((w,i)=>add({id:id+'_'+i,src,q:'Which one goes with “'+w+'”?',o:clues,a:ans[i],m:m[i]||0,v:'',t:'mc'}))}
function fill(id,src,bank,rows,m=[]){rows.forEach(([s,w],i)=>add({id:id+'_'+i,src,q:s,o:bank,a:bank.indexOf(w),m:m[i]||0,v:'',t:'mc',bank:true}))}
const TF=['True','False'];

/* ===================== SOCIAL STUDIES · Child A ===================== */
subject('ss','Social Studies','A','ss','Families, maps, land and water, good citizens.');

unit('u1','Unit 1','Families · Getting around · Then and now');
match('v1','SS Vocab Unit 1',['family','celebrate','holiday','transportation','address','rules'],['A special day.','Ways to move from place to place.','People who care for one another.','Directions for what to do.','The number and street name of a place.','To do something special for a happy event.'],[2,5,0,1,4,3],[2,2,2,2,2,2]);
fill('v2','SS Vocab Unit 1',['chart','solve','problem','family','holiday','transportation'],[['I use a ___ to find information in rows.','chart'],['We take a bus. A bus is a kind of ___.','transportation'],['A ___ is something we need to work out.','problem'],['I ___ a problem when I find an answer.','solve'],['My ___ helps me learn and grow.','family'],['A ___ is a special day.','holiday']],[2,2,2,2,2,2]);
const U1='Unit 1 classwork';
mc('a1',U1+' p1','How do family members show care?',['Help each other','Hide each other’s things'],0);
mc('a2',U1+' p1','Which event might a family celebrate?',['A broken pencil','A birthday'],1);
mc('a3',U1+' p1','Which one is a kind of home?',['An apartment','A train'],0);
match('a4',U1+' p1',['Holiday','Family reunion','Family rule'],['A direction to follow at home','A special day','A time for relatives to get together'],[1,2,0],[1,1,1]);
mc('a5',U1+' p1','Name one special time a family might celebrate.',['A birthday','A red light','A map key'],0,2);
mc('a6',U1+' p3','Which vehicle travels on tracks?',['A boat','A train'],1);
mc('a7',U1+' p3','Which tool helped people wash clothes long ago?',['A washboard','A telephone'],0);
mc('a8',U1+' p3','Which invention did Thomas Edison help develop?',['A light bulb','An airplane'],0);
['bus','boat','airplane'].forEach((w,i)=>mc('a9'+i,U1+' p3',`Where does a ${w} travel?`,['Land','Water','Air'],i));
mc('a10',U1+' p3','In 24 Oak Street, which part is the building number?',['24','Oak Street'],0,1);

unit('u2a','Unit 2 · Part 1','Community · state · country · continent');
match('v3','SS Vocab Unit 2',['community','city','neighbor','farm','state','country'],['A person who lives near you.','A part of a country.','A place where people live, work, and play.','A place where people grow crops or raise animals.','A land and the people who live there.','A big community.'],[2,5,0,3,1,4],[2,2,2,2,2,2]);
fill('v4','SS Vocab Unit 2',['map','ocean','continent','weather','globe','season'],[['A ___ is a round model of Earth.','globe'],['A ___ shows where places are.','map'],['North America is a ___.','continent'],['An ___ is a large body of water.','ocean'],['The ___ tells us how things are outside.','weather'],['Winter is a ___.','season']],[2,2,2,2,2,2]);
const U2='Unit 2 classwork';
mc('b1',U2+' p5','Which continent includes the United States?',['Africa','North America'],1);
mc('b2',U2+' p5','Which is a wide area of flat land?',['A plain','A mountain'],0);
mc('b3',U2+' p5','Is an ocean land or water?',['Water','Land'],0);
mc('b4',U2+' p5','Earth has ___ continents.',['7','50'],0);
const L3='Our Country and Its Neighbors';
mc('b5',L3,'Which country is above the United States?',['Canada','Mexico'],0,2);
mc('b6',L3,'Which country is below the United States?',['Canada','Mexico'],1,1);
match('b7','Where Do You Live? Q7',['State','Country','Continent','Planet'],['Earth','North America','Michigan','United States'],[2,3,1,0],[2,2,2,2]);
mc('b8','Where Do You Live? Q8','Name or write your community.',['Michigan','My town','North America'],1,2);

unit('u2b','Unit 2 · Part 2','Land · water · map key · seasons · resources');
match('v5','SS Vocab Unit 2 (Land, Water)',['lake','river','plain','hill','mountain','map key'],['A wide area of flat land.','Water that flows across land.','Very high land.','Water with land all around it.','A guide to the symbols on a map.','Land that rises above the land around it.'],[3,1,0,5,2,4],[2,2,2,2,2,2]);
fill('v6','SS Vocab Unit 2 (Land, Water)',['symbols','resources','water','oil','plants','reuse'],[['The small pictures on a map are ___.','symbols'],['Air and water are natural ___.','resources'],['We drink ___ when we feel thirsty.','water'],['Apples and corn come from ___.','plants'],['People use ___ to make gasoline.','oil'],['When I use my bag again, I ___ it.','reuse']],[2,2,2,2,2,2]);
mc('b9','Look at the Land','Which kind of land is flat?',['Plain','Mountain'],0);
mc('b10','Look at the Land','Which is usually higher?',['Hill','Mountain'],1);
mc('b11','Look at the Land','Write the name of one kind of land.',['Lake','Mountain','River'],1,1);
mc('b12','Using a Map Key','What does the barn symbol mean?',['Farm','Tree'],0);
mc('b13','The Four Seasons','Which season is often the coldest?',['Summer','Winter'],1);
mc('b14','Get Ready for the Weather','What helps you stay dry in the rain?',['Umbrella','Sandals'],0);
mc('b15','Get Ready for the Weather','What helps you plan what to wear?',['Weather','Map key'],0);
mc('b16','Resources from the Ground','Where do coal and oil come from?',['Under the ground','The sky'],0);
mc('b17','Resources from the Ground','What is used to make gasoline?',['Leaves','Oil'],1);
mc('b18','Resources from the Ground','Name one resource found under the ground.',['Coal','Air','Trees'],0);
mc('b19','Take Care of Our World','Which action saves water?',['Turn off the tap','Leave the tap on'],0);
mc('b20','Take Care of Our World','Which action helps keep land clean?',['Drop litter','Pick up litter'],1);

unit('u2t','Unit 2 · Review & Test','Unit Review · Review Practice 2 · Unit Test');
const UR='Unit 2 Review';
mc('c1',UR+' p1','Who is a neighbor?',['A person who lives nearby','A kind of map'],0);
mc('c2',UR+' p1','Which shows what a place looks like from above?',['A map','A lunch box'],0);
mc('c3',UR+' p1','Name a place in your community.',['Michigan','A park','A continent'],1,1);
mc('c4',UR+' p2','How many states are in the United States?',['7','50'],1,1);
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
mc('d1',RP+' p1','Jay lives next door to Ana. What is Jay to Ana?',['A neighbor','A state'],0,2);
fill('d2',RP+' p1',['state','country','50'],[['Michigan is a ___.','state'],['The United States is a ___.','country'],['The United States has ___ states.','50']],[2,2,2]);
match('d3',RP+' p2',['Country','Continent','Planet'],['Earth','United States','North America'],[1,2,0],[2,2,2]);
mc('d4',RP+' p2','Which two countries are next to the United States?',['Canada and Mexico','France and Spain'],0,2);
mc('d5',RP+' p2','Earth has ___ continents.',['7','50'],0,2);
mc('d6',RP+' p3','What does the green tree shape mean?',['A school','A tree'],1,2);
mc('d7',RP+' p3','Which item helps on a rainy day?',['An umbrella','Sunglasses'],0,2);
match('d8',RP+' p4',['Spring','Summer','Fall','Winter'],['Snow and sledding','Leaves change color','Flowers start to grow','Swimming on a hot day'],[2,3,1,0],[2,2,2,2]);
mc('d9',RP+' p4','Tap THREE natural resources.',['water','plastic toy','air','plants'],[0,2,3],2);
mc('d10',RP+' p4','Which resource is used to make gasoline?',['Oil','Leaves'],0,2);
mc('d11',RP+' p4','Write one way to take care of nature.',['Pick up litter.','Leave the tap on.','Throw trash on the ground.'],0,2);
const UT='Unit 2 Test';
mc('e1',UT+' p1','Which is a big community?',['City','Ocean'],0);
mc('e2',UT+' p1','Who is a neighbor?',['Someone who lives near you','A river'],0);
mc('e3',UT+' p1','Michigan is a ___',['Country','State'],1,1);
mc('e4',UT+' p1','How many states are in the United States?',['50','7'],0);
mc('e5',UT+' p2','What country is above the United States?',['Canada','Mexico'],0);
mc('e6',UT+' p2','What country is below the United States?',['Canada','Mexico'],1);
mc('e7',UT+' p2','What continent is the United States in?',['Europe','North America'],1,1);
mc('e8',UT+' p2','A continent is a large area of ___',['Land','Water'],0,1);
mc('e9',UT+' p2','How many continents are on Earth?',['50','7'],1);
mc('e10',UT+' p3','What is a wide area of flat land?',['Plain','Mountain'],0);
mc('e11',UT+' p3','What kind of water flows across land?',['Lake','River'],1,1);
mc('e12',UT+' p4','What helps you stay dry in the rain?',['Umbrella','Sunglasses'],0);
mc('e13',UT+' p4','Which is a natural resource?',['Water','Plastic toy'],0);
mc('e14',UT+' p4','Which resource is used to make gasoline?',['Oil','Trees'],0,1);
mc('e15',UT+' p4','Which action helps care for nature?',['Drop litter','Reuse a bag'],1);

unit('u3','Unit 3','Getting along · laws · leaders · voting · symbols · good citizens');
mc('f1','People Get Along p1','Name one group you belong to.',['A family','A red light','Michigan'],0);
mc('f2','People Get Along p3','A family is a group.',TF,0);
mc('f3','People Get Along p3','Sharing helps us get along.',TF,0);
mc('f4','People Get Along p3','It is a good idea to grab a friend’s toy.',TF,1);
mc('f5','People Get Along p3','People in a group make plans together.',TF,0);
mc('f6','People Get Along p3','It is safe to run in the classroom.',TF,1);
match('f7','People Get Along p3',['Listen','Share','Take turns','Follow a rule'],['Wait until it is your turn.','Do what the rule says.','Pay attention when others talk.','Let a friend use your crayons.'],[2,3,0,1],[2,2,2,2]);
mc('f8','People Follow Laws p1','How does stopping at a red light help people?',['It keeps people safe.','It makes cars go faster.'],0,2);
mc('f9','People Follow Laws p3','People must follow laws.',TF,0,2);
mc('f10','People Follow Laws p3','Drivers should go through a red light.',TF,1,2);
mc('f11','People Follow Laws p3','Laws help people get along.',TF,0,2);
mc('f12','People Follow Laws p3','A crosswalk is a place to cross the street.',TF,0,2);
mc('f13','People Follow Laws p3','Laws only help people who drive.',TF,1,2);
match('f14','People Follow Laws p3',['Law','Red light','Crosswalk','Driver'],['A place to cross a street.','A person who drives a car.','A rule people must follow.','A signal that tells drivers to stop.'],[2,3,0,1],[2,2,2,2]);
fill('f15','Leaders Fill in the Blanks',['mayor','leader','President','governor','teacher'],[['A ___ helps a group make plans.','leader'],['A ___ helps children learn in class.','teacher'],['A ___ helps run a city.','mayor'],['A ___ helps run a state.','governor'],['The ___ helps lead our country.','President']]);
mc('f16','Leaders Help Others p4','What did Mary McLeod Bethune start?',['A school','A park'],0);
mc('f17','Leaders Help Others p4','How does a leader at your school help you?',['A teacher helps me learn.','A teacher drives the bus.'],0,1);
fill('f18','Votes Fill in the Blanks',['fair','count','vote','choice','more'],[['To ___ means to make a choice.','vote'],['I pick tag. Tag is my ___.','choice'],['We ___ the votes to see how many there are.','count'],['One vote for each person is ___.','fair'],['Five votes are ___ than three votes.','more']]);
oral('f19','Count the Class Votes','How many votes did soccer get?','5',0,'votes');
oral('f20','Count the Class Votes','How many votes did tag get?','3',0,'votes');
mc('f21','Count the Class Votes','Which game got more votes?',['Soccer','Tag'],0,0,'votes');
mc('f22','Our Symbols p1','Name one U.S. symbol.',['The bald eagle','A red light','A lake'],0);
mc('f23','Symbols True or False','The U.S. flag has 50 stars.',TF,0,2);
mc('f24','Symbols True or False','The bald eagle is a U.S. symbol.',TF,0,2);
mc('f25','Symbols True or False','Uncle Sam stands for a school.',TF,1,2);
mc('f26','Symbols True or False','A pledge is a kind of bird.',TF,1,2);
match('f27','Symbols Matching',['Uncle Sam','Statue of Liberty','Liberty Bell','Bald eagle'],['A bird.','A bell in Philadelphia.','A man in red, white, and blue.','A statue in New York Harbor.'],[2,3,1,0],[2,2,2,2]);
mc('f28','Using a Calendar','July 4 is Independence Day. What day is July 4?',['Tuesday','Friday'],1,2,'jul');
oral('f29','Using a Calendar','How many days are in July?','31',2,'jul');
fill('f30','Good Citizens Fill in the Blanks',['army','end','help','citizen','soldiers'],[['A person who belongs to a country is a ___.','citizen'],['Good citizens ___ other people.','help'],['Nathan Hale served in the ___.','army'],['Frederick Douglass worked to ___ slavery.','end'],['Clara Barton helped hurt ___.','soldiers']],[2,2,2,2,2]);
mc('f31','Good Citizens True or False','Good citizens help others.',TF,0,2);
mc('f32','Good Citizens True or False','Nathan Hale started the American Red Cross.',TF,1,2);
mc('f33','Good Citizens True or False','Clara Barton helped people who were hurt.',TF,0,2);
mc('f34','Good Citizens True or False','Only adults are able to help their community.',TF,1,2);
match('f35','Good Citizens Matching',['Clara Barton','Frederick Douglass','Nathan Hale','Eleanor Roosevelt'],['Served in the army.','Worked with Mary McLeod Bethune.','Started the American Red Cross.','Worked to end slavery.'],[2,3,0,1],[2,2,2,2]);
mc('f36','I Help My Community','Which action helps a friend?',['Share your crayons.','Grab a toy.'],0,2);
mc('f37','I Help My Community','Which action helps a park?',['Drop trash.','Pick up litter.'],1,2);
mc('f38','I Help My Community','Write one thing you do to help.',['I pick up litter.','I leave the tap on.'],0,2);

unit('mt','Midterm Reviews','Midterm Review 1 and 3 (Units 1–3)');
fill('g1','SS Midterm Review 1 p1',['holiday','geography','group'],[['A class is a ___.','group'],['A special day is a ___.','holiday'],['Maps help us learn about ___.','geography']]);
match('g2','SS Midterm Review 1 p1',['transportation','globe','law'],['A rule people must follow.','A way to travel.','A round model of Earth.'],[1,2,0]);
mc('g3','SS Midterm Review 1 p2','Which is a way to help at home?',['Leave toys out','Set the table'],1);
mc('g4','SS Midterm Review 1 p2','Where do people grow crops?',['On a farm','In a gym'],0);
mc('g5','SS Midterm Review 1 p2','Who helps run a state?',['A mayor','A governor'],1,1);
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
mc('g19','SS Midterm Review 3 p3','What DAY of the week is Thanksgiving?',['25','Thursday'],1,1,'nov');
mc('g20','SS Midterm Review 3 p3','What is the DATE of Amy’s birthday?',['21','Sunday'],0,1,'nov');
mc('g21','SS Midterm Review 3 p4','Name something you ride in.',['A bus','A river','A globe'],0,2);
mc('g22','SS Midterm Review 3 p4','Which season is usually colder, summer or winter?',['Summer','Winter'],1,2);
mc('g23','SS Midterm Review 3 p4','What do you do to help at home?',['I set the table.','I leave my toys on the floor.'],0,2);
oral('g24','SS Midterm Review 3 p4','What bird is a symbol of our country?','The bald eagle',2);

unit('rv','Big Review','Grade 1 Social Studies Review (46 questions)');
const RV='SS Review';
mc('h1',RV+' p1','How do family members help each other?',['Share jobs at home','Leave every job to one person'],0);
mc('h2',RV+' p1','Which is a home?',['A bus stop','An apartment'],1);
mc('h3',RV+' p1','What might a family celebrate?',['A new baby','A lost sock'],0);
mc('h4',RV+' p1','Two children want the same toy. What should they do?',['Grab the toy','Take turns'],1);
mc('h5',RV+' p1','How do most families wash clothes today?',['In a washing machine','On a washboard'],0);
match('h6',RV+' p1',['Holiday','Transportation','Address'],['Ways people or things travel.','The number and street name of a home.','A special day people celebrate.'],[2,0,1]);
match('h7',RV+' p2',['Globe','Geography','City','Farm','Lake'],['Learning about places and what they are like.','A place to grow crops or raise animals.','Water with land all around it.','A round model of Earth.','A large community.'],[3,0,4,1,2],[1,1,1,1,1]);
mc('h8',RV+' p2','Michigan is a state. What is North America?',['A city','A continent'],1,1);
mc('h9',RV+' p2','Where would you see a wide area of flat land?',['On a plain','On a mountain'],0);
mc('h10',RV+' p2','What tells you what it is like outside?',['The weather','The map key'],0);
mc('h11',RV+' p3','Which group learns together at school?',['A class','A family at home'],0);
mc('h12',RV+' p3','What do drivers do at a red light?',['Keep going','Stop'],1);
mc('h13',RV+' p3','Why do we vote to pick a class game?',['So each person gets a choice','So one person always picks'],0);
mc('h14',RV+' p3','What do the 50 stars on the U.S. flag stand for?',['The states','The rivers'],0);
mc('h15',RV+' p3','What is a pledge?',['A kind of map','A promise'],1,2);
match('h16',RV+' p3',['Mayor','Governor','President','Citizen'],['Helps lead our country.','Helps run a city or town.','A person who belongs to a country.','Helps run a state.'],[1,3,0,2]);
mc('h17',RV+' p4','Who sets the table?',['Chris','Sara','Tim'],0,0,'chart');
mc('h18',RV+' p4','Who takes out the trash?',['Chris','Sara','Tim'],2,0,'chart');
mc('h19',RV+' p4','What is Kim’s house number?',['10','Pine Street'],0,0,'house');
mc('h20',RV+' p4','What is Kim’s street name?',['10','Pine Street'],1,0,'house');
mc('h21',RV+' p5','What DAY of the week is Thanksgiving?',['25','Thursday'],1,1,'nov');
mc('h22',RV+' p5','What is the DATE of Amy’s birthday?',['21','Sunday'],0,0,'nov');
[['Family members help one another.',0],['Every family lives in the same kind of home.',1],['A bus is a kind of transportation.',0],['A river is a kind of mountain.',1],['A map key tells what map symbols mean.',0,1],['Winter and summer are seasons.',0],['Water is a natural resource.',0,1],['A governor helps run a city.',1],['Taking turns helps a group get along.',0],['The U.S. flag has ten stars.',1]].forEach(([s,a,m],i)=>mc('h3'+i,RV+' p6',s,TF,a,m||0));
mc('h41',RV+' p6','How do you help at home?',['I set the table.','I leave my toys on the floor.'],0,2);
mc('h42',RV+' p6','Why do families need rules?',['Rules keep us safe and help us get along.','Rules make us sick.'],0,2);
oral('h43',RV+' p6','Where is the Statue of Liberty?','In New York Harbor.',2);

/* ===================== SCIENCE · Child A ===================== */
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
mc('s13',SR+' p3','Non-living things can have young.',TF,1,1);
mc('s14',SR+' p3','Fish live on land.',TF,1);
const BODY=['neck','ankle','elbow','shoulder','head','arm','waist','knee','hand','toe','finger','foot','leg'];
const pick3=(p,i)=>{const o=[p,BODY[(i+4)%13],BODY[(i+7)%13]];const r=i%3;return r===0?o:r===1?[o[1],o[0],o[2]]:[o[1],o[2],o[0]]};
BODY.forEach((p,i)=>{const o=pick3(p,i);mc('s15'+String.fromCharCode(97+i),SR+' p4','Name the body part at the ★.',o,o.indexOf(p),(p==='knee'||p==='leg')?1:0,'body:'+p)});
mc('s16',SR+' p5','Food such as fish, ___ and ___ help us to grow.',['candy, milk','fruit, cheese','eggs, chicken','vegetables, rice'],2,1);
mc('s17',SR+' p5','Fried chicken and french fries are ___ food. We should eat ___ of it.',['oily, less','oily, more','sweet, less','sweet, more'],0,1);
mc('s18',SR+' p5','To avoid an accident, we should ___',['not talk when eating','touch something that is hot','keep all our toys on the floor','poke a spoon into a power socket'],0);

/* ===================== ISLAMIC STUDIES · Child A (weekend school midterm review) =====================
   Pages: Midterm Key Words + Fiqh / Ahadith / Tarikh / Aqaid / Adab review sheets + "Salih (AS) Questions" classwork.
   Write-in questions became one-clear-answer choices. Duas are in English letters as on the sheets; no Arabic retyped. */
subject('isl','Islamic Studies','A','isl','Wudu, ahadith, Ad and Thamud, angels, Al-Ahad, manners.');
const IF='Fiqh review', IH='Ahadith review', IT='Tarikh review', IS='Salih (AS) Questions', IA='Aqaid review', IB='Adab review';

unit('fiqh','Fiqh · Wudu','Wudu, fard, sunan, nawaqid, makruhat');
fill('i1',IF+' p1',['Wudu','Quran','Sins','Body','Salah','Nawaqid'],[
 ['Wudu is preparing us for Salah by cleaning our ___.','Body'],
 ['By doing wudu, ___ are washed away.','Sins'],
 ['___ cannot be performed without wudu.','Salah'],
 ['___ cannot be touched without wudu, but it is permissible to recite from memory.','Quran'],
 ['___ is a type of worship which includes washing certain parts of the body.','Wudu'],
 ['___: actions that break wudu.','Nawaqid']],[0,0,1,0,0,0]);
match('i2',IF+' p2 · Match the following',['Nawaqid','Actions that are disliked','Sunan','Mustahabbat','Fard'],['Acts practised by Prophet Muhammad (SAW)','Compulsory (wudu is incomplete without it)','Actions by which wudu breaks','Good to do','Makruhat'],[2,4,0,3,1],[2,2,2,2,2]);
[['Vomiting a mouthful breaks wudu.',0],['Passing wind does not break wudu.',1],['Wasting water while doing wudu is good.',1],['Passing urine or stool breaks wudu.',0,1],['Doing masah of the head is not fard.',1]]
 .forEach(([q,a,m],i)=>mc('i3_'+i,IF+' p2 · True or False',q,TF,a,m||0));
mc('i4',IF+' p3 · Pick the odd one',"Pick the odd one: Salah, Wudu, Istinja, Ghusl",['Salah','Wudu','Istinja','Ghusl'],0);
[['Fard',0],['Sunnah',3],['Makruhat',0],['Nawaqid',2],['Mustahabbat',1]]
 .forEach(([w,a],i)=>mc('i5_'+i,IF+' p3 · How many of each in wudu?','How many '+w+' are in wudu?',['4','5','8','13'],a,2));
mc('i6',IF+' p4 Q1','Write the fard of wudu. (Tap ALL 4.)',['Wash the face','Wash both arms up to the elbows','Do masah of the head','Wash both feet up to the ankles','Say Bismillah','Brush with a siwak'],[0,1,2,3],1);
mc('i7',IF+' p4 Q2','Write 4 Nawaqid (things that break wudu). Tap ALL that break wudu.',['Passing urine or stool','Passing wind','Vomiting a mouthful','Sleeping lying down','Drinking water','Smiling'],[0,1,2,3],2);
mc('i8',IF+' p5 Q3','Which one is a Makruh (disliked) act in wudu?',['Wasting water','Saying Bismillah'],0,2);
mc('i9',IF+' p5 Q4','By doing Mustahabbat of wudu, do you get more rewards?',['Yes','No'],0,2);
mc('i10',IF+' p6 Q6','What are the three times we use water to gain taharah? (Tap ALL 3.)',['Wudu','Ghusl','Istinja','Salah'],[0,1,2],2);

unit('had','Ahadith','Truth hadith · Salam hadith');
fill('i11',IH+' · Fill in the blanks',['Peace','Lie','Rewards'],[
 ["If you ___, people won't trust you.",'Lie'],
 ['When we say "Assalamu alaykum", we are praying for ___ for the other person.','Peace'],
 ['We get many ___ for saying Salam.','Rewards']],[2,2,2]);

unit('tar','Tarikh · Ad and Thamud','Hud (AS) and Salih (AS)');
fill('i12',IT+' p1 · Fill in the blanks',['Nuh (AS)','Ad','Hud'],[
 ['Iram was one of the grandsons of ___.','Nuh (AS)'],
 ['The ___ tribe were from the children of Iram.','Ad'],
 ['The Prophet ___ (AS) was sent to the people of Ad.','Hud']],[2,2,2]);
mc('i13',IT+' p1','The wind blew for ___ days and ___ nights.',['8 days and 7 nights','3 days and 3 nights','1 day and 1 night'],0,2);
mc('i14',IT+' p1 Q1','How did Allah bless the people of Ad?',['They were rich and strong, with cattle, children and gardens.','They were poor and weak.'],0,2);
match('i15',IT+' p3 · Match the following',['Iram','Ad','Thamud','Punishment of Thamud','Punishment of Ad'],['Hud (AS)','Grandson of Nuh (AS)','Salih (AS)','Rumbling sound and earth shaking','Strong wind blew'],[1,0,2,3,4],[2,2,2,2,2]);
[['Thamud were a weak tribe.',1],['Ad were rich and blessed with cattle, children and gardens.',0],['People of Thamud wanted to kill Salih (AS).',0],['Ad and Thamud tribes prayed to idols.',0],['We should always remember the blessings of Allah and respect His signs.',0]]
 .forEach(([q,a],i)=>mc('i16_'+i,IT+' p3–4 · True or False',q,TF,a,2));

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
 .forEach(([q,o,a,m],i)=>mc('i17_'+i,IS+' Q'+(i+1),q,o,a,m||0));

unit('aq','Aqaid','Angels · articles of faith · Al-Ahad');
match('i18',IA+' p1 · Match the angel names to their main duty',['Jibrail','Mikail','Izrail','Israfil','Munkar Nakir','Kiraman Katibin'],['Questioners in the grave','Angel of Death','Angel of climate','Blows the trumpet','Recording deeds','Revelation'],[5,2,1,3,0,4],[2,2,2,2,2,2]);
mc('i19',IA+' p2 Q3','Write all the Articles of Faith. (Tap ALL of them.)',['Allah','His angels','His books','His messengers','The Last Day','Qadr (good and bad is from Allah)','Life after death','Idols'],[0,1,2,3,4,5,6],2);
[['Shirk is the worst sin.',0],['We can see angels.',1],['Angels are made of clay.',1],['Allah is the One without mother or father.',0],['Allah does not need anything from us, but we need Him for everything.',0]]
 .forEach(([q,a],i)=>mc('i20_'+i,IA+' p2 · True or False',q,TF,a,2));
mc('i21',IA+' p3 Q1','Which one is an example of shirk?',['Praying to idols','Praying to Allah'],0,2);
mc('i22',IA+' p3 Q2','What does Qadr mean?',['Everything, good and bad, happens by the will of Allah.','Things happen by luck.'],0,2);
mc('i23',IA+' p4 Q3','Write 3 things about Allah’s creations, the Angels. (Tap ALL that are true.)',['Angels are made of light.','Angels always obey Allah.','We cannot see angels.','Angels are made of clay.'],[0,1,2],2);
mc('i24',IA+' p4 Q4','Which of Allah’s names does Surah Ikhlas talk about?',['Al-Ahad (The One)','Ar-Rahman'],0,2);
fill('i25','Al-Ahad · Fill in the blanks',['The One','Allah','no one','Shirk','after','forever'],[
 ['Al-Ahad means ___.','The One'],
 ['___ means to have partners joined together with something.','Shirk'],
 ['___ gave us everything.','Allah'],
 ['Allah is the first; there was ___ before Him.','no one'],
 ['Allah is the first, the creation came ___.','after'],
 ['Allah will remain ___.','forever']],[2,2,2,2,2,2]);

unit('adab','Adab · Manners','Salam, sneezing, visiting, speaking');
oral('i26',IB+' Oral Q1','What does "Assalamu alaykum wa rahmatullahi wa barakatuhu" mean?','May the peace, mercy and blessings of Allah be upon you.',2);
oral('i27',IB+' Oral Q2','What do you say when you sneeze?','Alhamdulillah',2);
oral('i28',IB+' Oral Q3','What do you say when you hear someone say Alhamdulillah after sneezing?','Yarhamukallah',2);
oral('i29',IB+' Oral Q4','What does the one who sneezed say back?','Yahdikumullah wa yuslihu balakum',2);
oral('i30',IB+' Oral Q5','How do you answer "Assalamu alaykum" (complete)?','Wa alaykumus salam wa rahmatullahi wa barakatuhu',2);
fill('i31',IB+' · Five rights of a Muslim over another Muslim',['return the Salam','the sick','funeral','the invitation','the one who sneezes'],[
 ['To ___.','return the Salam'],
 ['To visit ___.','the sick'],
 ['To attend / accompany the ___.','funeral'],
 ['To accept ___.','the invitation'],
 ['To respond to ___.','the one who sneezes']],[2,2,2,2,2]);
[['Do not speak clearly.',1],['Raise your voice when speaking.',1],['When possible, smile while talking.',0],['Enter the house with your right foot.',0],['When you enter homes, do not say Salam.',1]]
 .forEach(([q,a],i)=>mc('i32_'+i,IB+' · True or False',q,TF,a,2));
fill('i33',IB+' · Fill in the blanks',['Listen','Salam','Permission','Never','Three','Shaytan'],[
 ['Knock the door no more than ___ times.','Three'],
 ['Say ___ upon entering a house.','Salam'],
 ["Never enter another person's house or room without ___.",'Permission'],
 ['___ say a word to hurt others.','Never'],
 ['When someone speaks to you, ___ attentively.','Listen'],
 ['Yawning comes from ___.','Shaytan']],[2,2,2,2,2,2]);

/* ===================== ELA · Child A (Grade 1 Review Packet, teacher-marked) =====================
   Teacher's red circles / red written answers are used as the answer key. Red X = m:1, "Incomplete" blanks = m:2.
   Reading passages (p8 rabbits, p9 Secret Garden) are NOT copied here: the child reads them on the paper packet. */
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
 .forEach(([q,o,a,m],i)=>mc('L1_'+i,E+' p1 · Circle the best answer',q,o,a,m||0));
match('L2',E+' p2 · Draw a line to match each pair of rhyming words',['day','cap','pan','bear','ring','book','sun','rake'],['look','cake','chair','map','run','play','sing','fan'],[5,3,7,2,6,0,4,1],[2,2,2,2,2,2,2,2]);
fill('L3',E+' p2 · Use the clues to write a word from the word bank',['make','came','late','take','gate'],[
 ['Starts like cup and ends like name: ___','came'],
 ['Starts like map and ends like take: ___','make'],
 ['Starts like lid and ends like gate: ___','late']],[0,0,1]);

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
 .forEach(([q,o,a,m],i)=>mc('L12_'+i,E+' p5 · Rewrite each sentence with the capital letter it needs','Fix the capital letter: “'+q+'”',o,a,m||0));
[['I read a book',0],['Where did the bird land',1],['What a fun day',2]]
 .forEach(([q,a],i)=>mc('L13_'+i,E+' p5 · Write a period, question mark, or exclamation point',q+' ___',['.','?','!'],a));
mc('L14',E+' p5','Circle the complete sentence.',['Lia fed the birds.','The small birds.','In the yard.'],0);
mc('L15',E+' p5','Circle the sentence with correct capitals and punctuation.',['the bell rang.','The bell rang','The bell rang.'],2,1);

unit('spell','Spelling, ABC Order, Word Endings','Packet pages 6–7');
[['first','frst','furst',0],['sumthing','somethin','something',2],['prety','pretty','pretey',1],['watr','water','watter',1],['hows','house','hous',1]]
 .forEach(([a,b,c,k],i)=>mc('L16_'+i,E+' p6 · Circle the word that is spelled correctly','Circle the word that is spelled correctly.',[a,b,c],k,2));
[['white','brown','grean',2],['park','trunck','bank',1],['birde','cat','dog',0]]
 .forEach(([a,b,c,k],i)=>mc('L17_'+i,E+' p6 · Circle the word that is spelled wrong','Circle the word that is spelled wrong.',[a,b,c],k,2));
mc('L18',E+' p6 · Circle the word that comes first in ABC order','Which word comes first in ABC order?',['dog','turtle','fish'],0,2);
mc('L19',E+' p6 · Write these words in ABC order','Put cat, ant, dog in ABC order.',['ant, cat, dog','cat, ant, dog','dog, cat, ant'],0,2);
fill('L20',E+' p7 · Add -s. Write the word for more than one',['kites','piles'],[['kite → ___','kites'],['pile → ___','piles']]);
mc('L21',E+' p7','Circle the word that means more than one.',['glass','glasses'],1);
mc('L22',E+' p7','Circle the word that means more than one.',['foxes','fox'],0);
fill('L23',E+' p7 · Add -ing. Write the new word',['asking','resting','packing','helping','planting'],[
 ['ask + ing = ___','asking'],['rest + ing = ___','resting'],['pack + ing = ___','packing'],['help + ing = ___','helping'],['plant + ing = ___','planting']]);
mc('L24',E+' p7','She is ___ a bag.',['packing','packs','pack'],0);

unit('read','Reading: Rabbits and The Secret Garden','Packet pages 8–10 · read the story on the paper first');
mc('L25',E+' p8 “What About Rabbits?”','What is this story mostly about?',['rabbits','plants','farming'],0);
mc('L26',E+' p8 “What About Rabbits?”','Where might pet rabbits sleep?',['in a field','a pen or cage','under a blanket'],1);
[['Why do some farmers not like rabbits?',['Because rabbits eat the vegetables farmers grow.','Because rabbits have long ears.'],0],
 ['What are good foods for pet rabbits?',['Grains, vegetables, and grass.','Candy and cake.'],0],
 ['Why did people not visit the garden?',['Some people thought the garden was scary.','The garden was too small.'],0,1],
 ['What did Sophia see when she went inside the garden?',['Colorful flowers, a fountain, and little fish.','Cars and a big road.'],0,1],
 ['What did Sophia find on the bench?',['A dusty book.','Some sand.'],0,1],
 ['What did the book say about the garden?',['This garden is special. Take care of it, and it will bring you peace.','This garden is scary. Stay away.'],0],
 ['Why did Sophia decide to keep the garden a secret?',['Because it was special and she wanted it for herself.','Because she did not like it.'],0]]
 .forEach(([q,o,a,m],i)=>mc('L27_'+i,E+' p10 · Written Responses (write a complete sentence on paper)',q,o,a,m||0));

unit('hw2','Homework Packet 2','Sounds, meanings, sentences, endings, “Clouds in the Sky”');
const H2='ELA Homework Packet 2';
[['Which letter does nest begin with?',['m','t','s','n'],3],
 ['Which word starts with the same sound as dog (the picture)?',['moon','door','plant','sock'],1],
 ['Which word ends with the same sound as web?',['bug','job','hat','van'],1],
 ['Which word rhymes with hen?',['pan','ten','hop','dot'],1],
 ['Which word has the same vowel sound as cape?',['cake','cap','cot','kit'],0],
 ['Which word has the same vowel sound as duck?',['dark','rock','mud','day'],2]]
 .forEach(([q,o,a],i)=>mc('P2a_'+i,H2+' p1 · Circle the best answer',q,o,a));
match('P2b',H2+' p2 · Draw a line to match the rhyming words',['cat','ring','bed','tuck'],['red','duck','hat','wing'],[2,3,0,1]);
match('P2c',H2+' p2 · Match words with the same meaning',['path','choose','brave'],['pick','bold','trail'],[2,0,1],[1,1,0]);
match('P2d',H2+' p2 · Match words with opposite meanings',['early','push','start'],['finish','late','pull'],[1,2,0]);
[['May i hold the bag?',['May I hold the bag?','May I hold the bag'],0],
 ['My friend luis packed a snack.',['My friend Luis packed a snack.','M friend Luis packed a snack'],0]]
 .forEach(([q,o,a],i)=>mc('P2e_'+i,H2+' p3 · Rewrite each sentence with the capital letter it needs','Fix the capital letter (and keep the end mark): “'+q+'”',o,a,1));
[['The bag is on the floor',0],['Did you find the bag',1],['What a big bag',2]]
 .forEach(([q,a],i)=>mc('P2f_'+i,H2+' p3 · Write a period, question mark, or exclamation point',q+' ___',['.','?','!'],a));
fill('P2g',H2+' p3 · Use the words in the box to finish each sentence',['apples','heavier','packs'],[
 ['Luis ___ his lunch.','packs'],['He puts two ___ in his bag.','apples'],['The full bag is ___ than the empty one.','heavier']]);
[['coud','cloud','clowd',1],['fish','fisch','fihs',0],['gren','grean','green',2]]
 .forEach(([a,b,c,k],i)=>mc('P2h_'+i,H2+' p4 · Circle the word spelled correctly in each row','Circle the word spelled correctly.',[a,b,c],k));
mc('P2i',H2+' p4 · Write these words in ABC order','Put sun, leaf, bug in ABC order.',['bug, leaf, sun','sun, leaf, bug','leaf, bug, sun'],0);
fill('P2j',H2+' p4 · Add -s or -es / add -ing',['stars','dishes','looking','painting'],[
 ['star → ___','stars'],['dish → ___','dishes'],['look + ing = ___','looking'],['paint + ing = ___','painting']],[0,0,0,1]);
[['What is this passage mostly about?',['clouds','windows','cotton'],0],
 ['What moves clouds across the sky?',['rain','ice','wind'],2],
 ['When do drops fall as rain?',['when frozen','when heavy','when wind stops'],1,1],
 ['All clouds bring rain.',TF,1],
 ['A cloud can change shape.',TF,0],
 ['What are two things clouds are made of?',['Clouds are made of tiny drops of water and tiny bits of ice.','Clouds are made of cotton and paper.'],0],
 ['What might you see if you look back at a cloud later?',['The cloud might have moved or changed shape.','The cloud turns into a bird.'],0]]
 .forEach(([q,o,a,m],i)=>mc('P2k_'+i,H2+' p6 · Reading Questions (read “Clouds in the Sky” on page 5 first)',q,o,a,m||0));

/* ===================== SPELLING — every word misspelled on the pages =====================
   [word, kid, sentence]. Words with n first: Child A often writes h for n. */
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
 ['special','A','This garden is special.'],['garden','A','Sophia found a secret garden.'],['bigger','A','That box is bigger than this one.'],['books','A','We put four books on the shelf.'],['Tuesday','A','Our trip starts on Tuesday.'],['vegetables','A','Rabbits eat vegetables.'],['grass','A','Rabbits eat grass.'],['flowers','A','Sophia saw flowers of all colors.'],
 ['liar','A','They called him a liar.'],['castles','A','Thamud had castles.'],['sounds','A','The punishment was a loud sound.'],['enter','A','Do not enter without permission.'],['should','A','We should remember the blessings of Allah.']
];

/* ===================== PARENT PLAN (this week) ===================== */
SB.plan=[
 {d:'2026-12-01',n:'Tue',l:'Dec 1',t:[['paper','Worksheet "Places: Small to Big", items 1–5. Circle it, then copy the SAME letter.'],['app','Science → Plants, Body & Food → Quiz'],['app','Spelling → Level 1'],['quran','Quran: current lesson'],['app','Islamic Studies → Fiqh · Wudu → Learn cards, then Draw lines']]},
 {d:'2026-12-02',n:'Wed',l:'Dec 2',t:[['paper','Worksheet "Places: Small to Big", items 6–10'],['app','Social Studies → Unit 2 · Review & Test → Quiz'],['oral','Living or non-living? Grow, have young, die.'],['quran','Quran: current lesson + recent review'],['app','Islamic Studies → Salih (AS) Questions → Quiz']]},
 {d:'2026-12-03',n:'Thu',l:'Dec 3',t:[['paper','Midterm Review 3 p4 (Q17–20, short written answers)'],['app','Due today (home screen)'],['app','Spelling → next level'],['quran','Quran: current lesson'],['app','Islamic Studies → Aqaid → Draw lines (angels)']]},
 {d:'2026-12-04',n:'Fri',l:'Dec 4',t:[['app','Social Studies → Midterm Reviews → Quiz'],['app','Science → Living Things & Senses → Quiz'],['oral','Home → Community → State → Country → Continent → Earth'],['quran','Quran: recent review'],['app','Islamic Studies → Adab · Manners → Quiz; say the sneezing duas out loud']]},
 {d:'2026-12-05',n:'Sat',l:'Dec 5',t:[['app','20-min review: Due today, then Social Studies → Big Review'],['quran','Quran: old review'],['oral','Islamic Studies orals: truth + salam hadith with meaning, Iman-e-Mufassal']]},
 {d:'2026-12-06',n:'Sun',l:'Dec 6',t:[['app','20-min review: Science fix-my-misses, Spelling'],['quran','Quran: old review'],['oral','Islamic Studies orals: Surah Ikhlas + meaning; show wudu the sunnah way']]}
];
})();

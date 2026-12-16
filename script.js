const exam = [
{type:"mc",q:"What is history?",o:["The systematic study and interpretation of the human past through evidence","A collection of legends without evidence","Only the memorization of dates","A prediction of future events"],a:0,why:"History studies and interprets past human events through sources and evidence."},
{type:"mc",q:"The term historia is commonly associated with which idea?",o:["Inquiry and investigation","Inheritance","Military conquest","Political cartoons"],a:0,why:"Historia is associated with inquiry or knowledge gained through investigation."},
{type:"mc",q:"What is historiography?",o:["The study of how history is written and interpreted","The study of maps only","The memorization of dates","The study of ancient weapons"],a:0,why:"Historiography examines historical writing, methods, sources, and interpretations."},
{type:"mc",q:"Which school of thought emphasizes verifiable facts and evidence?",o:["Postcolonialism","Positivism","Romanticism","Mythicism"],a:1,why:"Positivism emphasizes evidence, verification, and systematic inquiry."},
{type:"mc",q:"Which approach examines colonial power, identity, representation, and marginalized voices?",o:["Positivism","Postcolonialism","Chronology","Genealogy"],a:1,why:"Postcolonialism analyzes the continuing effects of colonialism and unequal power."},
{type:"mc",q:"Which is an example of a primary source?",o:["A later textbook summarizing a war","A modern encyclopedia entry","A participant's diary written during an expedition","A recent review article"],a:2,why:"A diary created by a participant during the event is a primary source."},
{type:"mc",q:"What does External Criticism examine?",o:["Authenticity of a source","The author's popularity","The price of the document","The reader's personal opinion"],a:0,why:"External criticism asks whether the document is genuine."},
{type:"mc",q:"What does Internal Criticism examine?",o:["Paper size","Truthfulness, meaning, and accuracy of information","The market price","The document's color"],a:1,why:"Internal criticism evaluates the credibility and meaning of the source's content."},
{type:"mc",q:"Who wrote The First Voyage Around the World account used in this lesson?",o:["Alfred McCoy","Antonio Pigafetta","Jose Rizal","Emilio Aguinaldo"],a:1,why:"Antonio Pigafetta recorded the expedition's voyage."},
{type:"mc",q:"Antonio Pigafetta was described as a nobleman from which country?",o:["Italy","Spain","Portugal","France"],a:0,why:"Pigafetta was from Vicenza, Italy."},
{type:"mc",q:"Why is Pigafetta's account considered a primary source?",o:["It is a modern novel","It records observations by a participant in the expedition","It was written as a school textbook","It contains only fictional events"],a:1,why:"Pigafetta took part in the voyage and recorded what he observed."},
{type:"mc",q:"What are the Ladrones Islands known as today?",o:["Mariana Islands","Hawaiian Islands","Ryukyu Islands","Solomon Islands"],a:0,why:"The Ladrones Islands are now known as the Mariana Islands."},
{type:"mc",q:"On what date did the boat carrying nine men approach the expedition, according to Pigafetta's account?",o:["March 16, 1521","March 18, 1521","March 31, 1521","April 7, 1521"],a:1,why:"The encounter with the nine men is recorded on March 18, 1521."},
{type:"mc",q:"What was exchanged during the first friendly encounter described in the lesson?",o:["Food and gifts","Weapons and uniforms","Books and maps","Land titles"],a:0,why:"The account describes an exchange of food and gifts."},
{type:"mc",q:"On what date did the expedition land on Homonhon according to the chronology used here?",o:["March 17, 1521","March 18, 1521","March 28, 1521","April 7, 1521"],a:0,why:"The chronology distinguishes the March 17 landing from the March 18 encounter."},
{type:"mc",q:"When was the Easter Sunday Mass celebrated at Limasawa?",o:["March 18, 1521","March 28, 1521","March 31, 1521","April 27, 1521"],a:2,why:"The Mass is dated March 31, 1521."},
{type:"mc",q:"When did the expedition arrive in Cebu?",o:["March 17, 1521","March 31, 1521","April 7, 1521","April 27, 1521"],a:2,why:"The expedition arrived in Cebu on April 7, 1521."},
{type:"mc",q:"Who was associated with resistance against Magellan in the Battle of Mactan?",o:["Rajah Humabon","Lapu-Lapu","Jose Rizal","Ninoy Aquino"],a:1,why:"Lapu-Lapu is associated with the Battle of Mactan."},
{type:"mc",q:"When was the Battle of Mactan in the chronology used here?",o:["March 18, 1521","March 31, 1521","April 7, 1521","April 27, 1521"],a:3,why:"The battle occurred on April 27, 1521."},
{type:"mc",q:"When was Philippine Independence proclaimed?",o:["June 12, 1898","July 4, 1946","May 20, 1916","February 25, 1986"],a:0,why:"The proclamation took place on June 12, 1898."},
{type:"mc",q:"Where was Philippine Independence proclaimed?",o:["Tondo, Manila","Kawit, Cavite","Cebu City","Homonhon"],a:1,why:"The proclamation took place at Kawit, Cavite."},
{type:"mc",q:"Who was the leader associated with the proclamation of independence?",o:["Ferdinand Marcos","Emilio Aguinaldo","Antonio Pigafetta","Alfred McCoy"],a:1,why:"Emilio Aguinaldo proclaimed independence."},
{type:"mc",q:"Who read the Act of the Proclamation of Independence?",o:["Ambrosio Rianzares Bautista","Julian Felipe","Jose Rizal","Andres Bonifacio"],a:0,why:"Ambrosio Rianzares Bautista read the Act."},
{type:"mc",q:"How many years is Spanish colonial rule commonly stated to have lasted, from 1565 to 1898?",o:["100 years","200 years","333 years","500 years"],a:2,why:"The commonly stated period is 333 years."},
{type:"mc",q:"What does GOMBURZA refer to?",o:["Gomez, Burgos, and Zamora","Garcia, Bonifacio, and Rizal","Guevarra, Mabini, and Aguinaldo","Gomez, Bautista, and Zamora"],a:0,why:"GOMBURZA refers to Fathers Mariano Gomez, Jose Burgos, and Jacinto Zamora."},
{type:"mc",q:"Which institution is identified in the class notes as associated with colonial law enforcement?",o:["Civil Guard","Katipunan","Malolos Congress","National Assembly"],a:0,why:"The class notes identify the Civil Guard."},
{type:"mc",q:"Which event is named in the supplied answer key?",o:["Cavite Mutiny","EDSA Revolution","Battle of Mactan","Cry of Pugad Lawin"],a:0,why:"The answer key names the Cavite Mutiny."},
{type:"mc",q:"What is a political cartoon?",o:["A drawing expressing political opinions","A legal contract","A historical map","A government census"],a:0,why:"A political cartoon uses visual expression to communicate political opinions."},
{type:"mc",q:"What is the purpose of political cartoons in the class material?",o:["To criticize people in power","To record rainfall","To teach arithmetic","To list family trees"],a:0,why:"The stated purpose is to criticize people in power."},
{type:"mc",q:"Who are the two authors named in the political-cartoon material?",o:["Alfred McCoy and Alfredo Roces","Antonio Pigafetta and Ferdinand Magellan","Gomez and Burgos","Rizal and Bonifacio"],a:0,why:"The screenshot names Alfred McCoy and Alfredo Roces."},
{type:"mc",q:"Which newspaper published the political cartoon according to the supplied material?",o:["The Independent","La Solidaridad","Kalayaan","El Renacimiento"],a:0,why:"The class material identifies The Independent."},
{type:"mc",q:"What is the publication date given for the political cartoon?",o:["May 20, 1916","June 12, 1898","August 21, 1983","September 18, 1986"],a:0,why:"The supplied material gives May 20, 1916."},
{type:"mc",q:"Who was Dr. Santos according to the screenshot?",o:["A politician from Tondo","A Spanish explorer","A Filipino president","A priest from Cavite"],a:0,why:"The screenshot describes Dr. Santos as a politician from Tondo."},
{type:"mc",q:"What was Dr. Barcelona's relationship to Dr. Santos?",o:["Brother-in-law","Father","Son","Political rival"],a:0,why:"The screenshot identifies Dr. Barcelona as Dr. Santos's brother-in-law."},
{type:"mc",q:"Which clothing items were shown in the political cartoon?",o:["Salakot and barong Tagalog","Kimono and hakama","Suit and tie","Military helmet and uniform"],a:0,why:"The screenshot names the salakot and barong Tagalog."},
{type:"mc",q:"What was the cartoon's message?",o:["Public positions are not inherited","Public office belongs to families","All positions are hereditary","Only relatives may govern"],a:0,why:"The stated message is that public positions are not inherited."},
{type:"mc",q:"Who was the first female president of the Philippines?",o:["Corazon Aquino","Imelda Marcos","Gloria Macapagal Arroyo","Miriam Defensor Santiago"],a:0,why:"Corazon Aquino became the first female president."},
{type:"mc",q:"Who was Ninoy Aquino?",o:["A former senator and opposition leader","An Italian nobleman","A Spanish governor","A political cartoonist"],a:0,why:"Ninoy Aquino was a former senator and opposition leader."},
{type:"mc",q:"When was Ninoy Aquino assassinated?",o:["August 21, 1983","February 25, 1986","June 12, 1898","May 20, 1916"],a:0,why:"The date was August 21, 1983."},
{type:"mc",q:"Who was Corazon Aquino's opponent in the 1986 election?",o:["Ferdinand Marcos","Emilio Aguinaldo","Jose Rizal","Lapu-Lapu"],a:0,why:"Her opponent was Ferdinand Marcos."},
{type:"mc",q:"What happened during the EDSA People Power Revolution in 1986?",o:["A mass uprising helped end the Marcos regime and restore democratic institutions","The Spanish arrived in the Philippines","Independence was first proclaimed","The first voyage reached Cebu"],a:0,why:"EDSA led to the end of the Marcos regime and the restoration of democratic institutions."},
{type:"mc",q:"What three challenges are named in the class notes for the Aquino administration?",o:["Insurgency, poverty, and foreign debt","Drought, earthquakes, and typhoons","Trade, tourism, and sports","Colonialism, mutiny, and piracy"],a:0,why:"The class notes identify insurgency, poverty, and foreign debt."},
{type:"mc",q:"Which values did Cory Aquino promote according to the supplied notes?",o:["Peace, freedom, and democracy","War, wealth, and power","Colonialism, obedience, and monarchy","Trade, expansion, and conquest"],a:0,why:"The notes identify peace, freedom, and democracy."},
{type:"enum",q:"Enumerate the two types of historical criticism.",keys:["external criticism","internal criticism"],why:"External Criticism and Internal Criticism."},
{type:"enum",q:"Name the two schools of thought discussed in this reviewer.",keys:["positivism","postcolonialism"],why:"Positivism and Postcolonialism."},
{type:"enum",q:"Give the three GOMBURZA priests' surnames.",keys:["gomez","burgos","zamora"],why:"Gomez, Burgos, and Zamora."},
{type:"enum",q:"Name the three important places in the early voyage chronology: the island where the expedition landed, the island associated with the Easter Mass, and the island where it arrived on April 7.",keys:["homonhon","limasawa","cebu"],why:"Homonhon, Limasawa, and Cebu."},
{type:"enum",q:"Give the two items of Filipino clothing shown in the political cartoon.",keys:["salakot","barong tagalog"],why:"Salakot and barong Tagalog."},
{type:"enum",q:"Name the two authors listed in the political-cartoon material.",keys:["alfred mccoy","alfredo roces"],why:"Alfred McCoy and Alfredo Roces."},
{type:"enum",q:"Give the three challenges of the Corazon Aquino administration listed in the class notes.",keys:["insurgency","poverty","foreign debt"],why:"Insurgency, poverty, and foreign debt."},
{type:"enum",q:"Give the three values Corazon Aquino promoted in the class notes.",keys:["peace","freedom","democracy"],why:"Peace, freedom, and democracy."},
{type:"enum",q:"Name the two historical events connected with June 12, 1898 and February 22–25, 1986.",keys:["philippine independence","edsa people power revolution"],why:"The Proclamation of Philippine Independence and the EDSA People Power Revolution."},
{type:"enum",q:"Name the two main kinds of historical sources discussed in the lesson.",keys:["primary sources","secondary sources"],why:"Primary sources and secondary sources."}
];

const host=document.getElementById('questions');
exam.forEach((item,i)=>{
 const box=document.createElement('div');box.className='question';box.id='q'+i;
 const head=document.createElement('div');head.className='qhead';head.innerHTML=`<span>QUESTION ${i+1} • ${item.type==='mc'?'MULTIPLE CHOICE':'ENUMERATION'}</span><span class="status" id="status${i}">Not answered</span>`;
 const title=document.createElement('div');title.className='qtext';title.textContent=item.q;box.append(head,title);
 if(item.type==='mc'){
   item.o.forEach((opt,j)=>{const lab=document.createElement('label');lab.className='option';lab.innerHTML=`<input type="radio" name="q${i}" value="${j}"> <strong>${String.fromCharCode(65+j)}.</strong> ${opt}`;box.append(lab)});
 }else{
   const input=document.createElement('input');input.className='enum-input';input.type='text';input.id='enum'+i;input.placeholder='Type your answer, separated by commas';box.append(input);
   const hint=document.createElement('div');hint.className='feedback';hint.textContent='Tip: Include all requested names or terms. Word order does not matter.';box.append(hint);
 }
 const fb=document.createElement('div');fb.className='feedback';fb.id='fb'+i;box.append(fb);host.append(box);
});
function answeredCount(){let n=0;exam.forEach((x,i)=>{if(x.type==='mc'?document.querySelector(`input[name="q${i}"]:checked`):document.getElementById('enum'+i).value.trim())n++});return n}
function updateProgress(){const n=answeredCount();document.getElementById('progress').style.width=(n/50*100)+'%';document.getElementById('progressText').textContent=`${n} of 50 answered`}
document.addEventListener('change',updateProgress);document.addEventListener('input',updateProgress);
function normalize(s){return s.toLowerCase().replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim()}
function checkEnum(value,keys){
 const v=normalize(value);if(!v)return false;
 return keys.every(k=>v.includes(normalize(k)));
}
document.getElementById('checkBtn').addEventListener('click',()=>{
 let score=0,mcCorrect=0,enumCorrect=0,unanswered=0;const result=document.getElementById('result');
 exam.forEach((item,i)=>{
  let ok=false,answerText='';
  if(item.type==='mc'){
   const selected=document.querySelector(`input[name="q${i}"]:checked`);
   if(!selected)unanswered++;
   ok=!!selected&&Number(selected.value)===item.a;
   answerText='Correct answer: '+String.fromCharCode(65+item.a)+'. '+item.o[item.a];
   if(ok)mcCorrect++;
  }else{
   const value=document.getElementById('enum'+i).value;
   if(!value.trim())unanswered++;
   ok=checkEnum(value,item.keys);
   answerText='Expected terms: '+item.keys.join('; ');
   if(ok)enumCorrect++;
  }
  if(ok)score++;
  const q=document.getElementById('q'+i);q.classList.remove('correct','wrong');q.classList.add(ok?'correct':'wrong');
  document.getElementById('status'+i).textContent=ok?'Correct':'Review answer';
  document.getElementById('fb'+i).innerHTML=`<span class="answerkey">${answerText}</span><br>${item.why}`;
 });
 result.style.display='block';
 result.innerHTML=`<h3>Your Result: ${score} / 50 (${Math.round(score/50*100)}%)</h3>
 <p><strong>Multiple choice correct:</strong> ${mcCorrect} / 40 &nbsp; | &nbsp; <strong>Enumeration correct:</strong> ${enumCorrect} / 10</p>
 <p><strong>Unanswered:</strong> ${unanswered}</p>
 <p>${score>=45?'Outstanding work!':score>=38?'Very good! Review the items marked for correction.':score>=30?'Good effort. Revisit the lesson summaries and try again.':'Keep practicing. Review the lessons, then retake the mock exam.'}</p>
 <p class="feedback">Enumeration checker: answers are checked for all required keywords, regardless of order. Include the full expected terms for best results.</p>`;
 result.scrollIntoView({behavior:'smooth',block:'center'});
});
document.getElementById('resetBtn').addEventListener('click',()=>{
 if(!confirm('Reset all 50 answers and start again?'))return;
 document.querySelectorAll('input[type=radio]').forEach(x=>x.checked=false);
 document.querySelectorAll('.enum-input').forEach(x=>x.value='');
 document.querySelectorAll('.question').forEach(x=>x.classList.remove('correct','wrong'));
 document.querySelectorAll('.status').forEach(x=>x.textContent='Not answered');
 document.querySelectorAll('[id^=fb]').forEach(x=>x.textContent='');
 document.getElementById('result').style.display='none';updateProgress();window.scrollTo({top:document.getElementById('exam').offsetTop-70,behavior:'smooth'});
});

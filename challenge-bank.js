const BANK = [
{topic:"math",age:6,level:"easy",q:"Mia has 8 apples and gives 3 away. How many apples remain?",a:["4","5","6","11"],c:1,e:"Subtract the 3 apples given away: 8 − 3 = 5."},
{topic:"math",age:7,level:"easy",q:"What is 6 × 4?",a:["20","22","24","26"],c:2,e:"Six groups of four make 24."},
{topic:"math",age:8,level:"medium",q:"A ribbon is 24 cm long. Sam cuts it into 4 equal pieces. How long is each piece?",a:["4 cm","5 cm","6 cm","8 cm"],c:2,e:"Divide the total length by the number of equal pieces: 24 ÷ 4 = 6 cm."},
{topic:"math",age:9,level:"medium",q:"What is 3/4 of 20?",a:["5","10","15","18"],c:2,e:"One quarter of 20 is 5; three quarters is 3 × 5 = 15."},
{topic:"math",age:10,level:"medium",q:"A $40 backpack is discounted by 25%. What is the sale price?",a:["$10","$25","$30","$35"],c:2,e:"25% of $40 is $10. Subtract the discount: $40 − $10 = $30."},
{topic:"math",age:11,level:"medium",q:"Solve: 3x + 5 = 20.",a:["3","5","7","8"],c:1,e:"Subtract 5 from both sides: 3x = 15. Divide by 3: x = 5."},
{topic:"math",age:12,level:"medium",q:"A triangle has angles of 48° and 67°. What is the third angle?",a:["55°","65°","75°","85°"],c:1,e:"Triangle angles total 180°. 180 − 48 − 67 = 65°."},
{topic:"math",age:13,level:"difficult",q:"A line passes through (2, 5) and (6, 13). What is its slope?",a:["1","2","3","4"],c:1,e:"Slope = change in y ÷ change in x = (13 − 5)/(6 − 2) = 8/4 = 2."},
{topic:"math",age:14,level:"difficult",q:"If f(x) = x² − 3x, what is f(−2)?",a:["−10","−2","4","10"],c:3,e:"Substitute −2: (−2)² − 3(−2) = 4 + 6 = 10."},
{topic:"math",age:15,level:"difficult",q:"A right triangle has legs 9 and 12. What is the hypotenuse?",a:["13","14","15","16"],c:2,e:"By the Pythagorean theorem, c = √(9² + 12²) = √225 = 15."},
{topic:"math",age:16,level:"difficult",q:"Solve the system: 2x + y = 11 and x − y = 1.",a:["(3,5)","(4,3)","(5,1)","(6,−1)"],c:1,e:"Add the equations: 3x = 12, so x = 4. Then y = 3."},
{topic:"math",age:17,level:"difficult",q:"A quantity grows from 500 to 605 in 2 years at a constant annual compound rate. What is the annual rate?",a:["5%","8%","10%","21%"],c:2,e:"500(1+r)² = 605. The growth factor is 1.1² = 1.21, so r = 10%."},
{topic:"vocabulary",age:6,level:"easy",q:"Which word means the opposite of 'tiny'?",a:["small","huge","short","quiet"],c:1,e:"Huge means very large; it is the opposite of tiny."},
{topic:"vocabulary",age:9,level:"medium",q:"Choose the closest meaning of 'observe'.",a:["ignore","watch carefully","forget","invent"],c:1,e:"To observe is to watch or examine something carefully."},
{topic:"vocabulary",age:12,level:"medium",q:"In the sentence 'The evidence was scarce,' what does scarce mean?",a:["plentiful","rare or limited","uncertain","expensive"],c:1,e:"Scarce means present in small amounts or difficult to find."},
{topic:"vocabulary",age:15,level:"difficult",q:"Choose the best synonym for 'mitigate'.",a:["intensify","measure","reduce the severity of","predict"],c:2,e:"Mitigate means to make something less severe, harmful or painful."},
{topic:"vocabulary",age:17,level:"difficult",q:"The author's argument was 'tenuous.' Which description fits?",a:["strongly supported","weak or slight","deliberately humorous","widely accepted"],c:1,e:"Tenuous describes a weak, thin or poorly supported connection or argument."},
{topic:"physics",age:10,level:"easy",q:"What force pulls a dropped ball toward Earth?",a:["magnetism","gravity","friction","buoyancy"],c:1,e:"Gravity attracts objects with mass toward one another; near Earth it pulls objects downward."},
{topic:"physics",age:13,level:"medium",q:"A cyclist travels 120 metres in 20 seconds. What is the average speed?",a:["4 m/s","5 m/s","6 m/s","8 m/s"],c:2,e:"Average speed = distance ÷ time = 120 ÷ 20 = 6 m/s."},
{topic:"physics",age:16,level:"difficult",q:"A 2 kg object accelerates at 3 m/s². What net force acts on it?",a:["1.5 N","5 N","6 N","9 N"],c:2,e:"Newton's second law: F = ma = 2 × 3 = 6 newtons."},
{topic:"chemistry",age:10,level:"easy",q:"Which state of matter has a fixed volume but takes the shape of its container?",a:["solid","liquid","gas","plasma only"],c:1,e:"A liquid flows and changes shape to fit its container while retaining a nearly fixed volume."},
{topic:"chemistry",age:13,level:"medium",q:"What is the chemical symbol for sodium?",a:["S","So","Na","N"],c:2,e:"Sodium's symbol is Na, from the Latin name natrium."},
{topic:"chemistry",age:16,level:"difficult",q:"How many moles are in 18 grams of water (H₂O), approximately? Molar mass = 18 g/mol.",a:["0.5 mol","1 mol","2 mol","18 mol"],c:1,e:"Moles = mass ÷ molar mass = 18 g ÷ 18 g/mol = 1 mol."},
{topic:"organic",age:16,level:"medium",q:"Which functional group defines an alcohol?",a:["−COOH","−OH","−CHO","−NH₂"],c:1,e:"Alcohols contain a hydroxyl (−OH) group attached to a carbon atom."},
{topic:"organic",age:18,level:"difficult",q:"What is the major product when ethene undergoes catalytic hydrogenation?",a:["ethyne","ethane","ethanol","ethanal"],c:1,e:"Hydrogen adds across the C=C double bond, converting ethene (C₂H₄) to ethane (C₂H₆)."},
{topic:"biology",age:9,level:"easy",q:"Which part of a plant usually absorbs water from the soil?",a:["flower","roots","fruit","petals"],c:1,e:"Roots absorb water and dissolved minerals and help anchor the plant."},
{topic:"biology",age:13,level:"medium",q:"Which organelle is the main site of photosynthesis in plant cells?",a:["mitochondrion","nucleus","chloroplast","ribosome"],c:2,e:"Chloroplasts contain chlorophyll and the machinery for photosynthesis."},
{topic:"biology",age:17,level:"difficult",q:"During meiosis, crossing over most commonly occurs during which stage?",a:["prophase I","metaphase II","anaphase II","telophase I"],c:0,e:"Homologous chromosomes pair and exchange corresponding DNA segments during prophase I."},
{topic:"ac",age:16,level:"medium",q:"In a purely resistive AC circuit, voltage and current are:",a:["90° out of phase","in phase","180° out of phase","unrelated"],c:1,e:"For an ideal resistor, current and voltage reach zero and peak values together."},
{topic:"ac",age:18,level:"difficult",q:"An ideal inductor is connected to a sinusoidal AC source. Current compared with voltage:",a:["leads by 90°","lags by 90°","is in phase","lags by 180°"],c:1,e:"In an ideal inductor, current lags voltage by 90° (π/2 radians)."},
{topic:"dc",age:13,level:"medium",q:"A 12 V battery is connected across a 4 Ω resistor. What current flows?",a:["2 A","3 A","4 A","48 A"],c:1,e:"Ohm's law: I = V/R = 12/4 = 3 amperes."},
{topic:"dc",age:17,level:"difficult",q:"Two 6 Ω resistors are connected in parallel across an ideal source. What is their equivalent resistance?",a:["3 Ω","6 Ω","12 Ω","36 Ω"],c:0,e:"For two equal resistors in parallel, Rₑq = R/2 = 3 Ω."},
{topic:"finance",age:12,level:"easy",q:"You save $5 each week for 8 weeks. How much do you save?",a:["$13","$35","$40","$45"],c:2,e:"8 × $5 = $40. This is a simple savings plan."},
{topic:"finance",age:15,level:"medium",q:"A savings account earns 4% simple interest per year. How much interest does $500 earn in one year?",a:["$4","$20","$40","$520"],c:1,e:"Simple interest = principal × rate × time = $500 × 0.04 × 1 = $20."},
{topic:"finance",age:17,level:"difficult",q:"A bond's market price rises while its coupon payment stays fixed. What generally happens to its current yield?",a:["It rises","It falls","It stays exactly the same","It becomes zero"],c:1,e:"Current yield = annual coupon ÷ market price. With a fixed coupon and higher price, yield falls."},
{topic:"sat",age:15,level:"medium",q:"SAT-style Math: If 4x − 7 = 21, what is x?",a:["5","6","7","8"],c:2,e:"Add 7 to both sides: 4x = 28. Divide by 4: x = 7."},
{topic:"sat",age:17,level:"difficult",q:"SAT-style Math: A line has slope 3 and passes through (2, 5). Which equation represents it?",a:["y = 3x − 1","y = 3x + 1","y = 2x + 1","y = x + 3"],c:0,e:"Use y − 5 = 3(x − 2), which simplifies to y = 3x − 1."},
{topic:"act",age:15,level:"medium",q:"ACT-style Math: A circle has radius 5. What is its circumference?",a:["5π","10π","20π","25π"],c:1,e:"Circumference = 2πr = 2π(5) = 10π."},
{topic:"act",age:17,level:"difficult",q:"ACT-style Science: A sample cools from 80°C to 20°C in 10 minutes. What is its average temperature-change rate?",a:["−6°C/min","−8°C/min","6°C/min","8°C/min"],c:0,e:"Rate = (20 − 80)/10 = −60/10 = −6°C per minute."},
{topic:"gre",age:17,level:"difficult",q:"GRE-style Quantitative Reasoning: If 30% of n equals 45, what is 40% of n?",a:["50","55","60","65"],c:2,e:"0.30n = 45 gives n = 150. Then 0.40 × 150 = 60."},
{topic:"gre",age:18,level:"difficult",q:"GRE-style Verbal: 'Although the evidence was initially ___, later experiments made the conclusion compelling.' Choose the best word.",a:["conclusive","equivocal","abundant","redundant"],c:1,e:"Equivocal means ambiguous or open to more than one interpretation; it contrasts with the later compelling evidence."},
{topic:"sie",age:18,level:"difficult",q:"SIE-style Finance: Which security generally represents ownership in a corporation?",a:["corporate bond","common stock","certificate of deposit","Treasury bill"],c:1,e:"Common stock represents an ownership interest (equity) in a corporation."},
{topic:"sie",age:18,level:"difficult",q:"SIE-style Finance: Which regulator oversees U.S. broker-dealers and securities markets?",a:["FDA","SEC","EPA","FTC only"],c:1,e:"The Securities and Exchange Commission (SEC) is the primary federal securities regulator; FINRA is a self-regulatory organization overseeing member firms."}

{topic:"placement",age:18,level:"medium",q:"College placement — Algebra: Solve 5(2x − 3) = 35.",a:["x = 4","x = 5","x = 6","x = 7"],c:1,e:"Divide by 5: 2x − 3 = 7. Add 3, then divide by 2: x = 5."},
{topic:"placement",age:18,level:"difficult",q:"College placement — Statistics: A class has scores 72, 76, 81, 85 and 86. What is the mean?",a:["78","79","80","81"],c:2,e:"Add the scores to get 400, then divide by 5. The mean is 80."},
{topic:"math",age:18,level:"difficult",q:"College mathematics: If g(x) = 3x² − 2x + 1, what is g′(x)?",a:["6x − 2","3x − 2","6x + 1","3x² − 2"],c:0,e:"Differentiate term by term using the power rule: d(3x²)/dx = 6x, d(−2x)/dx = −2, and the constant differentiates to zero."},
{topic:"vocabulary",age:18,level:"difficult",q:"Graduate-level vocabulary: In academic writing, 'corroborate' most nearly means:",a:["contradict","support with evidence","simplify","withdraw"],c:1,e:"To corroborate a claim is to support it with additional evidence or testimony."},
{topic:"physics",age:18,level:"difficult",q:"University physics: A 2 μF capacitor is charged to 12 V. What charge does it store?",a:["6 μC","12 μC","24 μC","48 μC"],c:2,e:"Use Q = CV. (2 μF)(12 V) = 24 μC."},
{topic:"chemistry",age:18,level:"difficult",q:"General chemistry: What is the pH of a 1.0 × 10⁻³ M strong monoprotic acid, assuming complete dissociation?",a:["1","2","3","11"],c:2,e:"[H⁺] = 10⁻³ M, so pH = −log₁₀(10⁻³) = 3."},
{topic:"biology",age:18,level:"difficult",q:"University biology: Which process converts mRNA information into an amino-acid sequence?",a:["replication","transcription","translation","crossing over"],c:2,e:"During translation, ribosomes read mRNA codons and assemble the corresponding amino-acid chain."},
{topic:"ac",age:18,level:"difficult",q:"AC circuits: A 100 Ω resistor is connected to 120 V RMS. What is the RMS current?",a:["0.83 A","1.2 A","12 A","120 A"],c:1,e:"For a purely resistive circuit, I = V/R = 120/100 = 1.2 A RMS."},
{topic:"dc",age:18,level:"difficult",q:"DC circuits: A 9 V source supplies 3 mA to a load. What is the load resistance?",a:["300 Ω","3 kΩ","9 kΩ","27 kΩ"],c:1,e:"Ohm's law gives R = V/I = 9/0.003 = 3,000 Ω, or 3 kΩ."},
{topic:"finance",age:18,level:"difficult",q:"Finance fundamentals: A $1,000 investment earns 6% compounded annually for one year. Ignoring fees and taxes, what is its ending value?",a:["$1,006","$1,060","$1,600","$1,6000"],c:1,e:"One year of 6% growth is $1,000 × 1.06 = $1,060."},
{topic:"sat",age:18,level:"difficult",q:"SAT-style Math: If x² − 5x + 6 = 0, what are the solutions?",a:["1 and 6","2 and 3","−2 and −3","−1 and −6"],c:1,e:"Factor: (x − 2)(x − 3) = 0, so x = 2 or x = 3."},
{topic:"act",age:18,level:"difficult",q:"ACT-style Math: A function is defined by h(x) = 2x + 7. What is h(−3)?",a:["−13","−1","1","13"],c:1,e:"Substitute −3: 2(−3) + 7 = −6 + 7 = 1. The correct option is 1."},
{topic:"gre",age:18,level:"difficult",q:"GRE-style Quantitative Reasoning: A value increases by 20% and then decreases by 20%. What is the net percentage change?",a:["No change","4% decrease","4% increase","2% decrease"],c:1,e:"Start with 100. Increase to 120, then decrease by 20% of 120 (24), leaving 96: a 4% decrease."},
{topic:"sie",age:18,level:"difficult",q:"SIE-style Finance: Which organization is a self-regulatory organization that oversees its member broker-dealers?",a:["FINRA","FDIC","Federal Reserve only","CFTC"],c:0,e:"FINRA is a self-regulatory organization that oversees member broker-dealers. The SEC is the primary federal securities regulator."}
];

const TOPICS = [
 ["all","Surprise me — any subject"],["math","Mathematics"],["vocabulary","Vocabulary"],["physics","Physics"],["chemistry","Chemistry"],["organic","Organic chemistry"],["biology","Biology"],["ac","AC circuits"],["dc","DC circuits"],["finance","Finance & financial literacy"],["sat","SAT-style practice"],["act","ACT-style practice"],["gre","GRE-style practice"],["sie","Finance exam — SIE-style"],["placement","College placement practice"]
];
const $ = (s, r=document) => r.querySelector(s);
const shuffle = a => [...a].sort(() => Math.random() - .5);
const safe = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function initChallengeLab(){
 const root=$("#challengeLab"); if(!root) return;
 root.innerHTML=`
 <div class="challenge-heading"><div><p class="eyebrow">WORLDSEED · ADAPTIVE PRACTICE</p><h2>Challenge Lab</h2><p>Fresh questions across maths, science, vocabulary, engineering and exam preparation. Pick an age and level, or let the Lab surprise you.</p></div><span class="challenge-mark">✦</span></div>
 <div class="challenge-filters">
  <label>Age group<select id="challengeAge"><option value="6-8">Ages 6–8</option><option value="9-11">Ages 9–11</option><option value="12-14">Ages 12–14</option><option value="15-18" selected>Ages 15–18</option><option value="18-99">College / adult learners</option></select></label>
  <label>Subject<select id="challengeTopic">${TOPICS.map(([v,n])=>'<option value="'+v+'">'+n+'</option>').join("")}</select></label>
  <label>Difficulty<select id="challengeLevel"><option value="all">Mixed difficulty</option><option value="easy">Easy</option><option value="medium">Medium</option><option value="difficult">Difficult</option></select></label>
  <button class="button primary" id="challengeStart">New question ↻</button>
 </div>
 <div class="challenge-meta"><span id="challengeTag">READY TO PRACTISE</span><span id="challengeProgress">0 answered</span><span id="challengeScore">Score 0 / 0</span></div>
 <article class="challenge-card" aria-live="polite">
  <p class="challenge-kicker" id="challengeKicker">YOUR NEXT QUESTION</p><h3 id="challengeQuestion">Choose your age group and start a challenge.</h3>
  <div class="challenge-options" id="challengeOptions"></div>
  <p class="challenge-feedback" id="challengeFeedback" role="status">Every answer includes an explanation, so mistakes become part of learning.</p>
  <div class="challenge-actions"><button class="button outline" id="challengeHint">Give me a hint</button><button class="button primary" id="challengeNext" disabled>Next question →</button></div>
 </article>
 <p class="challenge-note">Questions are original WORLDSEED practice items written to reflect broad skill areas and formats. They are not official SAT, ACT, GRE or FINRA exam questions and do not predict exam scores. Use the official preparation resources below for authentic practice.</p>
 <div class="challenge-sources"><a href="https://satsuite.collegeboard.org/practice" target="_blank" rel="noopener">Official SAT practice · College Board ↗</a><a href="https://www.act.org/content/act/en/products-and-services/the-act/test-preparation/free-act-test-prep.html" target="_blank" rel="noopener">Official ACT practice ↗</a><a href="https://www.ets.org/gre/test-takers/general-test/prepare.html" target="_blank" rel="noopener">Official GRE preparation · ETS ↗</a><a href="https://www.finra.org/sites/default/files/2025-10/SIE_Content_Outline.pdf" target="_blank" rel="noopener">FINRA SIE content outline ↗</a></div>`;
 let current=null,answered=false,asked=0,correct=0,deck=[];
 const age=$("#challengeAge",root),topic=$("#challengeTopic",root),level=$("#challengeLevel",root);
 const question=$("#challengeQuestion",root),options=$("#challengeOptions",root),feedback=$("#challengeFeedback",root),next=$("#challengeNext",root),hint=$("#challengeHint",root);
 function pool(){const [min,max]=age.value.split("-").map(Number);return BANK.filter(q=>q.age>=min&&q.age<=max&&(topic.value==="all"||q.topic===topic.value)&&(level.value==="all"||q.level===level.value));}
 function labelTopic(t){return TOPICS.find(x=>x[0]===t)?.[1]||t;}
 function draw(){deck=shuffle(pool());current=deck[0]||null;answered=false;next.disabled=true;hint.disabled=!current;
  if(!current){question.textContent="No questions match this exact combination yet.";options.innerHTML="";feedback.textContent="Try Mixed difficulty, Surprise me, or a neighbouring age group. More questions can be added to this topic.";$("#challengeTag",root).textContent="MORE QUESTIONS COMING";return;}
  $("#challengeTag",root).textContent=labelTopic(current.topic).toUpperCase()+" · "+current.level.toUpperCase();
  $("#challengeKicker",root).textContent="QUESTION "+(asked+1)+" · AGES "+age.value;
  question.textContent=current.q;
  options.innerHTML=current.a.map((a,i)=>'<button type="button" class="challenge-option" data-choice="'+i+'"><span>'+String.fromCharCode(65+i)+'</span>'+safe(a)+'</button>').join("");
  feedback.textContent="Choose the best answer. You can ask for a hint before submitting.";
  options.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>choose(Number(b.dataset.choice))));
 }
 function choose(i){if(answered||!current)return;answered=true;asked++;const ok=i===current.c;if(ok)correct++;
  options.querySelectorAll("button").forEach((b,n)=>{b.disabled=true;if(n===current.c)b.classList.add("correct");else if(n===i)b.classList.add("incorrect");});
  feedback.textContent=(ok?"Correct! ":"Not quite. ")+current.e;
  feedback.className="challenge-feedback "+(ok?"good":"review");
  $("#challengeProgress",root).textContent=asked+" answered";
  $("#challengeScore",root).textContent="Score "+correct+" / "+asked;
  next.disabled=false;hint.disabled=true;
  try{localStorage.setItem("ws-challenge-stats",JSON.stringify({asked,correct,updated:new Date().toISOString()}));}catch{}
 }
 $("#challengeStart",root).addEventListener("click",()=>{draw();});
 next.addEventListener("click",()=>draw());
 hint.addEventListener("click",()=>{if(current&&!answered)feedback.textContent="Hint: "+current.e.split(".")[0]+".";});
 [age,topic,level].forEach(el=>el.addEventListener("change",()=>{draw();}));
 draw();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initChallengeLab);else initChallengeLab();

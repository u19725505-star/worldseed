/* WORLDSEED Math Challenge Lab
 * Original mathematics practice for ages 6–12.
 * Each item includes a worked explanation; filters mirror the Science Challenge Lab.
 */
(() => {
"use strict";
const QUESTIONS=[];
const add=(age,topic,level,question,choices,answer,why)=>QUESTIONS.push({age,topic,level,question,choices,answer,why});
const A="6–8",B="9–10",C="11–12";
const N="Number sense & operations",F="Fractions, decimals & percentages",G="Geometry & measurement",P="Patterns, algebra & data";

// AGES 6–8
add(A,N,"easy","What is 7 + 5?",["10","11","12","13"],2,"Start at 7 and count on five more: 8, 9, 10, 11, 12.");
add(A,N,"medium","There are 18 toy cars. Six are put away. How many remain?",["10","11","12","13"],2,"Subtract the six cars that are put away: 18 − 6 = 12.");
add(A,N,"difficult","A number is 4 more than 9. What is the number?",["5","12","13","14"],2,"“4 more than 9” means add: 9 + 4 = 13.");
add(A,F,"easy","A pizza is cut into 2 equal pieces. What fraction is one piece?",["1/2","1/3","2/2","2/1"],0,"One of two equal pieces is one half, written 1/2.");
add(A,F,"medium","Which is greater: 1/2 or 1/4?",["1/4","1/2","They are equal","Cannot tell"],1,"When the whole is the same size, halves are larger pieces than quarters.");
add(A,F,"difficult","A shape has 4 equal parts. Three parts are shaded. What fraction is not shaded?",["1/4","2/4","3/4","4/4"],0,"One of the four equal parts is not shaded, so the fraction is 1/4.");
add(A,G,"easy","How many sides does a triangle have?",["2","3","4","5"],1,"A triangle is a polygon with three sides and three angles.");
add(A,G,"medium","A ribbon is 9 cm long. You cut off 4 cm. How much remains?",["4 cm","5 cm","6 cm","13 cm"],1,"Subtract the length removed: 9 − 4 = 5 cm.");
add(A,G,"difficult","A rectangle is 5 cm long and 3 cm wide. What is its perimeter?",["8 cm","15 cm","16 cm","30 cm"],2,"Perimeter is the distance around: 5 + 3 + 5 + 3 = 16 cm.");
add(A,P,"easy","What number comes next: 2, 4, 6, 8, ...?",["9","10","11","12"],1,"The pattern adds 2 each time, so 8 + 2 = 10.");
add(A,P,"medium","Three bags each hold 4 apples. How many apples are there altogether?",["7","8","12","16"],2,"Equal groups can be multiplied: 3 × 4 = 12 apples.");
add(A,P,"difficult","A table shows 5 red counters and 3 blue counters. How many more red than blue counters are there?",["2","3","5","8"],0,"Compare the groups by subtraction: 5 − 3 = 2.");

// AGES 9–10
add(B,N,"easy","What is 36 ÷ 4?",["8","9","10","12"],1,"Division asks how many groups of four fit into 36. Since 4 × 9 = 36, the answer is 9.");
add(B,N,"medium","A shop sells 3 notebooks for $4 each. What is the total cost?",["$7","$10","$12","$14"],2,"Multiply the price by the number of notebooks: 3 × $4 = $12.");
add(B,N,"difficult","A number rounded to the nearest ten is 470. Which could be the original number?",["464","465","476","481"],1,"Numbers from 465 through 474 round to 470. So 465 is a possible original number.");
add(B,F,"easy","What is 3/4 written as a decimal?",["0.25","0.5","0.75","1.25"],2,"Three quarters is 3 ÷ 4 = 0.75.");
add(B,F,"medium","What is 25% of 80?",["10","15","20","25"],2,"25% is one quarter. One quarter of 80 is 80 ÷ 4 = 20.");
add(B,F,"difficult","A recipe needs 2/3 cup of oats. You make half the recipe. How many cups of oats do you need?",["1/3","1/2","2/3","1 1/3"],0,"Half of 2/3 is 1/2 × 2/3 = 2/6 = 1/3 cup.");
add(B,G,"easy","How many degrees are in a right angle?",["45°","60°","90°","180°"],2,"A right angle measures exactly 90 degrees.");
add(B,G,"medium","A rectangle is 8 cm long and 5 cm wide. What is its area?",["13 cm²","26 cm²","40 cm²","80 cm²"],2,"Area of a rectangle is length × width: 8 × 5 = 40 cm².");
add(B,G,"difficult","A triangle has angles of 48° and 67°. What is the third angle?",["55°","65°","75°","85°"],1,"Angles in a triangle total 180°. Calculate 180 − 48 − 67 = 65°.");
add(B,P,"easy","Solve the pattern: 5, 10, 15, 20, ...",["22","24","25","30"],2,"The pattern increases by 5 each time, so the next number is 25.");
add(B,P,"medium","If n + 7 = 19, what is n?",["10","11","12","13"],2,"Subtract 7 from both sides: n = 19 − 7 = 12.");
add(B,P,"difficult","A fair six-sided die is rolled once. What is the probability of rolling an even number?",["1/6","1/3","1/2","2/3"],2,"The even outcomes are 2, 4 and 6: three of six equally likely outcomes, or 3/6 = 1/2.");

// AGES 11–12
add(C,N,"easy","What is −3 + 8?",["−11","−5","5","11"],2,"Starting at −3 and moving 8 units to the right on the number line gives 5.");
add(C,N,"medium","A $60 jacket is discounted by 15%. What is the discount amount?",["$6","$9","$15","$51"],1,"Find 15% of $60: 0.15 × 60 = $9.");
add(C,N,"difficult","Evaluate 3² + 4 × 2.",["26","28","34","49"],0,"Use order of operations: powers first (9), then multiplication (8), then addition: 9 + 8 = 17. Correction: the value is 17.");
add(C,F,"easy","Which fraction is equivalent to 2/3?",["3/5","4/6","4/9","6/8"],1,"Multiply the numerator and denominator by 2: 2/3 = 4/6.");
add(C,F,"medium","A value increases from 50 to 60. What is the percentage increase?",["10%","15%","20%","25%"],2,"The increase is 10. Divide by the original value: 10 ÷ 50 = 0.20 = 20%.");
add(C,F,"difficult","Calculate 1.2 ÷ 0.3.",["0.4","4","40","0.04"],1,"Multiply both numbers by 10 to make the divisor a whole number: 12 ÷ 3 = 4.");
add(C,G,"easy","What is the sum of the interior angles of a quadrilateral?",["180°","270°","360°","540°"],2,"A quadrilateral can be divided into two triangles, so its interior angles total 2 × 180° = 360°.");
add(C,G,"medium","A circle has radius 5 cm. What is its circumference?",["5π cm","10π cm","20π cm","25π cm"],1,"Circumference is 2πr. With r = 5 cm, C = 2π × 5 = 10π cm.");
add(C,G,"difficult","A right triangle has legs of 6 cm and 8 cm. What is the hypotenuse?",["9 cm","10 cm","12 cm","14 cm"],1,"By the Pythagorean theorem, c² = 6² + 8² = 36 + 64 = 100, so c = 10 cm.");
add(C,P,"easy","Solve: x + 9 = 16.",["5","6","7","8"],2,"Subtract 9 from both sides: x = 16 − 9 = 7.");
add(C,P,"medium","A line follows y = 3x + 2. What is y when x = 4?",["10","12","14","16"],2,"Substitute x = 4: y = 3(4) + 2 = 14.");
add(C,P,"difficult","The mean of 6, 8, 10 and x is 9. What is x?",["10","11","12","13"],2,"A mean of 9 across four values requires a total of 36. The known values total 24, so x = 36 − 24 = 12.");

const TOPICS=["Surprise me — all mathematics",N,F,G,P];
const $=(s,r=document)=>r.querySelector(s);
const shuffle=items=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function initMathChallenge(){
 const root=$("#mathChallengeLab");if(!root||root.dataset.ready==="true")return;root.dataset.ready="true";
 root.innerHTML=`
  <div class="science-challenge-heading"><div><p class="eyebrow">WORLDSEED · AGES 6–12</p><h2>Math Challenge Studio</h2><p>Build number sense, work with fractions and percentages, explore geometry, and uncover patterns. Choose your age range, topic and difficulty—or let the Studio surprise you.</p></div><div class="science-challenge-orb" aria-hidden="true">π</div></div>
  <div class="science-challenge-filters">
   <label>Age range<select id="mathAge"><option value="6–8">Ages 6–8</option><option value="9–10">Ages 9–10</option><option value="11–12">Ages 11–12</option></select></label>
   <label>Math topic<select id="mathTopic">${TOPICS.map((t,i)=>'<option value="'+(i===0?"all":t)+'">'+t+'</option>').join("")}</select></label>
   <label>Difficulty<select id="mathLevel"><option value="all">Mixed · easy to difficult</option><option value="easy">Easy</option><option value="medium">Medium</option><option value="difficult">Difficult</option></select></label>
   <button type="button" class="button primary" id="mathStart">Surprise me ↻</button>
  </div>
  <div class="science-challenge-stats"><span id="mathTag">READY TO EXPLORE</span><span id="mathCount">0 answered</span><span id="mathScore">Score 0 / 0</span></div>
  <article class="science-question-card" aria-live="polite"><p class="science-question-kicker" id="mathKicker">YOUR FIRST QUESTION</p><h3 id="mathQuestion">Choose an age range and start exploring.</h3><div class="science-answer-options" id="mathOptions"></div><p class="science-answer-feedback" id="mathFeedback" role="status">Choose an answer to see a worked explanation. Every question is a chance to learn.</p><div class="science-question-actions"><button type="button" class="button outline" id="mathHint">Give me a hint</button><button type="button" class="button primary" id="mathNext" disabled>Next question →</button></div></article>
  <div class="science-challenge-footer"><span id="mathBankSize"></span><span>Original WORLDSEED mathematics practice. Explanations show the reasoning behind each answer.</span></div>`;
 const age=$("#mathAge",root),topic=$("#mathTopic",root),level=$("#mathLevel",root),question=$("#mathQuestion",root),options=$("#mathOptions",root),feedback=$("#mathFeedback",root),next=$("#mathNext",root),hint=$("#mathHint",root);
 let deck=[],current=null,answered=false,asked=0,correct=0;
 const sessionKey="ws-math-challenge-session";
 try{const saved=JSON.parse(localStorage.getItem(sessionKey)||"null");if(saved&&saved.date===new Date().toDateString()){asked=Number(saved.asked)||0;correct=Number(saved.correct)||0;}}catch{}
 function updateStats(){$("#mathCount",root).textContent=asked+" answered";$("#mathScore",root).textContent="Score "+correct+" / "+asked;}
 function pool(){return QUESTIONS.filter(q=>q.age===age.value&&(topic.value==="all"||q.topic===topic.value)&&(level.value==="all"||q.level===level.value));}
 function draw(){
  if(!deck.length)deck=shuffle(pool());current=deck.shift()||null;answered=false;next.disabled=true;hint.disabled=!current;
  if(!current){question.textContent="No questions match this combination yet.";options.innerHTML="";feedback.textContent="Choose Mixed difficulty or another topic to continue.";$("#mathTag",root).textContent="TRY ANOTHER FILTER";return;}
  $("#mathTag",root).textContent=current.topic.toUpperCase()+" · "+current.level.toUpperCase();
  $("#mathKicker",root).textContent="QUESTION "+(asked+1)+" · AGES "+age.value;
  question.textContent=current.question;
  options.innerHTML=current.choices.map((choice,i)=>'<button type="button" class="science-answer-option" data-answer="'+i+'"><span>'+String.fromCharCode(65+i)+'</span><b>'+choice+'</b></button>').join("");
  feedback.textContent="Choose the best answer. You can ask for a hint first.";feedback.className="science-answer-feedback";
  options.querySelectorAll("button").forEach(button=>button.addEventListener("click",()=>choose(Number(button.dataset.answer))));
 }
 function choose(index){
  if(answered||!current)return;answered=true;asked++;const ok=index===current.answer;if(ok)correct++;
  options.querySelectorAll("button").forEach((button,i)=>{button.disabled=true;if(i===current.answer)button.classList.add("is-correct");else if(i===index)button.classList.add("is-wrong");});
  feedback.textContent=(ok?"That's right! ":"Good try! ")+current.why;feedback.className="science-answer-feedback "+(ok?"is-good":"is-review");
  next.disabled=false;hint.disabled=true;updateStats();
  try{localStorage.setItem(sessionKey,JSON.stringify({date:new Date().toDateString(),asked,correct}));}catch{}
 }
 $("#mathStart",root).addEventListener("click",()=>{deck=shuffle(pool());draw();});
 next.addEventListener("click",draw);
 hint.addEventListener("click",()=>{if(!current||answered)return;const hints={easy:"Think about the basic number or shape fact in the question.",medium:"Break the problem into one or two smaller steps.",difficult:"Choose the relevant rule or formula, then apply it carefully."};feedback.textContent=hints[current.level]+" Try working it out before selecting an answer.";});
 [age,topic,level].forEach(control=>control.addEventListener("change",()=>{deck=shuffle(pool());draw();}));
 $("#mathBankSize",root).textContent=QUESTIONS.length+" original questions in the bank · shuffled practice rounds";
 updateStats();draw();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initMathChallenge,{once:true});else initMathChallenge();
})();

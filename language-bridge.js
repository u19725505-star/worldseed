(() => {
"use strict";
const $=s=>document.querySelector(s);
const LANGUAGES={
 en:{label:"YOUR LANGUAGE",english:"ENGLISH",locale:"en-US",dir:"ltr"},
 es:{label:"TU IDIOMA",english:"INGLÉS",locale:"es-ES",dir:"ltr"},
 ar:{label:"لغتك",english:"الإنجليزية",locale:"ar-SA",dir:"rtl"},
 hi:{label:"आपकी भाषा",english:"अंग्रेज़ी",locale:"hi-IN",dir:"ltr"},
 sw:{label:"LUGHA YAKO",english:"KIINGEREZA",locale:"sw-KE",dir:"ltr"},
 fr:{label:"VOTRE LANGUE",english:"ANGLAIS",locale:"fr-FR",dir:"ltr"},
 zh:{label:"你的语言",english:"英语",locale:"zh-CN",dir:"ltr"},
 it:{label:"LA TUA LINGUA",english:"INGLESE",locale:"it-IT",dir:"ltr"},
 de:{label:"DEINE SPRACHE",english:"ENGLISCH",locale:"de-DE",dir:"ltr"},
 nl:{label:"JOUW TAAL",english:"ENGELS",locale:"nl-NL",dir:"ltr"}
};
const LEVELS={easy:"Easy",medium:"Medium",difficult:"Difficult"};
const ENGLISH={
 easy:[["hello","Hello","A friendly greeting."],["water","Water","A liquid that people, animals, and plants need."],["house","House","A building where people live."],["book","Book","Pages with words or pictures to read."],["friend","Friend","A person you like and trust."]],
 medium:[["learn","Learn","To gain knowledge or a new skill."],["journey","Journey","A trip from one place to another."],["protect","Protect","To keep someone or something safe."],["question","Question","Words used to ask for information."],["community","Community","People who share a place or common interests."]],
 difficult:[["perseverance","Perseverance","Continuing to try despite difficulty."],["perspective","Perspective","A particular way of seeing or understanding something."],["sustainable","Sustainable","Able to continue without exhausting resources."],["hypothesis","Hypothesis","An explanation that can be tested."],["interdependence","Interdependence","A relationship in which parts depend on one another."]]
};
// Five carefully selected starter terms at each level, in every menu language.
const WORDS={
 en:{easy:["hello","water","house","book","friend"],medium:["learn","journey","protect","question","community"],difficult:["perseverance","perspective","sustainable","hypothesis","interdependence"]},
 es:{easy:["hola","agua","casa","libro","amigo"],medium:["aprender","viaje","proteger","pregunta","comunidad"],difficult:["perseverancia","perspectiva","sostenible","hipótesis","interdependencia"]},
 ar:{easy:["مرحبا","ماء","بيت","كتاب","صديق"],medium:["تعلّم","رحلة","حماية","سؤال","مجتمع"],difficult:["المثابرة","منظور","مستدام","فرضية","ترابط"]},
 hi:{easy:["नमस्ते","पानी","घर","किताब","दोस्त"],medium:["सीखना","यात्रा","सुरक्षा","प्रश्न","समुदाय"],difficult:["दृढ़ता","परिप्रेक्ष्य","टिकाऊ","परिकल्पना","परस्पर निर्भरता"]},
 sw:{easy:["habari","maji","nyumba","kitabu","rafiki"],medium:["kujifunza","safari","kulinda","swali","jamii"],difficult:["uvumilivu","mtazamo","endelevu","dhahania","kutegemeana"]},
 fr:{easy:["bonjour","eau","maison","livre","ami"],medium:["apprendre","voyage","protéger","question","communauté"],difficult:["persévérance","perspective","durable","hypothèse","interdépendance"]},
 zh:{easy:["你好","水","家","书","朋友"],medium:["学习","旅行","保护","问题","社区"],difficult:["坚持不懈","视角","可持续的","假设","相互依存"]},
 it:{easy:["ciao","acqua","casa","libro","amico"],medium:["imparare","viaggio","proteggere","domanda","comunità"],difficult:["perseveranza","prospettiva","sostenibile","ipotesi","interdipendenza"]},
 de:{easy:["hallo","Wasser","Haus","Buch","Freund"],medium:["lernen","Reise","schützen","Frage","Gemeinschaft"],difficult:["Ausdauer","Perspektive","nachhaltig","Hypothese","Wechselwirkung"]},
 nl:{easy:["hallo","water","huis","boek","vriend"],medium:["leren","reis","beschermen","vraag","gemeenschap"],difficult:["doorzettingsvermogen","perspectief","duurzaam","hypothese","wederzijdse afhankelijkheid"]}
};
const SENTENCE={
 en:w=>"I am learning the word “"+w+"”.",
 es:w=>"Estoy aprendiendo la palabra «"+w+"».",
 ar:w=>"أنا أتعلم كلمة «"+w+"».",
 hi:w=>"मैं «"+w+"» शब्द सीख रहा/रही हूँ।",
 sw:w=>"Ninajifunza neno “"+w+"”.",
 fr:w=>"J'apprends le mot « "+w+" ».",
 zh:w=>"我正在学习“"+w+"”这个词。",
 it:w=>"Sto imparando la parola «"+w+"».",
 de:w=>"Ich lerne das Wort „"+w+"“.",
 nl:w=>"Ik leer het woord ‘"+w+"’."
};
const VOCAB=Object.fromEntries(Object.entries(WORDS).map(([code,levels])=>[code,Object.fromEntries(Object.entries(levels).map(([level,words])=>[level,words.map((native,i)=>[native,ENGLISH[level][i][1],ENGLISH[level][i][2],SENTENCE[code](native)])]))]));
function init(){
 const select=$("#languageSelect"),level=$("#languageLevel"),word=$("#nativeWord"),meaning=$("#wordMeaning"),example=$("#wordExample"),read=$("#readWord"),note=$("#languageStatus"),count=$("#vocabularyCount"),english=$("#englishWord"),prev=$("#previousWord"),next=$("#nextWord");
 if(!select||!level||!word||!meaning||!read||!note||!count||!english||!prev||!next)return;
 // Enforce the supported-language list even if Safari restores an older cached HTML document.
 for(const option of [...select.options])if(!Object.prototype.hasOwnProperty.call(LANGUAGES,option.value))option.remove();
 if(!Object.prototype.hasOwnProperty.call(LANGUAGES,select.value))select.value="en";
 const labels=[...document.querySelectorAll(".word-bridge small")];let index=0;
 const getWords=()=>VOCAB[select.value]?.[level.value]||VOCAB.en[level.value];
 function render(){
  const code=select.value,item=LANGUAGES[code]||LANGUAGES.en,words=getWords(),entry=words[index];
  word.textContent=entry[0];english.textContent=entry[1];meaning.textContent=entry[2];example.textContent=entry[3];
  word.lang=item.locale;meaning.lang="en";example.lang=item.locale;
  word.dir=item.dir;meaning.dir="ltr";example.dir=item.dir;
  if(labels[0])labels[0].textContent=item.label;if(labels[1])labels[1].textContent=item.english;
  note.dataset.language=code;
  note.textContent="Selected: "+select.options[select.selectedIndex].textContent+". Pronunciation uses a device voice when one is installed; written vocabulary remains available without a voice.";
  count.textContent=LEVELS[level.value]+" · Word "+(index+1)+" of "+words.length;
  // Wrap around so Previous and Next are always usable.
  prev.disabled=false;next.disabled=false;
  read.textContent=code==="es"?"🔊 Escuchar esta palabra":code==="hi"?"🔊 यह शब्द सुनें":"🔊 Hear this word";
 }
 function applySaved(){let saved="en";try{saved=localStorage.getItem("ws-language")||"en"}catch{}if([...select.options].some(o=>o.value===saved))select.value=saved;else select.value="en";}
 applySaved();render();
 select.addEventListener("change",()=>{index=0;try{localStorage.setItem("ws-language",select.value)}catch{}render()});
 level.addEventListener("change",()=>{index=0;render()});
 prev.addEventListener("click",()=>{const words=getWords();index=(index-1+words.length)%words.length;render()});
 next.addEventListener("click",()=>{const words=getWords();index=(index+1)%words.length;render()});
 read.addEventListener("click",()=>{
  const item=LANGUAGES[select.value]||LANGUAGES.en;
  if(!("speechSynthesis"in window)||!("SpeechSynthesisUtterance"in window)){note.textContent="Read-aloud is not supported in this browser. The written vocabulary remains available.";return;}
  const engine=window.speechSynthesis;engine.cancel();
  const utterance=new SpeechSynthesisUtterance(word.textContent);utterance.lang=item.locale;utterance.rate=.82;
  const voices=engine.getVoices()||[];
  const voice=voices.find(v=>v.lang&&v.lang.toLowerCase()===item.locale.toLowerCase())||voices.find(v=>v.lang&&v.lang.toLowerCase().split("-")[0]===select.value);
  if(voice)utterance.voice=voice;
  note.textContent=voice?"Using "+voice.lang+" device voice.":"No "+item.locale+" voice is installed. Text and meaning still work; install a compatible device voice for pronunciation.";
  utterance.onerror=e=>{note.textContent="Speech playback failed ("+(e.error||"browser error")+"). The written vocabulary remains available.";};
  engine.speak(utterance);
 });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
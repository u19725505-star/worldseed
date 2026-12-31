(() => {
"use strict";
const $ = (s) => document.querySelector(s);
const LANGUAGES = {
 en:{label:"YOUR LANGUAGE",english:"ENGLISH",locale:"en-US",dir:"ltr",fallback:["Curiosity","A wish to learn, explore, and understand something."]},
 es:{label:"TU IDIOMA",english:"INGLÉS",locale:"es-ES",dir:"ltr",fallback:["Curiosidad","El deseo de aprender, explorar y comprender algo."]},
 ar:{label:"لغتك",english:"الإنجليزية",locale:"ar-SA",dir:"rtl",fallback:["فضول","الرغبة في التعلّم والاستكشاف وفهم الأشياء."]},
 hi:{label:"आपकी भाषा",english:"अंग्रेज़ी",locale:"hi-IN",dir:"ltr",fallback:["जिज्ञासा","सीखने, खोजने और समझने की इच्छा।"]},
 sw:{label:"LUGHA YAKO",english:"KIINGEREZA",locale:"sw-KE",dir:"ltr",fallback:["Udadisi","Hamu ya kujifunza, kuchunguza na kuelewa."]},
 fr:{label:"VOTRE LANGUE",english:"ANGLAIS",locale:"fr-FR",dir:"ltr",fallback:["Curiosité","Le désir d'apprendre, d'explorer et de comprendre."]},
 zh:{label:"你的语言",english:"英语",locale:"zh-CN",dir:"ltr",fallback:["好奇心","想要学习、探索和理解事物的愿望。"]},
 it:{label:"LA TUA LINGUA",english:"INGLESE",locale:"it-IT",dir:"ltr",fallback:["Curiosità","Il desiderio di imparare, esplorare e capire qualcosa."]},
 de:{label:"DEINE SPRACHE",english:"ENGLISCH",locale:"de-DE",dir:"ltr",fallback:["Neugier","Der Wunsch, etwas zu lernen, zu erkunden und zu verstehen."]},
 nl:{label:"JOUW TAAL",english:"ENGELS",locale:"nl-NL",dir:"ltr",fallback:["Nieuwsgierigheid","De wens om iets te leren, te ontdekken en te begrijpen."]}
};
// Each entry: translated word, English meaning, translated explanation, example in the target language.
const VOCAB = {
 hi:{
  easy:[["नमस्ते","Hello","मित्रतापूर्ण अभिवादन।","नमस्ते दोस्त!"],["पानी","Water","सभी जीवों के लिए आवश्यक तरल।","पौधों को बढ़ने के लिए पानी चाहिए।"],["किताब","Book","पढ़ने के लिए लिखी या छपी सामग्री।","मैं एक किताब पढ़ता हूँ।"],["दोस्त","Friend","एक व्यक्ति जिसके साथ अच्छा संबंध हो।","मेरा दोस्त आज आया।"],["धन्यवाद","Thank you","आभार जताने वाले शब्द।","मेरी मदद करने के लिए धन्यवाद।"]],
  medium:[["परिवार","Family","आपस में जुड़े लोगों का समूह।","मेरा परिवार साथ समय बिताता है।"],["स्वास्थ्य","Health","शरीर और मन की अच्छी अवस्था।","अच्छा भोजन स्वास्थ्य के लिए ज़रूरी है।"],["पर्यावरण","Environment","हमारे आसपास की प्राकृतिक और सामाजिक दुनिया।","हमें पर्यावरण साफ़ रखना चाहिए।"],["अन्वेषण","Explore","नई चीज़ों को खोजने और समझने की प्रक्रिया।","विद्यार्थी नए विचारों का अन्वेषण करते हैं।"],["समाधान","Solution","किसी समस्या का उत्तर या उपाय।","हमने समस्या का समाधान खोज लिया।"]],
  difficult:[["ज़िम्मेदारी","Responsibility","किसी काम या कर्तव्य के लिए जवाबदेही।","टीम के हर सदस्य की अपनी ज़िम्मेदारी है।"],["लचीलापन","Resilience","कठिनाई के बाद फिर से आगे बढ़ने की क्षमता।","लचीलापन हमें चुनौतियों से उबरने में मदद करता है।"],["विविधता","Diversity","अलग-अलग विशेषताओं और विचारों की मौजूदगी।","विविधता समाज को समृद्ध बनाती है।"],["तर्कशक्ति","Reasoning","प्रमाण और तर्क से निष्कर्ष तक पहुँचने की प्रक्रिया।","तर्कशक्ति बेहतर निर्णय लेने में मदद करती है।"],["पारस्परिक","Mutual","दो या अधिक पक्षों द्वारा साझा किया गया।","पारस्परिक सम्मान सहयोग बढ़ाता है।"]]
 }
};
const LEVELS={easy:"Easy",medium:"Medium",difficult:"Difficult"};
function init(){
 const select=$("#languageSelect"),level=$("#languageLevel"),word=$("#nativeWord"),meaning=$("#wordMeaning"),example=$("#wordExample"),read=$("#readWord"),note=$("#languageStatus"),count=$("#vocabularyCount"),english=$("#englishWord"),prev=$("#previousWord"),next=$("#nextWord");
 if(!select||!level||!word||!meaning||!read||!note||!count||!english||!prev||!next)return;
 const labels=[...document.querySelectorAll(".word-bridge small")];
 let index=0;
 const getWords=code=>VOCAB[code]?.[level.value]||[[LANGUAGES[code]?.fallback?.[0]||"Curiosity","Curiosity",LANGUAGES[code]?.fallback?.[1]||"The wish to learn and understand.",""]];
 function render(){
  const code=select.value,item=LANGUAGES[code]||LANGUAGES.en,words=getWords(code),entry=words[index];
  word.textContent=entry[0];english.textContent=entry[1];meaning.textContent=entry[2];example.textContent=entry[3]||"";
  word.lang=item.locale;meaning.lang=item.locale;example.lang=item.locale;
  word.dir=item.dir;meaning.dir=item.dir;example.dir=item.dir;
  if(labels[0])labels[0].textContent=item.label;if(labels[1])labels[1].textContent=item.english;
  note.dataset.language=code;note.textContent="Selected: "+select.options[select.selectedIndex].textContent+". Pronunciation uses a device voice when one is installed; written vocabulary remains available without a voice.";
  count.textContent=LEVELS[level.value]+" · Word "+(index+1)+" of "+words.length;
  prev.disabled=index===0;next.disabled=index===words.length-1;
  read.textContent=code==="es"?"🔊 Escuchar esta palabra":code==="hi"?"🔊 यह शब्द सुनें":"🔊 Hear this word";
 }
 function applySaved(){let saved="en";try{saved=localStorage.getItem("ws-language")||"en"}catch{}if([...select.options].some(o=>o.value===saved))select.value=saved;else select.value="en";}
 applySaved();render();
 select.addEventListener("change",()=>{index=0;try{localStorage.setItem("ws-language",select.value)}catch{}render()});
 level.addEventListener("change",()=>{index=0;render()});
 prev.addEventListener("click",()=>{index=Math.max(0,index-1);render()});
 next.addEventListener("click",()=>{index=Math.min(getWords(select.value).length-1,index+1);render()});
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
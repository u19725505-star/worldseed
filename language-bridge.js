(() => {
"use strict";
const $ = s => document.querySelector(s);
function initLanguageBridge(){
 const select=$("#languageSelect"),word=$("#nativeWord"),meaning=$("#wordMeaning"),read=$("#readWord"),note=$(".practice-panel .muted-note"),quick=$("#spanishQuickPick");
 if(!select||!word||!meaning||!read||!note)return;
 const languages={
 en:{word:"Curiosity",meaning:"A wish to learn, explore, and understand something.",labels:["YOUR LANGUAGE","ENGLISH"],button:"🔊 Hear this word",note:"Choose a language to see its word and meaning. Speech depends on voices available on your device.",locale:"en-US"},
 es:{word:"Curiosidad",meaning:"El deseo de aprender, explorar y comprender algo.",labels:["TU IDIOMA","INGLÉS"],button:"🔊 Escuchar esta palabra",note:"Español está seleccionado. La pronunciación depende de las voces instaladas en tu dispositivo.",locale:"es-ES"},
 ar:{word:"فضول",meaning:"الرغبة في التعلّم والاستكشاف وفهم الأشياء.",labels:["لغتك","الإنجليزية"],button:"🔊 استمع إلى الكلمة",note:"اختر العربية لعرض الكلمة ومعناها. يعتمد النطق على الأصوات المتاحة على جهازك.",locale:"ar-SA"},
 bn:{word:"কৌতূহল",meaning:"শেখার, অনুসন্ধান করার এবং কিছু বোঝার ইচ্ছা।",labels:["আপনার ভাষা","ইংরেজি"],button:"🔊 শব্দটি শুনুন",note:"বাংলা নির্বাচিত হয়েছে। শব্দ ও অর্থ দেখুন। উচ্চারণ ডিভাইসে উপলভ্য কণ্ঠের ওপর নির্ভর করে।",locale:"bn-BD"},
 ne:{word:"जिज्ञासा",meaning:"सिक्ने, खोज्ने र कुनै कुरा बुझ्ने इच्छा।",labels:["तपाईंको भाषा","अङ्ग्रेजी"],button:"🔊 यो शब्द सुन्नुहोस्",note:"नेपाली चयन गरिएको छ। शब्द र अर्थ देखें। आवाज उपकरणमा उपलब्ध आवाजमा निर्भर हुन्छ।",locale:"ne-NP"},
 hi:{word:"जिज्ञासा",meaning:"सीखने, खोजने और समझने की इच्छा।",labels:["आपकी भाषा","अंग्रेज़ी"],button:"🔊 यह शब्द सुनें",note:"हिन्दी चुनी गई है। उच्चारण आपके डिवाइस पर उपलब्ध आवाज़ों पर निर्भर करता है।",locale:"hi-IN"},
 ur:{word:"تجسس",meaning:"سیکھنے، دریافت کرنے اور کسی چیز کو سمجھنے کی خواہش۔",labels:["آپ کی زبان","انگریزی"],button:"🔊 یہ لفظ سنیں",note:"اردو منتخب ہے۔ لفظ اور معنی دیکھیں۔ آواز آپ کے آلے پر دستیاب زبان کی آوازوں پر منحصر ہے۔",locale:"ur-PK"},
 sw:{word:"Udadisi",meaning:"Hamu ya kujifunza, kuchunguza na kuelewa.",labels:["LUGHA YAKO","KIINGEREZA"],button:"🔊 Sikiliza neno",note:"Kiswahili kimechaguliwa. Matamshi hutegemea sauti zinazopatikana kwenye kifaa chako.",locale:"sw-KE"},
 fr:{word:"Curiosité",meaning:"Le désir d'apprendre, d'explorer et de comprendre.",labels:["VOTRE LANGUE","ANGLAIS"],button:"🔊 Écouter ce mot",note:"Le français est sélectionné. La prononciation dépend des voix installées sur votre appareil.",locale:"fr-FR"},
 zh:{word:"好奇心",meaning:"想要学习、探索和理解事物的愿望。",labels:["你的语言","英语"],button:"🔊 听这个词",note:"已选择中文。发音取决于设备上可用的语音。",locale:"zh-CN"},
 it:{word:"Curiosità",meaning:"Il desiderio di imparare, esplorare e capire qualcosa.",labels:["LA TUA LINGUA","INGLESE"],button:"🔊 Ascolta questa parola",note:"È stato selezionato l'italiano. La pronuncia dipende dalle voci disponibili sul dispositivo.",locale:"it-IT"},
 de:{word:"Neugier",meaning:"Der Wunsch, etwas zu lernen, zu erkunden und zu verstehen.",labels:["DEINE SPRACHE","ENGLISCH"],button:"🔊 Wort anhören",note:"Deutsch ist ausgewählt. Die Aussprache hängt von den auf deinem Gerät verfügbaren Stimmen ab.",locale:"de-DE"},
 nl:{word:"Nieuwsgierigheid",meaning:"De wens om iets te leren, te ontdekken en te begrijpen.",labels:["JOUW TAAL","ENGELS"],button:"🔊 Luister naar dit woord",note:"Nederlands is geselecteerd. De uitspraak hangt af van de stemmen op je apparaat.",locale:"nl-NL"}
 };
 const labels=document.querySelectorAll(".word-bridge small");
 function apply(code){
  const key=Object.prototype.hasOwnProperty.call(languages,code)?code:"en",item=languages[key],rtl=key==="ur"||key==="ar";
  select.value=key;word.textContent=item.word;meaning.textContent=item.meaning;
  word.lang=item.locale;meaning.lang=item.locale;word.dir=rtl?"rtl":"ltr";meaning.dir=rtl?"rtl":"ltr";
  if(labels[0])labels[0].textContent=item.labels[0];if(labels[1])labels[1].textContent=item.labels[1];
  read.textContent=item.button;note.textContent=item.note;note.dataset.language=key;
  try{localStorage.setItem("ws-language",key)}catch{}
  document.documentElement.lang="en";document.documentElement.dir="ltr";
 }
 let saved="en";try{saved=localStorage.getItem("ws-language")||"en"}catch{}apply(saved);
 select.addEventListener("change",()=>apply(select.value));
 if(quick)quick.addEventListener("click",()=>{apply("es");note.scrollIntoView?.({block:"nearest",behavior:"smooth"})});
 read.addEventListener("click",()=>{
  const code=select.value,item=languages[code]||languages.en;
  if(!("speechSynthesis"in window)||!("SpeechSynthesisUtterance"in window)){note.textContent="Read-aloud is not supported in this browser. The written translation remains available.";return}
  const engine=window.speechSynthesis;
  try{
   engine.cancel();const utterance=new SpeechSynthesisUtterance(word.textContent);utterance.lang=item.locale;utterance.rate=.82;
   let voice=null;try{const voices=engine.getVoices()||[];voice=voices.find(v=>v.lang&&v.lang.toLowerCase()===item.locale.toLowerCase())||voices.find(v=>v.lang&&v.lang.toLowerCase().split("-")[0]===code)}catch{}
   if(voice)utterance.voice=voice;
   note.textContent="Requesting "+item.locale+" speech…";
   utterance.onstart=()=>{note.textContent="Playing "+item.locale+" pronunciation."};
   utterance.onend=()=>{note.textContent="Pronunciation finished."};
   utterance.onerror=e=>{note.textContent="Speech playback failed ("+(e.error||"browser error")+"). The written word and meaning remain available."};
   engine.speak(utterance);
  }catch(e){note.textContent="Speech could not start: "+(e?.message||"browser error")+". The written translation remains available."}
 });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initLanguageBridge,{once:true});else initLanguageBridge();
})();
(() => {
"use strict";
const $ = (s) => document.querySelector(s);
function initLanguageBridge() {
 const select=$("#languageSelect"), word=$("#nativeWord"), meaning=$("#wordMeaning");
 const read=$("#readWord"), note=$(".practice-panel .muted-note"), spanishQuickPick=$("#spanishQuickPick");
 if(!select||!word||!meaning||!read||!note) return;
 const languages={
  en:{word:"Curiosity",meaning:"A wish to learn, explore, and understand something.",labels:["YOUR LANGUAGE","ENGLISH"],button:"🔊 Hear this word",note:"Choose a language to see the word and its meaning. Speech depends on the voices available on your device.",locale:"en-US"},
  bn:{word:"কৌতূহল",meaning:"শেখার, অনুসন্ধান করার এবং কিছু বোঝার ইচ্ছা।",labels:["আপনার ভাষা","ইংরেজি"],button:"🔊 শব্দটি শুনুন",note:"বাংলা শব্দ ও অর্থ দেখতে ভাষা নির্বাচন করুন। উচ্চারণের জন্য আপনার ডিভাইসে বাংলা কণ্ঠস্বর থাকতে হবে।",locale:"bn-BD"},
  ne:{word:"जिज्ञासा",meaning:"सिक्ने, खोज्ने र कुनै कुरा बुझ्ने इच्छा।",labels:["तपाईंको भाषा","अङ्ग्रेजी"],button:"🔊 यो शब्द सुन्नुहोस्",note:"नेपाली शब्द र अर्थ हेर्न भाषा छान्नुहोस्। आवाजका लागि उपकरणमा नेपाली स्वर उपलब्ध हुनुपर्छ।",locale:"ne-NP"},
  ur:{word:"تجسس",meaning:"سیکھنے، دریافت کرنے اور کسی چیز کو سمجھنے کی خواہش۔",labels:["آپ کی زبان","انگریزی"],button:"🔊 یہ لفظ سنیں",note:"اردو لفظ اور معنی دیکھنے کے لیے زبان منتخب کریں۔ آواز کے لیے آپ کے آلے میں اردو کی آواز دستیاب ہونی چاہیے۔",locale:"ur-PK"},
  ar:{word:"فضول",meaning:"رغبة في التعلّم والاستكشاف وفهم الأشياء.",labels:["لغتك","الإنجليزية"],button:"🔊 استمع إلى الكلمة",note:"اختر لغة لعرض الكلمة ومعناها.",locale:"ar-SA"},
  hi:{word:"जिज्ञासा",meaning:"सीखने, खोजने और समझने की इच्छा।",labels:["आपकी भाषा","अंग्रेज़ी"],button:"🔊 यह शब्द सुनें",note:"शब्द और अर्थ देखने के लिए भाषा चुनें।",locale:"hi-IN"},
  sw:{word:"Udadisi",meaning:"Hamu ya kujifunza, kuchunguza na kuelewa.",labels:["LUGHA YAKO","KIINGEREZA"],button:"🔊 Sikiliza neno",note:"Chagua lugha ili kuona neno na maana yake.",locale:"sw-KE"},
  fr:{word:"Curiosité",meaning:"Le désir d'apprendre, d'explorer et de comprendre.",labels:["VOTRE LANGUE","ANGLAIS"],button:"🔊 Écouter ce mot",note:"Choisissez une langue pour voir le mot et sa signification.",locale:"fr-FR"},
  es:{word:"Curiosidad",meaning:"El deseo de aprender, explorar y comprender algo.",labels:["TU IDIOMA","INGLÉS"],button:"🔊 Escuchar esta palabra",note:"Elige español para ver la palabra, su significado y practicar la pronunciación. La voz depende de las voces instaladas en tu dispositivo.",locale:"es-ES"}
 };
 const labels=document.querySelectorAll(".word-bridge small");
 function apply(code){
  const item=languages[code]||languages.en;
  select.value=languages[code]?code:"en";
  word.textContent=item.word; meaning.textContent=item.meaning;
  word.lang=code;meaning.lang=code;
  word.dir=code==="ur"||code==="ar"?"rtl":"ltr";meaning.dir=word.dir;
  if(labels[0])labels[0].textContent=item.labels[0];
  if(labels[1])labels[1].textContent=item.labels[1];
  read.textContent=item.button;note.textContent=item.note;
  select.setAttribute("aria-label","Learning language / Idioma de aprendizaje");
  try{localStorage.setItem("ws-language",code);}catch{}
  document.documentElement.lang="en";
  document.documentElement.dir="ltr";
 }
 let saved="en";try{saved=localStorage.getItem("ws-language")||"en";}catch{}
 apply(languages[saved]?saved:"en");
 select.addEventListener("change",()=>apply(select.value));
 if(spanishQuickPick)spanishQuickPick.addEventListener("click",()=>{select.value="es";apply("es");note.scrollIntoView?.({block:"nearest",behavior:"smooth"});});
 read.addEventListener("click",()=>{
  const code=select.value,item=languages[code]||languages.en;
  if(!("speechSynthesis" in window)||!("SpeechSynthesisUtterance" in window)){
   note.textContent="Read-aloud is not supported in this browser. The written translation is still available.";return;
  }
  const engine=window.speechSynthesis;
  engine.cancel();
  const utterance=new SpeechSynthesisUtterance(word.textContent);
  utterance.lang=item.locale;utterance.rate=.82;
  const voices=engine.getVoices();
  const voice=voices.find(v=>v.lang.toLowerCase()===item.locale.toLowerCase())||
   voices.find(v=>v.lang.toLowerCase().split("-")[0]===code);
  if(voice)utterance.voice=voice;
  note.textContent=voice?"Starting "+item.locale+" pronunciation…":"No exact "+item.locale+" voice is listed. Trying your device's language fallback…";
  utterance.onstart=()=>{note.textContent="Playing "+item.locale+" pronunciation"+(voice?" with "+voice.name:" using the browser's selected voice")+".";
   };
  utterance.onend=()=>{note.textContent="Pronunciation finished. Select another language or listen again.";};
  utterance.onerror=(event)=>{note.textContent="Voice playback failed ("+(event.error||"unknown error")+"). Check your device's Speech/Spoken Content voices and try again. The written translation remains available.";};
  try{engine.speak(utterance);}catch(error){note.textContent="Voice playback could not start: "+(error.message||"browser error")+". The written translation remains available.";}
 });
 // Keep Spanish visibly discoverable even before opening the selector.
 const intro=$(".practice-panel > p:not(.eyebrow)");
 if(intro)intro.textContent="Choose a language from the list, or use the visible Español · Switch to Spanish button. नेपाली (Nepali), বাংলা (Bengali) and اردو (Urdu) are also available.";
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initLanguageBridge);else initLanguageBridge();
})();
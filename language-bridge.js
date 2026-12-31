(() => {
"use strict";
const $ = (s) => document.querySelector(s);
const LANGUAGES = {
 en:{label:"YOUR LANGUAGE",english:"ENGLISH",locale:"en-US",dir:"ltr",fallback:["Curiosity","A wish to learn, explore, and understand something."]},
 es:{label:"TU IDIOMA",english:"INGLÉS",locale:"es-ES",dir:"ltr",fallback:["Curiosidad","El deseo de aprender, explorar y comprender algo."]},
 ar:{label:"لغتك",english:"الإنجليزية",locale:"ar-SA",dir:"rtl",fallback:["فضول","الرغبة في التعلّم والاستكشاف وفهم الأشياء."]},
 bn:{label:"আপনার ভাষা",english:"ইংরেজি",locale:"bn-BD",dir:"ltr",fallback:["কৌতূহল","শেখার, অনুসন্ধান করার এবং কিছু বোঝার ইচ্ছা।"]},
 ne:{label:"तपाईंको भाषा",english:"अङ्ग्रेजी",locale:"ne-NP",dir:"ltr",fallback:["जिज्ञासा","सिक्ने, खोज्ने र कुनै कुरा बुझ्ने इच्छा।"]},
 hi:{label:"आपकी भाषा",english:"अंग्रेज़ी",locale:"hi-IN",dir:"ltr",fallback:["जिज्ञासा","सीखने, खोजने और समझने की इच्छा।"]},
 ur:{label:"آپ کی زبان",english:"انگریزی",locale:"ur-PK",dir:"rtl",fallback:["تجسس","سیکھنے، دریافت کرنے اور کسی چیز کو سمجھنے کی خواہش۔"]},
 sw:{label:"LUGHA YAKO",english:"KIINGEREZA",locale:"sw-KE",dir:"ltr",fallback:["Udadisi","Hamu ya kujifunza, kuchunguza na kuelewa."]},
 fr:{label:"VOTRE LANGUE",english:"ANGLAIS",locale:"fr-FR",dir:"ltr",fallback:["Curiosité","Le désir d'apprendre, d'explorer et de comprendre."]},
 zh:{label:"你的语言",english:"英语",locale:"zh-CN",dir:"ltr",fallback:["好奇心","想要学习、探索和理解事物的愿望。"]},
 it:{label:"LA TUA LINGUA",english:"INGLESE",locale:"it-IT",dir:"ltr",fallback:["Curiosità","Il desiderio di imparare, esplorare e capire qualcosa."]},
 de:{label:"DEINE SPRACHE",english:"ENGLISCH",locale:"de-DE",dir:"ltr",fallback:["Neugier","Der Wunsch, etwas zu lernen, zu erkunden und zu verstehen."]},
 nl:{label:"JOUW TAAL",english:"ENGELS",locale:"nl-NL",dir:"ltr",fallback:["Nieuwsgierigheid","De wens om iets te leren, te ontdekken en te begrijpen."]}
};
// Each entry: translated word, English meaning, translated explanation, example in the target language.
const VOCAB = {
 bn:{
  easy:[["হ্যালো","Hello","বন্ধুত্বপূর্ণ অভিবাদন।","হ্যালো বন্ধু!"],["পানি","Water","সব জীবের প্রয়োজনীয় তরল।","গাছের বেড়ে উঠতে পানি লাগে।"],["বই","Book","পড়ার জন্য লেখা বা ছাপা পৃষ্ঠা।","আমি একটি বই পড়ি।"],["বন্ধু","Friend","যার সঙ্গে ভালো সম্পর্ক আছে।","আমার বন্ধু আজ এসেছে।"],["ধন্যবাদ","Thank you","কৃতজ্ঞতা প্রকাশের শব্দ।","সাহায্য করার জন্য ধন্যবাদ।"]],
  medium:[["পরিবার","Family","সম্পর্কিত মানুষের একটি দল।","আমার পরিবার একসঙ্গে সময় কাটায়।"],["স্বাস্থ্য","Health","শরীর ও মনের সুস্থ অবস্থা।","ভালো খাবার স্বাস্থ্যের জন্য জরুরি।"],["পরিবেশ","Environment","আমাদের চারপাশের প্রাকৃতিক ও সামাজিক জগৎ।","আমাদের পরিবেশ পরিষ্কার রাখা উচিত।"],["অনুসন্ধান","Explore","নতুন কিছু খুঁজে দেখা বা জানা।","শিক্ষার্থীরা নতুন ধারণা অনুসন্ধান করে।"],["সমাধান","Solution","কোনো সমস্যার উত্তর বা উপায়।","আমরা সমস্যার সমাধান খুঁজে পেলাম।"]],
  difficult:[["দায়িত্ব","Responsibility","কোনো কাজ বা কর্তব্যের জন্য জবাবদিহি।","দলের প্রত্যেকের নিজস্ব দায়িত্ব আছে।"],["সহনশীলতা","Resilience","কঠিন পরিস্থিতি থেকে ঘুরে দাঁড়ানোর ক্ষমতা।","সহনশীলতা আমাদের বাধা অতিক্রম করতে সাহায্য করে।"],["বৈচিত্র্য","Diversity","বিভিন্ন বৈশিষ্ট্য ও পরিচয়ের উপস্থিতি।","বৈচিত্র্য একটি সমাজকে সমৃদ্ধ করে।"],["যুক্তিবাদ","Reasoning","প্রমাণ ও যুক্তি দিয়ে সিদ্ধান্তে পৌঁছানোর প্রক্রিয়া।","যুক্তিবাদ আমাদের ভালো সিদ্ধান্ত নিতে সাহায্য করে।"],["পারস্পরিক","Mutual","দুই বা ততোধিক পক্ষের মধ্যে ভাগ করা।","পারস্পরিক শ্রদ্ধা সহযোগিতা বাড়ায়।"]]
 },
 ne:{
  easy:[["नमस्ते","Hello","मित्रवत अभिवादन।","नमस्ते साथी!"],["पानी","Water","सबै जीवलाई चाहिने तरल पदार्थ।","बिरुवालाई बढ्न पानी चाहिन्छ।"],["किताब","Book","पढ्नका लागि लेखिएको सामग्री।","म एउटा किताब पढ्छु।"],["साथी","Friend","राम्रो सम्बन्ध भएको व्यक्ति।","मेरो साथी आज आयो।"],["धन्यवाद","Thank you","आभार व्यक्त गर्ने शब्द।","मलाई सहयोग गरेकोमा धन्यवाद।"]],
  medium:[["परिवार","Family","सम्बन्धित व्यक्तिहरूको समूह।","मेरो परिवार सँगै समय बिताउँछ।"],["स्वास्थ्य","Health","शरीर र मनको राम्रो अवस्था।","स्वास्थ्यका लागि राम्रो खाना चाहिन्छ।"],["वातावरण","Environment","हामी वरिपरिको प्राकृतिक र सामाजिक संसार।","हामीले वातावरण सफा राख्नुपर्छ।"],["अन्वेषण","Explore","नयाँ कुरा खोज्ने वा बुझ्ने काम।","विद्यार्थीहरूले नयाँ विचार अन्वेषण गर्छन्।"],["समाधान","Solution","समस्याको उत्तर वा उपाय।","हामीले समस्याको समाधान भेट्यौँ।"]],
  difficult:[["जिम्मेवारी","Responsibility","कुनै काम वा कर्तव्यप्रतिको जवाफदेहिता।","टोलीका सबैको आ-आफ्नो जिम्मेवारी हुन्छ।"],["लचिलोपन","Resilience","कठिनाइपछि फेरि अघि बढ्ने क्षमता।","लचिलोपनले हामीलाई चुनौती पार गर्न मद्दत गर्छ।"],["विविधता","Diversity","फरक विशेषता र विचारहरूको उपस्थिति।","विविधताले समाजलाई समृद्ध बनाउँछ।"],["तर्कशक्ति","Reasoning","प्रमाण र तर्कका आधारमा निष्कर्ष निकाल्ने प्रक्रिया।","तर्कशक्तिले राम्रो निर्णय गर्न मद्दत गर्छ।"],["पारस्परिक","Mutual","दुई वा बढी पक्षले साझा गरेको।","पारस्परिक सम्मानले सहकार्य बढाउँछ।"]]
 },
 hi:{
  easy:[["नमस्ते","Hello","मित्रतापूर्ण अभिवादन।","नमस्ते दोस्त!"],["पानी","Water","सभी जीवों के लिए आवश्यक तरल।","पौधों को बढ़ने के लिए पानी चाहिए।"],["किताब","Book","पढ़ने के लिए लिखी या छपी सामग्री।","मैं एक किताब पढ़ता हूँ।"],["दोस्त","Friend","एक व्यक्ति जिसके साथ अच्छा संबंध हो।","मेरा दोस्त आज आया।"],["धन्यवाद","Thank you","आभार जताने वाले शब्द।","मेरी मदद करने के लिए धन्यवाद।"]],
  medium:[["परिवार","Family","आपस में जुड़े लोगों का समूह।","मेरा परिवार साथ समय बिताता है।"],["स्वास्थ्य","Health","शरीर और मन की अच्छी अवस्था।","अच्छा भोजन स्वास्थ्य के लिए ज़रूरी है।"],["पर्यावरण","Environment","हमारे आसपास की प्राकृतिक और सामाजिक दुनिया।","हमें पर्यावरण साफ़ रखना चाहिए।"],["अन्वेषण","Explore","नई चीज़ों को खोजने और समझने की प्रक्रिया।","विद्यार्थी नए विचारों का अन्वेषण करते हैं।"],["समाधान","Solution","किसी समस्या का उत्तर या उपाय।","हमने समस्या का समाधान खोज लिया।"]],
  difficult:[["ज़िम्मेदारी","Responsibility","किसी काम या कर्तव्य के लिए जवाबदेही।","टीम के हर सदस्य की अपनी ज़िम्मेदारी है।"],["लचीलापन","Resilience","कठिनाई के बाद फिर से आगे बढ़ने की क्षमता।","लचीलापन हमें चुनौतियों से उबरने में मदद करता है।"],["विविधता","Diversity","अलग-अलग विशेषताओं और विचारों की मौजूदगी।","विविधता समाज को समृद्ध बनाती है।"],["तर्कशक्ति","Reasoning","प्रमाण और तर्क से निष्कर्ष तक पहुँचने की प्रक्रिया।","तर्कशक्ति बेहतर निर्णय लेने में मदद करती है।"],["पारस्परिक","Mutual","दो या अधिक पक्षों द्वारा साझा किया गया।","पारस्परिक सम्मान सहयोग बढ़ाता है।"]]
 },
 ur:{
  easy:[["سلام","Hello","دوستانہ سلام۔","سلام دوست!"],["پانی","Water","وہ مائع جس کی جانداروں کو ضرورت ہے۔","پودوں کو بڑھنے کے لیے پانی چاہیے۔"],["کتاب","Book","پڑھنے کے لیے لکھی یا چھپی ہوئی چیز۔","میں ایک کتاب پڑھتا ہوں۔"],["دوست","Friend","ایک ایسا شخص جس سے اچھا تعلق ہو۔","میرا دوست آج آیا۔"],["شکریہ","Thank you","احسان مندی ظاہر کرنے کے الفاظ۔","میری مدد کرنے کا شکریہ۔"]],
  medium:[["خاندان","Family","آپس میں رشتہ رکھنے والے لوگوں کا گروہ۔","میرا خاندان مل کر وقت گزارتا ہے۔"],["صحت","Health","جسم اور ذہن کی اچھی حالت۔","اچھی غذا صحت کے لیے ضروری ہے۔"],["ماحول","Environment","ہمارے اردگرد کی قدرتی اور سماجی دنیا۔","ہمیں ماحول صاف رکھنا چاہیے۔"],["کھوج","Explore","نئی چیزوں کو تلاش کرنے اور سمجھنے کا عمل۔","طلبہ نئے خیالات کی کھوج کرتے ہیں۔"],["حل","Solution","کسی مسئلے کا جواب یا طریقہ۔","ہم نے مسئلے کا حل تلاش کر لیا۔"]],
  difficult:[["ذمہ داری","Responsibility","کسی کام یا فرض کے لیے جواب دہ ہونا۔","ٹیم کے ہر فرد کی اپنی ذمہ داری ہے۔"],["استقامت","Resilience","مشکل کے بعد دوبارہ سنبھلنے کی صلاحیت۔","استقامت ہمیں مشکلات پر قابو پانے میں مدد دیتی ہے۔"],["تنوع","Diversity","مختلف خصوصیات اور خیالات کی موجودگی۔","تنوع معاشرے کو مضبوط بناتا ہے۔"],["استدلال","Reasoning","ثبوت اور منطق سے نتیجہ اخذ کرنے کا عمل۔","استدلال بہتر فیصلے کرنے میں مدد دیتا ہے۔"],["باہمی","Mutual","دو یا زیادہ فریقوں کے درمیان مشترک۔","باہمی احترام تعاون کو بڑھاتا ہے۔"]]
 }
};
const LEVELS={easy:"Easy",medium:"Medium",difficult:"Difficult"};
function init(){
 const select=$("#languageSelect"),level=$("#languageLevel"),word=$("#nativeWord"),meaning=$("#wordMeaning"),example=$("#wordExample"),read=$("#readWord"),note=$(".practice-panel .muted-note"),count=$("#vocabularyCount"),english=$("#englishWord"),prev=$("#previousWord"),next=$("#nextWord");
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
  read.textContent=code==="es"?"🔊 Escuchar esta palabra":code==="hi"?"🔊 यह शब्द सुनें":code==="ur"?"🔊 یہ لفظ سنیں":code==="bn"?"🔊 শব্দটি শুনুন":code==="ne"?"🔊 यो शब्द सुन्नुहोस्":"🔊 Hear this word";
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
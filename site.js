import { initLearning } from "./learning.js?v=2";
const $=s=>document.querySelector(s);
const voiceBox=$("#voiceBox"),voiceStatus=$("#voiceStatus"),voiceAnswer=$("#voiceAnswer"),question=$("#voiceQuestion");
const pathway=localStorage.getItem("ws-pathway")||"explorers";
const subject=document.body.dataset.subject||"general";
const labels={seedlings:"Seedlings",explorers:"Explorers",pathfinders:"Pathfinders"};
const speechLocales={en:"en-US",ar:"ar-SA",bn:"bn-BD",ne:"ne-NP",hi:"hi-IN",ur:"ur-PK",sw:"sw-KE",fr:"fr-FR",es:"es-ES",zh:"zh-CN",it:"it-IT",de:"de-DE",nl:"nl-NL"};
const showStatus=message=>{if(voiceStatus)voiceStatus.textContent=message;};
let recognition=null;
function speak(text){
 if(!("speechSynthesis"in window)){showStatus("Read-aloud is unavailable in this browser. The answer is shown as text.");return;}
 speechSynthesis.cancel();
 const lang=localStorage.getItem("ws-language")||"en",locale=speechLocales[lang]||"en-US";
 const utterance=new SpeechSynthesisUtterance(text);utterance.lang=locale;utterance.rate=.92;
 const voices=speechSynthesis.getVoices();const match=voices.find(v=>v.lang.toLowerCase()===locale.toLowerCase())||voices.find(v=>v.lang.toLowerCase().startsWith(lang));
 if(match)utterance.voice=match;
 else showStatus("No installed "+locale+" voice was found. Your answer remains available to read.");
 speechSynthesis.speak(utterance);
}
let tutorRendererPromise;
function loadTutorScript(src){
 return new Promise((resolve,reject)=>{
  const script=document.createElement("script");
  script.src=src;script.async=true;
  script.onload=resolve;script.onerror=()=>reject(new Error("A learning display library could not be loaded."));
  document.head.append(script);
 });
}
async function prepareTutorRenderer(){
 if(window.marked&&window.DOMPurify&&window.MathJax?.typesetPromise)return;
 if(!tutorRendererPromise)tutorRendererPromise=(async()=>{
  if(!window.marked)await loadTutorScript("https://cdn.jsdelivr.net/npm/marked@15.0.12/marked.min.js");
  if(!window.DOMPurify)await loadTutorScript("https://cdn.jsdelivr.net/npm/dompurify@3.2.6/dist/purify.min.js");
  if(!window.MathJax){
   window.MathJax={
    tex:{inlineMath:[["$","$"],["\\(","\\)"]],displayMath:[["$","$"],["\\[","\\]"]]},
    options:{skipHtmlTags:["script","noscript","style","textarea","pre","code"]}
   };
  }
  if(!window.MathJax.typesetPromise)await loadTutorScript("https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-mml-chtml.js");
 })();
 return tutorRendererPromise;
}
async function renderTutorAnswer(answer){
 if(!voiceAnswer)return;
 try{
  await prepareTutorRenderer();
  const html=window.marked.parse(String(answer),{breaks:true,gfm:true});
  voiceAnswer.innerHTML=window.DOMPurify.sanitize(html);
  await window.MathJax.typesetPromise([voiceAnswer]);
  return true;
 }catch(error){
  voiceAnswer.textContent=String(answer);
  return false;
 }
}
async function askTutor(text){
 if(!text.trim())return;
 showStatus("Thinking through your question…");if(voiceAnswer)voiceAnswer.textContent="";
 try{
  const r=await fetch("/api/tutor",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({question:text,pathway,subject,language:localStorage.getItem("ws-language")||"en"})});
  const d=await r.json();if(!r.ok)throw new Error(d.error||"The learning companion is unavailable.");
  const typeset=await renderTutorAnswer(d.answer);
  showStatus("WORLDSEED learning companion · "+labels[pathway]+(typeset?"":" · basic text view; mathematical typesetting could not load"));
  speak(voiceAnswer?.innerText||d.answer);
 }catch(e){showStatus((e.message||"The online companion is unavailable.")+" You can still use the lesson and type another question.");}
}
$("#askVoice")?.addEventListener("click",()=>askTutor(question?.value||""));
$("#speakQuestion")?.addEventListener("click",()=>{
 const R=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!window.isSecureContext){showStatus("Voice input requires a secure HTTPS connection. Type your question instead.");return;}
 if(!R){showStatus("This browser does not provide built-in speech recognition. On iPad, tap the question box and use the microphone on the on-screen keyboard (Dictation), if enabled; otherwise type your question.");return;}
 if(recognition){try{recognition.abort()}catch{} recognition=null;}
 recognition=new R();const lang=localStorage.getItem("ws-language")||"en";recognition.lang=speechLocales[lang]||"en-US";recognition.interimResults=false;recognition.maxAlternatives=1;
 showStatus("Listening… allow microphone access and speak clearly.");
 recognition.onresult=e=>{const transcript=e.results?.[0]?.[0]?.transcript||"";if(question)question.value=transcript;if(transcript)askTutor(transcript);else showStatus("No speech was detected. Please type your question.");};
 recognition.onerror=e=>{const messages={ "not-allowed":"Microphone permission was denied. Allow microphone access in browser settings, or use iPad keyboard Dictation in the question box.","service-not-allowed":"The browser speech service is blocked. Type your question instead.","audio-capture":"No working microphone was found. Check your device microphone or type your question.","network":"The speech-recognition service needs a network connection. Type your question instead.","no-speech":"No speech was detected. Try again in a quieter place or type your question.","language-not-supported":"Speech recognition does not support "+recognition.lang+" in this browser. Use iPad keyboard Dictation if available, or type your question.","aborted":"Voice input was cancelled."};showStatus(messages[e.error]||("Voice recognition error: "+e.error+". You can type your question instead."));};
 recognition.onend=()=>{if(voiceStatus&&voiceStatus.textContent.startsWith("Listening"))showStatus("Voice input ended. If your question was not captured, use keyboard Dictation if available or type it below.");recognition=null;};
 try{recognition.start()}catch(e){showStatus("Could not start the microphone ("+e.message+"). Type your question instead.");recognition=null;}
});
$("#readPage")?.addEventListener("click",()=>{const t=$("main")?.innerText||document.title;speak(t.slice(0,3500));showStatus("Reading this page aloud with your device voice.");});
$("#stopVoice")?.addEventListener("click",()=>{if(recognition){try{recognition.abort()}catch{}recognition=null;}if("speechSynthesis"in window)speechSynthesis.cancel();showStatus("Voice activity stopped.");});
$("#pathwaySelect")?.addEventListener("change",e=>{localStorage.setItem("ws-pathway",e.target.value);showStatus("Learning pathway saved on this device.");});
if($("#pathwaySelect"))$("#pathwaySelect").value=pathway;
if(voiceBox)$("#voiceToggle")?.addEventListener("click",()=>{voiceBox.hidden=!voiceBox.hidden;$("#voiceToggle").setAttribute("aria-expanded",String(!voiceBox.hidden));if(!voiceBox.hidden)question?.focus();});
const connection=$("#connection");function network(){if(connection){connection.textContent=navigator.onLine?"● Online":"● Offline · lessons available";connection.className="connection "+(navigator.onLine?"online":"offline");}}addEventListener("online",network);addEventListener("offline",network);network();
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(registration=>registration.update()).catch(()=>{}));
const install=$("#installBtn");let installEvent;addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvent=e;if(install)install.hidden=false;});install?.addEventListener("click",async()=>{if(installEvent){installEvent.prompt();await installEvent.userChoice;installEvent=null;install.hidden=true;}});
function initJudgeDemo(){
 const chapters=[...document.querySelectorAll("[data-demo-chapter]")];if(!chapters.length)return;
 const links=[...document.querySelectorAll("[data-demo-step]")],status=$("#demoStatus"),bar=$("#demoProgressBar"),label=$("#demoProgressLabel"),count=$("#demoProgressCount"),counter=$("#demoChapterCounter"),play=$("#demoPlay"),pause=$("#demoPause"),stop=$("#demoStop"),voice=$("#demoVoiceEnabled");
 let current=0,playing=false,paused=false;
 const scripts=chapters.map(c=>c.querySelector(".demo-speaker-notes")?.textContent.replace(/^Judge narration:\s*/,"")||c.innerText);
 const setStatus=t=>{if(status)status.textContent=t;};
 function render(){chapters.forEach((c,i)=>c.hidden=i!==current);links.forEach((b,i)=>{b.classList.toggle("active",i===current);b.setAttribute("aria-current",i===current?"step":"false");});bar.style.width=((current+1)/chapters.length*100)+"%";label.textContent=["WELCOME","MATH STUDIO","SCIENCE LAB","LANGUAGE BRIDGE","LEARNING UNIVERSE"][current];count.textContent=(current+1)+" / "+chapters.length;counter.textContent="Chapter "+(current+1)+" of "+chapters.length;$("#demoPrev").disabled=current===0;$("#demoNext").textContent=current===chapters.length-1?"Finish tour ✓":"Next chapter →";}
 function speakChapter(){if(!voice.checked||!("speechSynthesis"in window)){setStatus("Chapter "+(current+1)+" of "+chapters.length+" · Read the speaker notes or continue manually.");return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(scripts[current]);u.lang="en-US";u.rate=.94;const v=speechSynthesis.getVoices().find(x=>x.lang.toLowerCase().startsWith("en"));if(v)u.voice=v;u.onstart=()=>setStatus("Narrating chapter "+(current+1)+" of "+chapters.length+"…");u.onend=()=>{if(playing&&!paused){if(current<chapters.length-1){current++;render();speakChapter();}else{playing=false;play.textContent="▶ Play narration again";pause.disabled=true;stop.disabled=true;setStatus("Guided narration complete. Revisit any chapter or ask the AI guide below.");}}};u.onerror=()=>setStatus("Voice narration could not start. Read the speaker notes or use the AI guide below.");speechSynthesis.speak(u);}
 function go(n,withVoice=false){current=Math.max(0,Math.min(chapters.length-1,n));render();if(withVoice)speakChapter();}
 play?.addEventListener("click",()=>{playing=true;paused=false;play.textContent="▶ Restart narration";pause.disabled=false;stop.disabled=false;go(0,true);});
 pause?.addEventListener("click",()=>{if(!("speechSynthesis"in window))return;if(speechSynthesis.paused){speechSynthesis.resume();paused=false;pause.textContent="Pause voice";}else{speechSynthesis.pause();paused=true;pause.textContent="Resume voice";}});
 stop?.addEventListener("click",()=>{if("speechSynthesis"in window)speechSynthesis.cancel();playing=false;paused=false;pause.disabled=true;stop.disabled=true;pause.textContent="Pause voice";setStatus("Narration stopped. Continue with the chapter controls whenever you are ready.");});
 links.forEach(b=>b.addEventListener("click",()=>{if("speechSynthesis"in window)speechSynthesis.cancel();playing=false;pause.disabled=true;stop.disabled=true;go(Number(b.dataset.demoStep));setStatus("Chapter selected. Press Start narrated demo to hear the speaker notes.");}));
 $("#demoPrev")?.addEventListener("click",()=>{if("speechSynthesis"in window)speechSynthesis.cancel();playing=false;pause.disabled=true;stop.disabled=true;go(current-1);});
 $("#demoNext")?.addEventListener("click",()=>{if("speechSynthesis"in window)speechSynthesis.cancel();playing=false;pause.disabled=true;stop.disabled=true;if(current===chapters.length-1)setStatus("Tour complete. Restart or ask the AI guide a question.");else go(current+1);});
 $("#demoRestart")?.addEventListener("click",()=>{if("speechSynthesis"in window)speechSynthesis.cancel();playing=false;paused=false;go(0);play.textContent="▶ Start narrated demo";pause.disabled=true;stop.disabled=true;setStatus("Ready to begin again.");document.querySelector(".demo-intro")?.scrollIntoView({behavior:"smooth"});});
 voice?.addEventListener("change",()=>{if(!voice.checked&&"speechSynthesis"in window)speechSynthesis.cancel();setStatus(voice.checked?"Voice narration enabled. Press Start narrated demo to hear the tour.":"Voice narration is off. Follow the on-screen speaker notes.");});
 const range=$("#demoFractionRange"),visual=$("#demoFraction"),fraction=$("#demoFractionValue"),pct=$("#demoFractionPercent");range?.addEventListener("input",()=>{const n=Number(range.value);[...visual.children].forEach((x,i)=>x.classList.toggle("on",i<n));fraction.textContent=n+" / 4";pct.textContent=(n*25)+"% of the whole";});
 const ask=$("#demoAskAi"),q=$("#demoAiQuestion"),answer=$("#demoAiAnswer"),aiStatus=$("#demoAiStatus"),read=$("#demoReadAi");
 ask?.addEventListener("click",async()=>{const prompt=q.value.trim();if(!prompt){aiStatus.textContent="Type a question for the AI guide first.";return;}ask.disabled=true;read.disabled=true;answer.textContent="";aiStatus.textContent="The AI guide is thinking…";try{const response=await fetch("/api/tutor",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({question:prompt,pathway:localStorage.getItem("ws-pathway")||"explorers",subject:"general",language:"en"})});const data=await response.json();if(!response.ok)throw new Error(data.error||"AI assistance is unavailable.");answer.textContent=data.answer;aiStatus.textContent="AI answer ready. Select Read answer aloud to hear it.";read.disabled=false;}catch(e){aiStatus.textContent=(e.message||"AI assistance is temporarily unavailable.")+" The guided demo and speaker notes still work.";}finally{ask.disabled=false;}});
 read?.addEventListener("click",()=>{if(answer.textContent){speak(answer.textContent);aiStatus.textContent="Reading the AI guide answer aloud with your device voice.";}});render();
}
initJudgeDemo();

initLearning();

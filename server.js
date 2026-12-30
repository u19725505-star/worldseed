import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT=path.dirname(fileURLToPath(import.meta.url));
const PORT=Number(process.env.PORT||10000);
const MODEL=process.env.GEMINI_MODEL||"gemini-3.8-flash";
const MIME={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json; charset=utf-8",".webmanifest":"application/manifest+json",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".ico":"image/x-icon",".txt":"text/plain; charset=utf-8"};
const buckets=new Map();
function send(res,status,body,type="application/json; charset=utf-8"){res.writeHead(status,{"content-type":type,"x-content-type-options":"nosniff","referrer-policy":"strict-origin-when-cross-origin","cache-control":"no-store"});res.end(typeof body==="string"?body:JSON.stringify(body));}
function allowed(req){const ip=req.socket.remoteAddress||"unknown";const now=Date.now();let b=buckets.get(ip);if(!b||now-b.start>60000){b={start:now,count:0};buckets.set(ip,b);}b.count++;return b.count<=12;}
async function readBody(req){let data="";for await(const chunk of req){data+=chunk;if(data.length>6000)throw new Error("Request too large");}return JSON.parse(data||"{}");}
async function tutor(req,res){
 if(req.method!=="POST")return send(res,405,{error:"Method not allowed"});
 if(!allowed(req))return send(res,429,{error:"Please pause before asking another question."});
 if(!process.env.GEMINI_API_KEY)return send(res,503,{error:"The AI companion is not connected yet. Add GEMINI_API_KEY in the Render service environment to enable it."});
 let input;try{input=await readBody(req);}catch{return send(res,400,{error:"Please send a short learning question."});}
 const question=String(input.question||"").trim().slice(0,1200);
 const age=["seedlings","explorers","pathfinders"].includes(input.pathway)?input.pathway:"explorers";
 const subject=["math","science","language","general"].includes(input.subject)?input.subject:"general";
 if(question.length<2)return send(res,400,{error:"Please enter a learning question first."});
 const level={seedlings:"ages 6–9: use very simple words, one idea at a time, and gentle encouragement",explorers:"ages 10–13: explain clearly with a concrete example and a short check for understanding",pathfinders:"ages 14–18: use precise subject vocabulary, show reasoning, and invite critical thinking"}[age];
 const system="You are WORLDSEED, a kind, careful learning companion for young learners. "+level+". Subject: "+subject+". Teach rather than simply give answers: ask guiding questions, give a concise explanation and one small next step. Keep the response under 130 words. Never ask for or repeat personal information, contact details, precise location, photos, or secrets. Do not provide medical, legal, or dangerous instructions. If a question is unsafe or personal, gently redirect to a trusted adult or teacher. You are an optional online aid; never claim to be a human teacher.";
 try{
  const response=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+encodeURIComponent(MODEL)+":generateContent",{method:"POST",headers:{"content-type":"application/json","x-goog-api-key":process.env.GEMINI_API_KEY},body:JSON.stringify({systemInstruction:{parts:[{text:system}]},contents:[{role:"user",parts:[{text:question}]}],generationConfig:{temperature:.55,maxOutputTokens:260}}),signal:AbortSignal.timeout(18000)});
  const data=await response.json().catch(()=>({}));
  if(!response.ok)return send(res,502,{error:"The learning companion is temporarily unavailable. Try again later.",detail:response.status===429?"The AI provider rate limit was reached.":"The AI provider returned an error."});
  const answer=(data.candidates?.[0]?.content?.parts||[]).map(p=>p.text||"").join("\n").trim();
  if(!answer)return send(res,502,{error:"The learning companion did not return an explanation. Please try again."});
  return send(res,200,{answer,model:MODEL});
 }catch{return send(res,504,{error:"The learning companion took too long to respond. Please try again."});}
}
const server=http.createServer(async(req,res)=>{
 const url=new URL(req.url,"http://localhost");
 if(url.pathname==="/api/health")return send(res,200,{ok:true,service:"worldseed",aiConfigured:Boolean(process.env.GEMINI_API_KEY)});
 if(url.pathname==="/api/tutor")return tutor(req,res);
 let requested=decodeURIComponent(url.pathname);if(requested==="/")requested="/index.html";
 const normalized=path.normalize(requested).replace(/^([.][.][/\\])+/, "");
 const file=path.join(ROOT,normalized);
 if(!file.startsWith(ROOT+path.sep)&&file!==ROOT)return send(res,403,"Forbidden","text/plain");
 try{const info=await stat(file);if(!info.isFile())throw new Error("Not a file");const data=await readFile(file);res.writeHead(200,{"content-type":MIME[path.extname(file)]||"application/octet-stream","x-content-type-options":"nosniff","referrer-policy":"strict-origin-when-cross-origin"});res.end(data);}
 catch{send(res,404,"Not found","text/plain; charset=utf-8");}
});
server.listen(PORT,"0.0.0.0",()=>console.log("WORLDSEED listening on "+PORT));

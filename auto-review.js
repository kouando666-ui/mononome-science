(function(){
"use strict";
const INTERVALS=[1,3,7,14,30];
const pad=n=>String(n).padStart(2,"0");
function dateJST(value=new Date()){
 const d=value instanceof Date?value:new Date(value);
 if(!Number.isFinite(d.getTime()))return "";
 const parts=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(d);
 const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));
 return p.year+"-"+p.month+"-"+p.day;
}
function plusDays(day,n){
 const d=new Date(day+"T00:00:00Z");
 if(!Number.isFinite(d.getTime()))return day;
 d.setUTCDate(d.getUTCDate()+n);
 return d.toISOString().slice(0,10);
}
const key=(unitId,questionId)=>encodeURIComponent(unitId)+"/"+encodeURIComponent(questionId);
const blank=()=>({version:1,items:{},completedSets:0,finishedSessions:[],appliedIds:[],resetAt:0,updatedAt:0});
function normalize(data){
 if(!data||typeof data!=="object")return blank();
 return {version:1,items:data.items&&typeof data.items==="object"?Object.fromEntries(Object.entries(data.items).filter(([,v])=>v&&typeof v==="object"&&typeof v.due==="string")):{},completedSets:Math.max(0,Number(data.completedSets)||0),finishedSessions:Array.isArray(data.finishedSessions)?data.finishedSessions:[],appliedIds:Array.isArray(data.appliedIds)?data.appliedIds:[],resetAt:Number(data.resetAt)||0,updatedAt:Number(data.updatedAt)||0};
}
function nextItem(prev,ok,kind,day){
 const before=prev&&typeof prev==="object"?prev:null;
 if(!ok)return {stage:0,due:plusDays(day,1),lastScheduledOn:day,lastWrongOn:day,totalWrong:(before?.totalWrong||0)+1};
 if(!before)return null; // 未間違いの正解は対象外
 if(kind!=="auto"&&kind!=="manual")return before;
 if(before.lastScheduledOn>=day || before.due>day)return before; // 当日再テストと早すぎる復習では進めない
 const stage=Math.min(4,Math.max(0,Number(before.stage)||0)+1);
 return {...before,stage,due:plusDays(day,INTERVALS[stage]),lastScheduledOn:day};
}
function apply(data,unitId,questionId,ok,kind,day=dateJST()){
 const d=normalize(data),k=key(unitId,questionId),item=nextItem(d.items[k],ok,kind,day);
 if(item)d.items[k]=item;return d;
}
function migrate(state,day=dateJST(),excludedIds=new Set()){
 const d=blank();
 for(const u of state?.units||[]){
  const records=(state?.progress?.[u.id]?.history||[]).slice().sort((a,b)=>String(a.date||"").localeCompare(String(b.date||"")));
  for(const h of records){
   if(excludedIds.has(h.reviewEventId))continue;
   const q=h.questionId?u.questions.find(x=>x.id===h.questionId):u.questions[Number(h.n)];
   if(!q)continue;
   const date=dateJST(h.date||day);
   const k=key(u.id,q.id),old=d.items[k];
   if(h.ok===false || h.ok===true){const updated=nextItem(old,!!h.ok,"manual",date);if(updated)d.items[k]=updated;}
  }
 }
 return d;
}
function due(data,state,day=dateJST()){
 const d=normalize(data),ret=[];
 for(const u of state?.units||[]){
  for(const [i,q] of (u.questions||[]).entries()){
   const rec=d.items[key(u.id,q.id)];
   if(rec?.due&&rec.due<=day)ret.push({unitId:u.id,questionId:q.id,index:i,subject:u.subject||"science",unitTitle:u.title,question:q.text,due:rec.due,stage:rec.stage||0,wrong:rec.totalWrong||0});
  }
 }
 return ret.sort((a,b)=>a.due.localeCompare(b.due)||b.wrong-a.wrong||a.stage-b.stage||a.unitTitle.localeCompare(b.unitTitle));
}
function stats(data,state,day=dateJST()){
 const d=normalize(data),validKeys=new Set((state?.units||[]).flatMap(u=>(u.questions||[]).map(q=>key(u.id,q.id)))),all=Object.entries(d.items).filter(([k,v])=>validKeys.has(k)&&v&&typeof v==="object").map(([,v])=>v);
 const pending=due(d,state,day);
 const counts={science:0,social:0,kanji:0,vocab:0};
 for(const q of pending)counts[q.subject]=(counts[q.subject]||0)+1;
 return {due:pending.length,counts,tracked:all.length,confident:all.filter(x=>Number(x.stage)>=3).length,completedSets:d.completedSets};
}
function complete(data,sessionId){
 const d=normalize(data);
 if(d.finishedSessions.includes(sessionId))return d;
 d.completedSets+=1;
 d.finishedSessions.push(sessionId);
 if(d.finishedSessions.length>150)d.finishedSessions=d.finishedSessions.slice(-150);
 return d;
}
window.AUTO_REVIEW={INTERVALS,dateJST,plusDays,key,blank,normalize,apply,migrate,due,stats,complete};
})();
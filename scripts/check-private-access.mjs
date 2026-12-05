#!/usr/bin/env node
// 匿名の閲覧者にアプリ本体が配信されないか検査する補助スクリプト。
// 使い方: node scripts/check-private-access.mjs https://your-app.pages.dev [https://preview.your-app.pages.dev ...]
// 注意: 本番、プレビュー、カスタムドメインを全て入力してください。
const origins=process.argv.slice(2);
if(!origins.length){console.error("Usage: node scripts/check-private-access.mjs https://site.pages.dev [other origins]");process.exit(2)}
const paths=["/","/manager.html","/index.html","/questions.js","/firebase-config.js"];
let failed=false;
for(const host of origins){
 let u;
 try{u=new URL(host);if(u.protocol!=="https:")throw Error("HTTPS required")}catch{console.error("Invalid HTTPS origin:",host);failed=true;continue}
 for(const path of paths){
  const url=new URL(path,u.origin);
  try{
   const res=await fetch(url,{redirect:"manual",headers:{"Cache-Control":"no-cache","Accept":"text/html,application/javascript"}});
   const loc=res.headers.get("location")||"";
   const text=(await res.text()).slice(0,2500);
   const accessRedirect=res.status>=300&&res.status<400&&(/\/cdn-cgi\/access\//i.test(loc)||/cloudflareaccess\.com/i.test(loc));
   const denied=[401,403].includes(res.status);
   const knownPayload=/window\.FIREBASE_CONFIG|window\.QUESTIONS|mononome-manager-v1|<title>学習ホーム・問題管理<\/title>/i.test(text);
   const ok=(accessRedirect||denied)&&!knownPayload;
   console.log((ok?"PASS":"FAIL")+" "+url+" status="+res.status+" redirect="+loc.slice(0,90));
   if(!ok)failed=true;
  }catch(err){console.error("CHECK ERROR",url,String(err));failed=true}
 }
}
if(failed){console.error("Access確認に失敗。非公開化完了と判断しないでください。");process.exit(1)}
console.log("対象URLは匿名アクセスを拒否しました。その他のホスト名とFirebaseルールも別途確認してください。");

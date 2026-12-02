(function(){
"use strict";
const S=(name,pref,icon,fact,keyword)=>({name,pref,icon,fact,keyword});
const routes=[
{id:"kobe",name:"神戸・姫路編",short:"神戸・姫路",symbol:"🌉",line:"JR京都線・JR神戸線",color:"#246aa5",trainIds:["w223","w225"],stops:[
 S("新大阪","大阪府","🚄","東海道新幹線の終点からJR神戸線方面へ旅立ちます。","新大阪＝出発駅"),
 S("大阪","大阪府","🏙️","大阪市の北部に位置する大きな鉄道ターミナルです。","大阪＝大阪府の中心都市"),
 S("尼崎","兵庫県","🚉","ここから兵庫県。大阪と神戸をつなぐ交通の要所です。","尼崎＝兵庫県"),
 S("三ノ宮","兵庫県","⚓","神戸市の中心的な繁華街が広がります。","三ノ宮＝神戸市"),
 S("神戸","兵庫県","🚢","神戸港は1868年に開港した国際貿易港です。","神戸＝港・貿易"),
 S("明石","兵庫県","🌉","明石海峡は本州と淡路島の間の海峡です。","明石＝明石海峡"),
 S("姫路","兵庫県","🏯","姫路城は白鷺城とも呼ばれる世界遺産です。","姫路＝姫路城")
]},
{id:"loop",name:"大阪環状線編",short:"大阪環状線",symbol:"🔄",line:"大阪環状線",color:"#d27630",trainIds:["w323","w221"],stops:[
 S("大阪","大阪府","🚉","大阪環状線の周遊をスタートします。","大阪＝環状線の駅"),
 S("京橋","大阪府","🏯","大阪城公園に近く、ほかのJR線への乗り換えもできます。","京橋＝大阪城付近"),
 S("鶴橋","大阪府","🥢","近鉄線などとの乗り換え駅です。","鶴橋＝乗換駅"),
 S("天王寺","大阪府","🗼","天王寺公園やあべのハルカスに近い駅です。","天王寺＝大阪市南部"),
 S("新今宮","大阪府","🎡","通天閣がある新世界エリアに近い駅です。","新今宮＝新世界"),
 S("西九条","大阪府","🎢","JRゆめ咲線への乗り換え駅です。","西九条＝ゆめ咲線"),
 S("大阪","大阪府","🏁","大阪駅に戻って環状線の旅を一周しました。","環状線＝大阪市内を周遊")
]},
{id:"nara",name:"奈良・古都編",short:"奈良・古都",symbol:"🦌",line:"大阪環状線・大和路線",color:"#7c6aae",trainIds:["w221","w227"],stops:[
 S("大阪","大阪府","🚉","大阪駅から天王寺方面へ向かい、大和路線に入ります。","大阪＝出発駅"),
 S("天王寺","大阪府","🗼","奈良へ向かう大和路線の電車に乗ります。","天王寺＝大和路線"),
 S("久宝寺","大阪府","🚉","大阪府東部の八尾市にある駅です。","久宝寺＝八尾市"),
 S("王寺","奈良県","🌳","奈良県北西部にある鉄道の乗り換え駅です。","王寺＝奈良県"),
 S("法隆寺","奈良県","🏯","法隆寺は聖徳太子ゆかりの寺院。駅から寺までは少し離れています。","法隆寺＝聖徳太子"),
 S("郡山","奈良県","🏯","大和郡山は金魚の養殖でも知られます。","郡山＝金魚"),
 S("奈良","奈良県","🦌","東大寺や春日大社が有名な古都です。","奈良＝東大寺")
]},
{id:"wakayama",name:"和歌山・白浜編",short:"和歌山・白浜",symbol:"🌊",line:"阪和線・きのくに線（特急くろしお）",color:"#178f98",trainIds:["w287","w289"],stops:[
 S("新大阪","大阪府","🚄","特急くろしおに乗り、紀伊半島方面へ向かいます。","新大阪＝出発駅"),
 S("天王寺","大阪府","🚉","大阪市南部の大きな駅。ここから南へ進みます。","天王寺＝大阪市"),
 S("日根野","大阪府","✈️","関西空港方面へ向かう路線との分岐駅です。","日根野＝空港方面への分岐"),
 S("和歌山","和歌山県","🍊","和歌山県はみかんの生産で知られます。","和歌山＝みかん"),
 S("海南","和歌山県","🌳","和歌山県の紀北地方にある街です。","海南＝紀北"),
 S("御坊","和歌山県","🌺","紀伊半島の西側、日高地方に位置します。","御坊＝日高地方"),
 S("白浜","和歌山県","🏖️","白い砂浜で有名な温泉地です。","白浜＝海・温泉")
]}
];
const vehicles=[
{id:"w223",name:"223系",route:"kobe",at:0,note:"JR神戸線などの新快速で活躍する近郊形電車。",icon:"🚃"},
{id:"w225",name:"225系",route:"kobe",at:4,note:"新快速で活躍する、223系と同じ系統の近郊形電車。",icon:"🚆"},
{id:"w323",name:"323系",route:"loop",at:0,note:"大阪環状線で活躍する車両。オレンジ色が目印。",icon:"🚃"},
{id:"w221",name:"221系",route:"nara",at:0,note:"大和路快速などで活躍する近郊形電車。大阪環状線の旅でも出会えることがあります。",icon:"🚃"},
{id:"w227",name:"227系1000番台",route:"nara",at:5,note:"和歌山線などで運用される車両。奈良県エリアの鉄道コレクション枠。",icon:"🚃"},
{id:"w287",name:"287系",route:"wakayama",at:0,note:"特急くろしおに使われる車両の一つ。",icon:"🚆"},
{id:"w289",name:"289系",route:"wakayama",at:4,note:"特急くろしおで活躍する車両の一つ。",icon:"🚆"}
];
function map(route,arrived){
const n=route.stops.length,w=115*n+25;
const x=i=>70+115*i;
const circles=route.stops.map((st,i)=>'<g><circle cx="'+x(i)+'" cy="63" r="12" fill="'+(i<=arrived?route.color:"#fff")+'" stroke="'+route.color+'" stroke-width="3"/>'+
(i<=arrived?'<text x="'+x(i)+'" y="69" text-anchor="middle" font-size="16" fill="#fff">✓</text>':'')+
'<text x="'+x(i)+'" y="105" text-anchor="middle" font-weight="'+(i===arrived?"bold":"normal")+'" font-size="16" fill="#21465a">'+st.name+'</text>'+
'<text x="'+x(i)+'" y="126" text-anchor="middle" font-size="11" fill="#687f8d">'+st.pref+'</text></g>').join("");
return '<div class="kansai-scroll"><svg viewBox="0 0 '+w+' 158" width="'+w+'" height="158" role="img" aria-label="'+route.name+'の主要駅模式図" xmlns="http://www.w3.org/2000/svg"><rect width="'+w+'" height="158" rx="16" fill="#ecf6fa"/>'+
'<path d="M70 63 H'+x(n-1)+'" stroke="#cbd8df" stroke-width="9" stroke-linecap="round"/>'+
'<path d="M70 63 H'+x(arrived)+'" stroke="'+route.color+'" stroke-width="9" stroke-linecap="round"/>'+
circles+'<text x="'+x(arrived)+'" y="35" text-anchor="middle" font-size="25">🚆</text><text x="25" y="150" font-size="12" fill="#486b7a">'+route.line+'</text></svg></div>';
}
function stamp(st,unlocked){
return '<div class="kansai-stamp '+(unlocked?'':'locked')+'"><span class="kansai-stamp-icon">'+(unlocked?st.icon:'🔒')+'</span><strong>'+(unlocked?st.name:'？？？')+'</strong><small>'+(unlocked?st.pref:'未到着')+'</small></div>';
}
function trainArt(model){
 const isLimited=model.id==="w287"||model.id==="w289";
 const palettes={w223:["#e7eaf0","#1864ab","#dec08c"],w225:["#e1ebf3","#2673b5","#d4b474"],w323:["#ecf0f4","#e87823","#d5dfeb"],w221:["#e9e3d8","#6d777d","#b89256"],w227:["#f3f1ea","#28a4a0","#a6dfd6"],w287:["#fafafa","#2975ae","#b9e8f8"],w289:["#fafafa","#2676a2","#b0d9ed"]};
 const p=palettes[model.id]||palettes.w223;
 const windows=Array.from({length:6},(_,i)=>'<rect x="'+(31+i*33)+'" y="54" width="22" height="19" rx="3" fill="#638eac"/>').join("");
 const body=isLimited?'<path d="M19 50 H226 Q267 52 292 77 Q305 93 287 97 H19 Q12 97 12 83 V61 Q12 50 19 50Z" fill="'+p[0]+'" stroke="#8da9b6" stroke-width="2"/><path d="M16 82 H298 L288 91 H16Z" fill="'+p[1]+'"/><path d="M243 61 Q277 64 290 77 H256Z" fill="#5890ac"/>':
 '<rect x="19" y="38" width="282" height="60" rx="11" fill="'+p[0]+'" stroke="#8da7ad" stroke-width="2"/><rect x="20" y="78" width="281" height="9" fill="'+p[1]+'"/><rect x="20" y="87" width="281" height="6" fill="'+p[2]+'"/><rect x="267" y="44" width="24" height="29" rx="5" fill="#456b80"/>';
 return '<svg class="kansai-vehicle-art" viewBox="0 0 320 128" role="img" aria-label="'+model.name+'のオリジナル簡略図" xmlns="http://www.w3.org/2000/svg">'+
 '<rect width="320" height="128" rx="13" fill="#eaf5fb"/><circle cx="283" cy="18" r="12" fill="#f5cb5a"/><path d="M0 105 Q80 74 140 102 T320 105 V128 H0Z" fill="#b2d9af"/>'+
 '<path d="M8 110 H310 M8 119 H310" stroke="#596d77" stroke-width="3"/>'+
 body+windows+'<circle cx="65" cy="101" r="6" fill="#334955"/><circle cx="250" cy="101" r="6" fill="#334955"/></svg>';
}
function trainCard(model,unlocked){return '<div class="kansai-vehicle '+(unlocked?'':'locked')+'">'+
(unlocked?trainArt(model):'<div class="kansai-vehicle-icon">🔒</div>')+
'<strong>'+(unlocked?model.name:'ひみつの車両')+'</strong>'+
'<small>'+(unlocked?model.note:'駅に到着すると開放')+'</small></div>'}
window.KANSAI_JOURNEY={routes,vehicles,map,stamp,trainCard};
})();
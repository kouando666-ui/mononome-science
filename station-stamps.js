(function(){
"use strict";
const stops=[
{id:"yokohama",name:"横浜",pref:"神奈川県",emoji:"⚓",title:"港町から旅のスタート！",fact:"横浜港は1859年に開港し、外国との貿易で発展しました。",tip:"横浜＝港・貿易",color:"#187c9a"},
{id:"odawara",name:"小田原",pref:"神奈川県",emoji:"🏯",title:"小田原城を発見！",fact:"小田原城は、戦国時代に北条氏が本拠地とした城です。",tip:"小田原＝北条氏・小田原城",color:"#b45f64"},
{id:"atami",name:"熱海",pref:"静岡県",emoji:"♨️",title:"海と温泉の街！",fact:"熱海は相模灘に面した温泉地です。神奈川県から静岡県へ入りました。",tip:"熱海＝静岡県・温泉",color:"#b47628"},
{id:"mishima",name:"三島",pref:"静岡県",emoji:"⛩️",title:"三嶋大社の街！",fact:"三嶋大社は伊豆国の一宮として知られる神社です。この旅では三島から新幹線に乗り換えます。",tip:"三島＝三嶋大社・乗換駅",color:"#8373aa"},
{id:"shizuoka",name:"静岡",pref:"静岡県",emoji:"🍵",title:"お茶と駿府の街！",fact:"静岡県はお茶の生産で知られます。静岡市には徳川家康ゆかりの駿府城跡があります。",tip:"静岡＝お茶・駿府",color:"#528a53"},
{id:"hamamatsu",name:"浜松",pref:"静岡県",emoji:"🎹",title:"楽器の街！",fact:"浜松には楽器メーカーが集まり、近くには浜名湖があります。",tip:"浜松＝楽器・浜名湖",color:"#5d70aa"},
{id:"nagoya",name:"名古屋",pref:"愛知県",emoji:"🏯",title:"尾張の城下町！",fact:"名古屋は愛知県の県庁所在地。名古屋城の金のしゃちほこが有名です。",tip:"名古屋＝愛知県・名古屋城",color:"#ad7d3a"},
{id:"kyoto",name:"京都",pref:"京都府",emoji:"⛩️",title:"歴史の都に到着！",fact:"京都は794年に平安京が置かれた街で、清水寺などの歴史的建造物があります。",tip:"京都＝平安京・寺社",color:"#965b92"},
{id:"shinosaka",name:"新大阪",pref:"大阪府",emoji:"🚅",title:"東海道編ゴール！",fact:"新大阪駅は東海道新幹線と山陽新幹線がつながる交通の要所です。",tip:"新大阪＝大阪府・新幹線の結節点",color:"#2875aa"}
];
function art(station,acquired){
 const c=station.color;
 return '<svg viewBox="0 0 168 168" class="stamp-art" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+station.name+'駅の'+(acquired?'獲得済み':'未獲得')+'スタンプ">'+
 '<circle cx="84" cy="84" r="76" fill="'+(acquired?'#fffefa':'#eceff0')+'" stroke="'+(acquired?c:'#b1bbc2')+'" stroke-width="5"/>'+
 '<circle cx="84" cy="84" r="65" fill="none" stroke="'+(acquired?c:'#b1bbc2')+'" stroke-width="2.5" stroke-dasharray="2 5"/>'+
 '<text x="84" y="74" text-anchor="middle" font-size="43">'+(acquired?station.emoji:'🔒')+'</text>'+
 '<text x="84" y="111" text-anchor="middle" font-weight="bold" font-size="21" fill="'+(acquired?c:'#919ba3')+'">'+station.name+'</text>'+
 '<text x="84" y="131" text-anchor="middle" font-size="10" fill="'+(acquired?c:'#919ba3')+'">'+(acquired?'旅の記念':'未到着')+'</text></svg>';
}
window.STATION_STAMPS={stops,art};
})();
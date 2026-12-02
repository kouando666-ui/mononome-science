(function(){
const models=[
{id:"e233",name:"E233系3000番台",line:"東海道線",unlock:0,type:"local",info:"緑とオレンジの帯が目印。東海道線で活躍する近郊形電車。"},
{id:"e231",name:"E231系1000番台",line:"東海道線",unlock:5,type:"local",info:"東海道線などで活躍する近郊形電車。小田原に到着すると図鑑に加わります。"},
{id:"n700s",name:"N700S",line:"東海道新幹線",unlock:15,type:"bullet",info:"2020年に登場した新幹線。三島で新幹線に乗り換える記念に獲得。"},
{id:"n700a",name:"N700A",line:"東海道新幹線",unlock:25,type:"bullet",info:"東海道新幹線で活躍してきた車両。浜松到着で獲得します。"}];
function art(id){
 const m=models.find(t=>t.id===id)||models[0],sh=m.type==="bullet";
 let windows=Array.from({length:sh?6:5},(_,i)=>'<rect x="'+(40+i*(sh?28:38))+'" y="'+(sh?69:49)+'" width="'+(sh?17:28)+'" height="'+(sh?11:23)+'" rx="3" fill="#659db7"/>').join("");
 let body=sh?'<path d="M22 57 H205 Q260 54 302 79 Q321 91 299 99 H22 Q13 99 13 86 V68 Q13 57 22 57Z" fill="#fff" stroke="#8ba0ac" stroke-width="2"/><path d="M15 84 H310 L299 93 H15Z" fill="#216bb6"/><path d="M235 69 Q272 67 292 83 H258Z" fill="#6d9fb8"/>':
 '<rect x="21" y="39" width="283" height="62" rx="12" fill="#ecf1f3" stroke="#9aadb6" stroke-width="2"/><path d="M22 79 H303 V87 H22Z" fill="#e99b40"/><path d="M22 87 H303 V95 H22Z" fill="#2b9968"/><rect x="263" y="48" width="29" height="28" rx="5" fill="#4d7a92"/>';
 return '<svg class="vehicle-art" viewBox="0 0 330 136" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+m.name+'の簡略イラスト"><rect width="330" height="136" rx="13" fill="#e8f5fc"/><circle cx="284" cy="20" r="13" fill="#ffce67"/><path d="M0 108 Q80 78 144 106 T330 106 V136 H0" fill="#b3d8ae"/><path d="M8 111 H324 M8 120 H324" stroke="#62747f" stroke-width="3"/>'+body+windows+'<circle cx="67" cy="102" r="7" fill="#415866"/><circle cx="252" cy="102" r="7" fill="#415866"/></svg>';
}
function scene(id,animate=true){return '<div class="train-arrival-scene"><span class="train-arrival-sun">☀️</span><span class="train-arrival-station">🚉 到着！</span><span class="train-arrival-track"></span><div class="train-arrival-car '+(animate?'':'train-arrival-still')+'">'+art(id)+'</div></div>';}
window.TRAIN_REWARDS={models,art,scene};
})();
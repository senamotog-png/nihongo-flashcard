const DATA = {"N5": {"Warna": [["赤", "あか", "Merah"], ["青", "あお", "Biru"], ["白", "しろ", "Putih"], ["黒", "くろ", "Hitam"], ["黄色", "きいろ", "Kuning"]], "Kata kerja dasar": [["食べる", "たべる", "Makan"], ["飲む", "のむ", "Minum"], ["行く", "いく", "Pergi"], ["見る", "みる", "Melihat"], ["読む", "よむ", "Membaca"]], "Keluarga": [["父", "ちち", "Ayah (sendiri)"], ["母", "はは", "Ibu (sendiri)"], ["兄", "あに", "Kakak laki-laki (sendiri)"], ["姉", "あね", "Kakak perempuan (sendiri)"], ["妹", "いもうと", "Adik perempuan"]]}, "N4": {"Kata kerja": [["続ける", "つづける", "Melanjutkan"], ["決める", "きめる", "Memutuskan"], ["調べる", "しらべる", "Memeriksa / mencari tahu"], ["間に合う", "まにあう", "Tepat waktu / keburu"], ["申し込む", "もうしこむ", "Mendaftar"]], "Kehidupan sehari-hari": [["引っ越す", "ひっこす", "Pindah rumah"], ["片付ける", "かたづける", "Merapikan"], ["壊れる", "こわれる", "Rusak"], ["沸かす", "わかす", "Mendidihkan"], ["迎える", "むかえる", "Menjemput / menyambut"]]}, "N3": {"Pekerjaan dan komunikasi": [["確認する", "かくにんする", "Memastikan / memeriksa"], ["報告する", "ほうこくする", "Melaporkan"], ["相談する", "そうだんする", "Berkonsultasi"], ["担当する", "たんとうする", "Bertanggung jawab atas"], ["準備する", "じゅんびする", "Mempersiapkan"]], "Pikiran dan pendapat": [["意見", "いけん", "Pendapat"], ["理由", "りゆう", "Alasan"], ["状況", "じょうきょう", "Situasi / keadaan"], ["必要", "ひつよう", "Perlu / kebutuhan"], ["経験", "けいけん", "Pengalaman"]]}};
const $ = id => document.getElementById(id);
let level="N5", category="", cards=[], index=0, flipped=false, deferredPrompt=null;
const key = (l,c)=>`nihongo-known-${l}-${c}`;
function init(){
  $("level").innerHTML=Object.keys(DATA).map(l=>`<option>${l}</option>`).join("");
  $("level").addEventListener("change",()=>{level=$("level").value;loadCategories()});
  $("category").addEventListener("change",()=>{category=$("category").value;loadCards()});
  $("card").addEventListener("click",flip);
  $("prev").onclick=()=>move(-1); $("next").onclick=()=>move(1);
  $("shuffle").onclick=()=>{cards=[...cards].sort(()=>Math.random()-.5);index=0;render()};
  $("mark").onclick=markKnown;
  $("reset").onclick=resetProgress;
  loadCategories();
}
function loadCategories(){
  const cats=Object.keys(DATA[level]);
  $("category").innerHTML=cats.map(c=>`<option>${c}</option>`).join("");
  category=cats[0]; loadCards();
}
function loadCards(){
  cards=DATA[level][category].map(([kanji,reading,meaning])=>({kanji,reading,meaning}));
  index=0; $("categoryInfo").textContent=`${cards.length} kosakata dalam kategori ini.`;
  $("categoryList").innerHTML=Object.keys(DATA[level]).map(c=>`<span class="chip">${c}</span>`).join("");
  render();
}
function flip(){flipped=!flipped;renderCard()}
function renderCard(){
  const c=cards[index]; if(!c)return;
  $("kanji").classList.toggle("hidden",flipped);
  $("reading").classList.toggle("hidden",flipped);
  $("meaning").classList.toggle("hidden",!flipped);
  $("meaning").textContent=c.meaning;
  $("hint").textContent=flipped?"Ketuk kartu untuk kembali":"Ketuk kartu untuk melihat arti";
}
function render(){
  if(!cards.length)return;
  flipped=false; const c=cards[index];
  $("kanji").textContent=c.kanji;$("reading").textContent=c.reading;
  $("meaning").textContent=c.meaning;
  $("position").textContent=`Kartu ${index+1} dari ${cards.length}`;
  $("prev").disabled=index===0;$("next").disabled=index===cards.length-1;
  $("mark").textContent=isKnown(c)?"✓ Sudah hafal":"✓ Sudah hafal";
  renderCard();updateProgress();
}
function move(n){index=Math.max(0,Math.min(cards.length-1,index+n));render()}
function knownSet(){try{return new Set(JSON.parse(localStorage.getItem(key(level,category))||"[]"))}catch{return new Set()}}
function isKnown(c){return knownSet().has(c.kanji+"|"+c.reading)}
function markKnown(){
  const c=cards[index], s=knownSet(), k=c.kanji+"|"+c.reading;
  s.add(k);localStorage.setItem(key(level,category),JSON.stringify([...s]));
  updateProgress();
  if(index<cards.length-1)move(1);else render();
}
function updateProgress(){
  const n=knownSet().size;
  $("knownCount").textContent=`Dikuasai: ${n}`;
  $("progressText").textContent=`${n} dari ${cards.length} kosakata ditandai sudah hafal pada bab ${category} (${level}).`;
}
function resetProgress(){
  if(confirm("Hapus progres untuk bab ini?")){localStorage.removeItem(key(level,category));render()}
}
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("install").classList.remove("hidden")});
$("install").addEventListener("click",async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();deferredPrompt=null;$("install").classList.add("hidden")});
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
init();
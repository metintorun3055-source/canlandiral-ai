<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#080b15">
<title>CANLANDIRAL AI | Yapay Zekâ Stüdyosu</title>
<style>
*{box-sizing:border-box}
body{
 margin:0;
 min-height:100vh;
 min-height:100svh;
 padding:18px;
 display:flex;
 align-items:safe center;
 justify-content:center;
 background:
 radial-gradient(ellipse at 50% 0%,#202c58 0%,transparent 48%),
 #080b15;
 color:#fff;
 font-family:Arial,sans-serif;
}
.app{width:100%;max-width:650px}
header{
 display:flex;
 align-items:center;
 justify-content:space-between;
 margin-bottom:18px;
}
.brand{font-size:19px;font-weight:900;letter-spacing:1px}
.brand span{color:#9e85ff}
.status{
 font-size:10px;
 color:#a9f0d0;
 border:1px solid #315b50;
 padding:7px 10px;
 border-radius:30px;
}
.hero{text-align:center;margin-bottom:18px}
.orb{
 width:92px;height:92px;
 margin:0 auto 12px;
 border-radius:50%;
 background:
 radial-gradient(circle at 35% 30%,#fff 0%,#b9a6ff 9%,#7355ed 30%,#203c9c 62%,#0a1025 78%);
 box-shadow:0 0 28px #7959ff88,0 0 75px #3c64d544;
 position:relative;
}
.orb:after{
 content:"✦";
 position:absolute;
 inset:0;
 display:grid;
 place-items:center;
 font-size:34px;
 color:white;
 text-shadow:0 0 20px white;
}
h1{font-size:clamp(27px,7vw,39px);margin:0 0 8px}
.hero p{font-size:13px;color:#aab4ca;margin:0}
.panel{
 background:linear-gradient(145deg,#171e31,#101625);
 border:1px solid #303b57;
 border-radius:19px;
 padding:17px;
 box-shadow:0 18px 55px #0005;
}
.label{font-size:13px;font-weight:bold;margin-bottom:9px}
textarea{
 width:100%;height:88px;
 resize:none;
 border:1px solid #34415e;
 background:#0b1120;
 border-radius:12px;
 padding:13px;
 color:white;
 font:14px Arial;
 outline:none;
}
textarea:focus{border-color:#9275ff}
textarea::placeholder{color:#78849e}
.modes{
 display:grid;
 grid-template-columns:repeat(3,1fr);
 gap:8px;
 margin-top:13px;
}
.mode{
 background:#111a2b;
 border:1px solid #34415b;
 border-radius:11px;
 padding:11px 4px;
 color:#bdc7db;
 font-size:12px;
 cursor:pointer;
}
.mode.active{
 background:#34265e;
 border-color:#9576ff;
 color:#fff;
}
.mode b{display:block;font-size:19px;margin-bottom:5px}
.options{
 display:grid;
 grid-template-columns:1fr 1fr;
 gap:9px;
 margin-top:13px;
}
select,input[type=file],input[type=password]{
 width:100%;
 padding:11px;
 border-radius:10px;
 background:#0b1120;
 color:white;
 border:1px solid #34415b;
 font-size:12px;
}
#photoBox,#codeBox{margin-top:12px}
.create{
 width:100%;
 border:0;
 border-radius:12px;
 padding:16px;
 margin-top:15px;
 background:linear-gradient(100deg,#7651e8,#397ce9);
 color:white;
 font-weight:bold;
 font-size:15px;
 letter-spacing:.7px;
 cursor:pointer;
 box-shadow:0 7px 25px #6749d955;
}
.create:disabled{opacity:.55;cursor:wait}
.create:active{transform:scale(.99)}
#message{
 text-align:center;
 color:#c4b4ff;
 font-size:12px;
 min-height:15px;
 margin-top:10px;
}
#result{margin-top:12px;text-align:center}
#result video,#result img{width:100%;max-height:70vh;object-fit:contain;border-radius:12px;background:#000}
#result a{display:inline-block;margin-top:10px;color:#c4b4ff;font-size:13px}
footer{
 text-align:center;
 font-size:10px;
 color:#6f7b94;
 margin-top:13px;
}
[hidden]{display:none!important}
@media(max-height:760px){
 body{padding:10px}
 .hero{margin-bottom:12px}
 .orb{width:65px;height:65px;margin-bottom:8px}
 .orb:after{font-size:25px}
 h1{font-size:27px}
 .panel{padding:13px}
 textarea{height:65px}
 .mode{padding:8px 3px}
 .mode b{font-size:16px;margin-bottom:3px}
}
@media(max-width:380px){
 body{padding:10px}
 .brand{font-size:16px}
 .status{font-size:9px}
 .panel{padding:12px}
 .mode{font-size:10px}
}
</style>
</head>
<body>

<main class="app">

<header>
 <div class="brand">✦ CANLANDIRAL <span>AI</span></div>
 <div class="status">YARATICI STÜDYO</div>
</header>

<section class="hero">
 <div class="orb"></div>
 <h1>Hayal gücünün sınırı yok.</h1>
 <p>Fikrini yaz. Yapay zekâ onu hayata geçirsin.</p>
</section>

<section class="panel">

 <div class="label">Ne oluşturmak istiyorsun?</div>

 <textarea id="prompt" placeholder="Örneğin: Gece İstanbul üzerinde uçan fütüristik bir araba..."></textarea>

 <div class="label" style="margin-top:16px">Oluşturma türünü seç</div>

 <div class="modes">
  <button type="button" class="mode active" data-mode="text">
   <b>🎬</b>Metinden Video
  </button>
  <button type="button" class="mode" data-mode="photo">
   <b>📷</b>Fotoğraftan Video
  </button>
  <button type="button" class="mode" data-mode="image">
   <b>🖼️</b>Görsel Oluştur
  </button>
 </div>

 <div class="options" id="options">
  <div id="durationBox">
   <div class="label">Video süresi</div>
   <select id="duration">
    <option value="5">5 saniye</option>
    <option value="10">10 saniye</option>
   </select>
  </div>
  <div id="formatBox">
   <div class="label">Görüntü formatı</div>
   <select id="format">
    <option value="16:9">Yatay 16:9</option>
    <option value="9:16">Dikey 9:16</option>
    <option value="1:1">Kare 1:1</option>
   </select>
  </div>
 </div>

 <div id="photoBox" hidden>
  <div class="label">Fotoğrafını yükle</div>
  <input type="file" id="photo" accept="image/*">
 </div>

 <div id="codeBox">
  <div class="label">Erişim kodu</div>
  <input type="password" id="code" autocomplete="off" placeholder="Sana verilen kod">
 </div>

 <button type="button" class="create" id="create">
  ✦ HAYALİNİ OLUŞTUR
 </button>

 <div id="message" role="status"></div>
 <div id="result" hidden></div>

</section>

<footer>
 CANLANDIRAL AI · Hayallerine hayat ver.
</footer>

</main>

<script>
let selectedMode="text";

const modeButtons=document.querySelectorAll(".mode");
const durationBox=document.getElementById("durationBox");
const photoBox=document.getElementById("photoBox");
const formatBox=document.getElementById("formatBox");
const message=document.getElementById("message");
const result=document.getElementById("result");
const createButton=document.getElementById("create");
const codeInput=document.getElementById("code");

try{codeInput.value=localStorage.getItem("erisimKodu")||"";}catch{}

modeButtons.forEach(button=>{
 button.addEventListener("click",()=>{
  modeButtons.forEach(item=>item.classList.remove("active"));
  button.classList.add("active");

  selectedMode=button.dataset.mode;
  durationBox.hidden=selectedMode==="image";
  photoBox.hidden=selectedMode!=="photo";
  formatBox.hidden=selectedMode==="photo";
  if(!createButton.disabled)message.textContent="";
 });
});

const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));

async function api(path,options={}){
 const response=await fetch(path,{
  ...options,
  headers:{"x-erisim-kodu":encodeURIComponent(codeInput.value.trim())}
 });
 const data=await response.json().catch(()=>({}));
 if(!response.ok){
  const error=new Error(data.error||"Sunucuya ulaşılamadı. Tekrar dene.");
  error.status=response.status;
  throw error;
 }
 return data;
}

async function waitForResult(job){
 const start=Date.now();
 let failures=0;
 while(Date.now()-start<20*60*1000){
  await wait(4000);
  let state;
  try{
   state=await api(`/api/status?kind=${job.kind}&id=${encodeURIComponent(job.id)}`);
   failures=0;
  }catch(error){
   // Kısa bağlantı kopmalarında üretimi kaybetme
   if(error.status===401||++failures>=8)throw error;
   continue;
  }
  if(state.status==="complete"&&state.url)return state.url;
  if(state.status==="error")throw new Error(state.error||"Üretim başarısız oldu.");
  if(state.status==="canceled")throw new Error("Üretim iptal edildi.");
  const seconds=Math.round((Date.now()-start)/1000);
  message.textContent=(state.status==="queued"?"Sırada bekliyor":"Hayalin oluşturuluyor")+`... (${seconds} sn)`;
 }
 throw new Error("Üretim çok uzun sürdü. Sonucu Magic Hour kütüphanende kontrol et.");
}

function showResult(kind,url){
 const media=document.createElement(kind==="video"?"video":"img");
 media.src=url;
 if(kind==="video"){media.controls=true;media.playsInline=true;}
 else media.alt="Oluşturulan görsel";
 const link=document.createElement("a");
 link.href=url;
 link.target="_blank";
 link.rel="noopener";
 link.textContent="Aç / indir";
 result.replaceChildren(media,link);
 result.hidden=false;
 result.scrollIntoView({behavior:"smooth",block:"nearest"});
}

createButton.addEventListener("click",async()=>{
 const prompt=document.getElementById("prompt").value.trim();
 const photo=document.getElementById("photo").files[0];

 if(!prompt){
  message.textContent="Lütfen hayalini anlatan bir metin yaz.";
  return;
 }

 if(selectedMode==="photo"&&!photo){
  message.textContent="Lütfen önce bir fotoğraf yükle.";
  return;
 }

 if(!codeInput.value.trim()){
  message.textContent="Lütfen erişim kodunu yaz.";
  return;
 }

 const form=new FormData();
 form.set("mode",selectedMode);
 form.set("prompt",prompt);
 form.set("format",document.getElementById("format").value);
 form.set("duration",document.getElementById("duration").value);
 if(selectedMode==="photo")form.set("photo",photo);

 createButton.disabled=true;
 result.hidden=true;
 result.replaceChildren();
 message.textContent="Gönderiliyor...";

 try{
  const job=await api("/api/create",{method:"POST",body:form});
  try{localStorage.setItem("erisimKodu",codeInput.value.trim());}catch{}
  const url=await waitForResult(job);
  showResult(job.kind,url);
  message.textContent=`Hazır! (${job.credits} kredi kullanıldı)`;
 }catch(error){
  message.textContent=error instanceof TypeError?"Bağlantı kurulamadı. İnternetini kontrol et.":error.message;
 }finally{
  createButton.disabled=false;
 }
});
</script>

</body>
</html>

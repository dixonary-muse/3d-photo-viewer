"use strict";
/* ================= i18n ================= */
var I18N = {
en:{
  help:"Help", hint:"Drag, move your pointer, or tilt to look around", reset:"Reset view",
  pick:"Choose a photo", demo:"Demo scene", ai:"Enhance with AI depth", aiSub:"downloads ~25 MB model once",
  cancel:"Cancel", strength:"3D strength", focus:"Focal plane", margin:"Edge margin (zoom)",
  sway:"Auto-sway", tilt:"Tilt to move", invert:"Invert depth", showDepth:"View depth map",
  compare:"Hold to compare", snapshot:"Save snapshot PNG", video:"Export sway video", close:"Close",
  helpTitle:"How it works", fontSize:"Font size", fullscreen:"Fullscreen", exitFullscreen:"Exit fullscreen",
  frameFill:"Fill", frameFit:"Fit", frameLabel:"Photo framing", details:"Details",
  badgeDemo:"Demo scene · built-in depth", badgeInstant:"Instant depth estimate", badgeAI:"AI depth · Depth Anything",
  privacy:"<b>Your photo never leaves this device.</b> All depth estimation and rendering happen locally in your browser. The only download is the optional AI depth model (~25 MB, from Hugging Face) if you tap “Enhance with AI depth” — your photo is not sent with it. Language and font-size choices are remembered and shared with the other Dixonary GitHub mini apps; other settings last for this session only.",
  stDemo:"This is a built-in demo scene with known depth. Drag or move your pointer — then choose one of your own photos.",
  stInstant:"Instant depth estimate ready — drag, move your pointer, or tilt. For a much better result, try “Enhance with AI depth”.",
  stAIReady:"AI depth applied. Drag or tilt to feel the difference.",
  stAILoading:"Downloading the AI depth model (~25 MB, one time). The viewer stays fully usable meanwhile.",
  stAIRunning:"AI is estimating depth on this device…",
  stAICancelled:"AI depth cancelled. The instant estimate is still active.",
  stAITimeout:"AI depth timed out and was stopped. The instant estimate is still active — you can retry, ideally on Wi-Fi.",
  stAIFallback:"The background worker was blocked in this app view, so AI depth is retrying directly in the page (single-thread). The viewer stays usable while it downloads.",
  stAILibLoading:"Loading the AI library directly in the page…",
  stAIRunningMain:"AI is estimating depth directly in the page — the view may pause briefly. If it fails, the instant estimate stays.",
  stAIFailed:"AI depth could not run in this app view, so the instant estimate is still active and everything else keeps working. You can retry (ideally on Wi-Fi) or keep using instant depth.",
  stAIStale:"Photo changed while AI was working, so that result was discarded. Tap “Enhance” again for this photo.",
  stBadFile:"That file could not be opened as an image. If it is a HEIC photo, export or share it as JPEG first, then pick it again.",
  stNotImage:"Please choose an image file.",
  stTiltOn:"Tilt is on — lean your phone gently to look around. Tap again to turn it off.",
  stTiltOff:"Tilt is off.",
  stTiltDenied:"Motion permission was denied, so tilt stays off. Dragging still works.",
  stTiltUnsupported:"This device or browser does not provide motion sensing. Dragging still works.",
  stSnapShared:"Snapshot handed to the share sheet — pick where to save it.",
  stSnapSaved:"Snapshot PNG downloaded.",
  stSnapCancelled:"Snapshot sharing was cancelled; nothing was saved.",
  stSnapFailed:"Snapshot failed ({msg}). Try again.",
  stVideoRec:"Recording a 4-second sway loop ({fmt})… keep this tab in front.",
  stVideoShared:"Video ({fmt}) handed to the share sheet — pick where to save it.",
  stVideoSaved:"Video ({fmt}) downloaded.",
  stVideoCancelled:"Video sharing was cancelled; nothing was saved.",
  stVideoFailed:"Video export failed ({msg}). Snapshot PNG still works.",
  stVideoUnsupported:"Video export is not supported in this browser. Snapshot PNG still works.",
  stNoGL:"WebGL is unavailable, so a simpler layered view is used — the 3D effect will be gentler.",
  stDrop:"Drop the photo to view it in 3D.",
  helpBody:
    "<h3>1 · Pick a photo</h3><p>Tap <b>Choose a photo</b> (or drag one onto the picture on desktop). Photos with a clear subject in front of a background — people, pets, objects, street scenes — give the strongest effect.</p>"+
    "<h3>2 · Look around</h3><p><b>Drag</b> with a finger, <b>move the pointer</b>, or turn on <b>Tilt to move</b> and lean the phone (iPhone asks for motion permission first). Foreground and background shift against each other, like Facebook 3D photos. <b>Auto-sway</b> moves gently on its own; <b>Reset view</b> centres everything. The <b>expand button</b> at the top-right fills the screen with the photo (on iPhone this is an in-app full-screen view); tap <b>Exit fullscreen</b> in the corner — or press Escape on desktop — to return. The frame adapts to your photo's shape: <b>Fill</b> (default) covers the frame edge-to-edge like Facebook, cropping a little on very tall or wide photos; <b>Fit</b> always shows the whole photo, with a blurred backdrop only when the shapes differ. Snapshots and videos use whichever framing you chose.</p>"+
    "<h3>3 · Instant depth vs AI depth</h3><p>The moment you pick a photo, an <b>instant estimate</b> is made on-device from cues like subject position and sharpness — it works within a second but is rough. <b>Enhance with AI depth</b> downloads a small Depth Anything model (~25 MB, one time, cached by the browser afterwards) and runs it in a background worker so the viewer stays responsive. If the app view blocks that worker, it automatically retries directly in the page in single-thread mode at a smaller size — downloading stays responsive, but the final calculation may pause the view briefly, and Cancel works until that calculation starts. If both paths are blocked, a plain message plus a small technical <b>Details</b> line is shown and the instant estimate simply stays. Your photo is never uploaded either way.</p>"+
    "<h3>4 · Sliders &amp; toggles</h3><ul><li><b>3D strength</b> — how far layers shift. Too much stretches edges.</li><li><b>Focal plane</b> — the depth that stays still; move it toward the subject.</li><li><b>Edge margin</b> — zooms in slightly so shifting never reveals gaps.</li><li><b>Invert depth</b> — if near and far look swapped.</li><li><b>View depth map</b> — bright = near, dark = far.</li><li><b>Hold to compare</b> — press and hold to see the flat original.</li></ul>"+
    "<h3>5 · Save &amp; share</h3><p><b>Save snapshot PNG</b> captures the current 3D view. <b>Export sway video</b> records a 4-second looping sway (MP4 where the browser supports it, otherwise WebM — the format is labelled). On a phone both open the share sheet so you can save to Photos or Files.</p>"+
    "<h3>Honest limits</h3><p>A single flat photo contains no true depth data. Unlike iPhone Portrait mode — whose depth map browsers cannot read from the file — depth here is <b>estimated</b>, so results vary by photo: busy edges, glass, mirrors and very flat scenes can look warped. Large photos are downscaled for processing while keeping display quality. HEIC files may need converting to JPEG first (the iOS photo picker normally supplies JPEG automatically).</p>"+
    "<h3>Privacy</h3><p>Your photo is processed entirely on this device and never uploaded. The only network use is the optional AI model download. No accounts, no analytics; language and font-size choices are remembered and shared with the other Dixonary GitHub mini apps, while other settings last for this session only.</p>"
},
zh:{
  help:"說明", hint:"拖動、移動指標或傾斜手機來環顧", reset:"重置視角",
  pick:"選擇相片", demo:"示範場景", ai:"以 AI 深度增強", aiSub:"需下載約 25 MB 模型（一次）",
  cancel:"取消", strength:"3D 強度", focus:"焦平面", margin:"邊緣留白（放大）",
  sway:"自動搖擺", tilt:"傾斜移動", invert:"反轉深度", showDepth:"查看深度圖",
  compare:"按住比較原圖", snapshot:"儲存快照 PNG", video:"匯出搖擺影片", close:"關閉",
  helpTitle:"使用說明", fontSize:"字體大小", fullscreen:"全螢幕", exitFullscreen:"退出全螢幕",
  frameFill:"填滿", frameFit:"完整顯示", frameLabel:"相片框法", details:"詳情",
  badgeDemo:"示範場景 · 內置深度", badgeInstant:"即時深度估算", badgeAI:"AI 深度 · Depth Anything",
  privacy:"<b>你的相片不會離開這部裝置。</b>所有深度估算與渲染都在瀏覽器本機進行。唯一會下載的是可選的 AI 深度模型（約 25 MB，來自 Hugging Face），而且只有在你點按「以 AI 深度增強」時才下載——相片不會隨之傳送。語言與字體選擇會記住並同其他 Dixonary GitHub 小工具共用，其他設定只保留於本次工作階段。",
  stDemo:"這是內置的示範場景，深度已知。試下拖動或移動指標，然後選擇你自己的相片。",
  stInstant:"即時深度估算完成——拖動、移動指標或傾斜手機即可。想效果更好，可試「以 AI 深度增強」。",
  stAIReady:"已套用 AI 深度。拖動或傾斜手機感受分別。",
  stAILoading:"正在下載 AI 深度模型（約 25 MB，只需一次）。期間檢視器可照常使用。",
  stAIRunning:"AI 正在這部裝置上估算深度…",
  stAICancelled:"已取消 AI 深度，仍使用即時估算。",
  stAITimeout:"AI 深度逾時並已停止，仍使用即時估算——可再試，建議使用 Wi-Fi。",
  stAIFallback:"背景 worker 在此 app 檢視中被阻擋，AI 深度正改為直接在頁面內重試（單線程）。下載期間檢視器可照常使用。",
  stAILibLoading:"正在頁面內直接載入 AI 程式庫…",
  stAIRunningMain:"AI 正在頁面內直接估算深度——畫面可能短暫停頓。如失敗，會繼續使用即時估算。",
  stAIFailed:"AI 深度無法在此 app 檢視中運行，仍使用即時估算，其他功能照常運作。可再試（建議使用 Wi-Fi），或繼續使用即時深度。",
  stAIStale:"AI 運算期間相片已更換，該結果已捨棄。請再點「以 AI 深度增強」處理這張相片。",
  stBadFile:"無法把該檔案開啟為圖片。如果是 HEIC 相片，請先匯出或分享為 JPEG 再選擇。",
  stNotImage:"請選擇圖片檔案。",
  stTiltOn:"傾斜已開啟——輕輕傾斜手機來環顧。再點一次關閉。",
  stTiltOff:"傾斜已關閉。",
  stTiltDenied:"動作權限被拒絕，傾斜保持關閉。拖動仍然可用。",
  stTiltUnsupported:"此裝置或瀏覽器不提供動作感應。拖動仍然可用。",
  stSnapShared:"快照已交到分享表——選擇儲存位置即可。",
  stSnapSaved:"快照 PNG 已下載。",
  stSnapCancelled:"已取消分享快照，沒有儲存任何檔案。",
  stSnapFailed:"快照失敗（{msg}）。請再試。",
  stVideoRec:"正在錄製 4 秒搖擺循環（{fmt}）…請保持此分頁在前景。",
  stVideoShared:"影片（{fmt}）已交到分享表——選擇儲存位置即可。",
  stVideoSaved:"影片（{fmt}）已下載。",
  stVideoCancelled:"已取消分享影片，沒有儲存任何檔案。",
  stVideoFailed:"影片匯出失敗（{msg}）。快照 PNG 仍然可用。",
  stVideoUnsupported:"此瀏覽器不支援影片匯出。快照 PNG 仍然可用。",
  stNoGL:"WebGL 不可用，改用較簡單的分層檢視——3D 效果會較輕微。",
  stDrop:"放開相片即可 3D 檢視。",
  helpBody:
    "<h3>1 · 選擇相片</h3><p>點按<b>選擇相片</b>（桌面上亦可把相片拖到畫面上）。主體與背景分明嘅相——人物、寵物、物件、街景——效果最強。</p>"+
    "<h3>2 · 環顧四周</h3><p>用手指<b>拖動</b>、<b>移動指標</b>，或開啟<b>傾斜移動</b>後傾斜手機（iPhone 會先要求動作權限）。前景與背景會互相錯動，就像 Facebook 3D 相片一樣。<b>自動搖擺</b>會自己輕輕移動；<b>重置視角</b>回到中央。右上角的<b>放大按鈕</b>會讓相片填滿螢幕（iPhone 上是 app 內全螢幕檢視）；點按角落的<b>退出全螢幕</b>（桌面可按 Escape）即可返回。畫框會配合相片形狀：<b>填滿</b>（預設）像 Facebook 一樣邊到邊覆蓋畫框，太高或太闊的相會裁走少許；<b>完整顯示</b>永遠顯示整張相，形狀不同時才有模糊背景。快照與影片會跟隨你選的框法。</p>"+
    "<h3>3 · 即時深度與 AI 深度</h3><p>一選相片，裝置會即時按主體位置、清晰度等線索做<b>即時估算</b>——一秒內可用，但較粗糙。<b>以 AI 深度增強</b>會下載一個小型 Depth Anything 模型（約 25 MB，只需一次，之後由瀏覽器快取），並在背景 worker 運行，檢視器保持流暢。如 app 檢視阻擋該 worker，會自動改為在頁面內以單線程、較小尺寸重試——下載期間仍可操作，但最後計算可能令畫面短暫停頓，計算開始前可按取消。如兩條路都被阻擋，會顯示清楚訊息和一行技術<b>詳情</b>，即時估算會繼續使用。兩種方式都不會上傳你的相片。</p>"+
    "<h3>4 · 滑桿與開關</h3><ul><li><b>3D 強度</b>——圖層錯動幅度，太高會拉扯邊緣。</li><li><b>焦平面</b>——保持靜止的深度，移向主體效果較好。</li><li><b>邊緣留白</b>——稍微放大，避免錯動時露出空隙。</li><li><b>反轉深度</b>——遠近看起來倒轉時使用。</li><li><b>查看深度圖</b>——亮＝近，暗＝遠。</li><li><b>按住比較原圖</b>——按住查看平面原圖。</li></ul>"+
    "<h3>5 · 儲存與分享</h3><p><b>儲存快照 PNG</b>擷取目前 3D 視角。<b>匯出搖擺影片</b>錄製 4 秒循環搖擺（瀏覽器支援時用 MP4，否則 WebM，會標明格式）。手機上兩者都會開啟分享表，可儲存到相片或檔案。</p>"+
    "<h3>誠實的限制</h3><p>一張平面相片本身沒有真實深度數據。與 iPhone 人像模式不同（其深度圖瀏覽器無法從檔案讀取），這裡的深度是<b>估算</b>出來的，效果視乎相片：邊緣複雜、玻璃、鏡面、非常平坦的場景可能看起來扭曲。大相片會縮小處理以保持顯示質素。HEIC 檔案可能需先轉為 JPEG（iOS 相片選擇器通常會自動提供 JPEG）。</p>"+
    "<h3>私隱</h3><p>你的相片全程在這部裝置處理，永不上傳。唯一網絡使用是可選的 AI 模型下載。無帳戶、無分析；語言與字體選擇會記住並同其他 Dixonary GitHub 小工具共用，其他設定只保留於本次工作階段。</p>"
}};
var lang = "en";
var fontSize = "m";
try {
  var _sharedLang = localStorage.getItem("dixonary-lang");
  if (_sharedLang === "zh" || _sharedLang === "en") lang = _sharedLang;
  localStorage.setItem("dixonary-lang", lang);
  var _sharedFs = localStorage.getItem("dixonary-font-size");
  if (_sharedFs === "s" || _sharedFs === "m" || _sharedFs === "l") fontSize = _sharedFs;
  localStorage.setItem("dixonary-font-size", fontSize);
} catch(e){}
function t(k){ return I18N[lang][k] || I18N.en[k] || k; }
function fmt(s, o){ return s.replace(/\{(\w+)\}/g, function(m,k){ return (o&&o[k]!=null)?o[k]:m; }); }

var $ = function(id){ return document.getElementById(id); };
var stage=$("stage"), canvas=$("gl"), statusEl=$("status");
var lastStatus=null; // {key, params, cls, detail}
function setStatus(key, params, cls, detail){
  lastStatus={key:key,params:params||null,cls:cls||"",detail:detail||""};
  $("statusText").textContent = fmt(t(key), params);
  var dEl=$("statusDetails");
  if(detail){ dEl.textContent=t("details")+": "+detail; dEl.hidden=false; }
  else { dEl.textContent=""; dEl.hidden=true; }
  statusEl.className = "status" + (cls ? " "+cls : "");
}
/* ================= state ================= */
var state = {
  imageCanvas:null, depthCanvas:null, depthSource:"demo", imageId:0,
  strength:0.55, focus:0.45, margin:0.07,
  frameMode:"fill",
  sway:!window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  tilt:false, invert:false, showDepth:false, compare:false,
  view:{x:0,y:0}, target:{x:0,y:0}, lastInteract:0, recording:false
};
var bgObjectUrl=null;
var immersive=false, savedScrollY=0;

function makeCanvas(w,h){ var c=document.createElement("canvas"); c.width=w; c.height=h; return c; }
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }

/* ================= demo scene (painted locally, known depth) ================= */
function paintDemo(){
  var W=1280,H=960, img=makeCanvas(W,H), dep=makeCanvas(W,H);
  var rng=(function(seed){ return function(){ seed=(seed*1103515245+12345)%2147483648; return seed/2147483648; }; })(42);
  function ridge(baseY,amp,n){ var pts=[]; for(var i=0;i<=n;i++){ pts.push([W*i/n, baseY - Math.abs(Math.sin(i*1.7+baseY))*amp - rng()*amp*0.5]); } return pts; }
  function poly(ctx,pts,bottom){ ctx.beginPath(); ctx.moveTo(-20,bottom); pts.forEach(function(p){ctx.lineTo(p[0],p[1]);}); ctx.lineTo(W+20,bottom); ctx.closePath(); ctx.fill(); }
  function pine(ctx,x,y,s){ ctx.beginPath();
    ctx.moveTo(x,y-3.2*s); ctx.lineTo(x+0.85*s,y-1.7*s); ctx.lineTo(x+0.45*s,y-1.7*s);
    ctx.lineTo(x+1.05*s,y-0.55*s); ctx.lineTo(x+0.16*s,y-0.55*s); ctx.lineTo(x+0.16*s,y);
    ctx.lineTo(x-0.16*s,y); ctx.lineTo(x-0.16*s,y-0.55*s); ctx.lineTo(x-1.05*s,y-0.55*s);
    ctx.lineTo(x-0.45*s,y-1.7*s); ctx.lineTo(x-0.85*s,y-1.7*s); ctx.closePath(); ctx.fill(); }
  var farRidge=ridge(520,190,9), midRidge=ridge(610,130,8);
  var treesBack=[],treesFront=[],i;
  for(i=0;i<26;i++) treesBack.push([rng()*W, 640+rng()*70, 26+rng()*30]);
  for(i=0;i<9;i++) treesFront.push([40+rng()*(W-80), 900+rng()*50, 70+rng()*70]);
  treesFront.sort(function(a,b){return a[1]-b[1];});
  function paint(ctx,mode){
    function col(c,d){ if(mode==="depth"){ var g=Math.round(d*255); return "rgb("+g+","+g+","+g+")"; } return c; }
    // sky
    if(mode==="depth"){ ctx.fillStyle=col(null,0.04); ctx.fillRect(0,0,W,H); }
    else{ var g=ctx.createLinearGradient(0,0,0,640);
      g.addColorStop(0,"#1d3a5f"); g.addColorStop(0.45,"#3d6e8f"); g.addColorStop(0.78,"#e8a05c"); g.addColorStop(1,"#f7c873");
      ctx.fillStyle=g; ctx.fillRect(0,0,W,H); }
    // sun + glow
    if(mode!=="depth"){ var rg=ctx.createRadialGradient(880,430,10,880,430,300);
      rg.addColorStop(0,"rgba(255,214,140,.95)"); rg.addColorStop(0.25,"rgba(255,180,90,.45)"); rg.addColorStop(1,"rgba(255,180,90,0)");
      ctx.fillStyle=rg; ctx.fillRect(480,60,800,700); }
    ctx.fillStyle=col("#ffe3a3",0.05); ctx.beginPath(); ctx.arc(880,430,58,0,7); ctx.fill();
    // far mountains (snow caps in colour mode)
    ctx.fillStyle=col("#46648a",0.22); poly(ctx,farRidge,660);
    if(mode!=="depth"){ ctx.fillStyle="rgba(240,248,255,.9)";
      farRidge.forEach(function(p){ if(p[1]<400){ ctx.beginPath(); ctx.moveTo(p[0]-34,p[1]+42); ctx.lineTo(p[0],p[1]); ctx.lineTo(p[0]+34,p[1]+42); ctx.lineTo(p[0]+12,p[1]+30); ctx.lineTo(p[0],p[1]+44); ctx.lineTo(p[0]-14,p[1]+28); ctx.closePath(); ctx.fill(); } }); }
    // mid hills
    ctx.fillStyle=col("#2c5a52",0.42); poly(ctx,midRidge,700);
    // lake
    if(mode==="depth"){ ctx.fillStyle=col(null,0.34); ctx.fillRect(0,655,W,190); }
    else{ var lg=ctx.createLinearGradient(0,655,0,845);
      lg.addColorStop(0,"#f2b56b"); lg.addColorStop(0.35,"#7fa8b8"); lg.addColorStop(1,"#2e5f74");
      ctx.fillStyle=lg; ctx.fillRect(0,655,W,190);
      ctx.fillStyle="rgba(255,225,170,.75)";
      for(var j=0;j<46;j++){ var y=665+rng()*165, w=26+rng()*130*(1-Math.abs(y-750)/220);
        ctx.fillRect(880-w/2+(rng()-0.5)*90, y, w, 3.2); }
      ctx.fillStyle="rgba(255,255,255,.35)";
      for(j=0;j<40;j++){ ctx.fillRect(rng()*W, 665+rng()*165, 14+rng()*46, 2.4); } }
    // back treeline
    ctx.fillStyle=col("#1e423c",0.58);
    treesBack.forEach(function(tr){ pine(ctx,tr[0],tr[1]+60,tr[2]); });
    // foreground shore
    ctx.fillStyle=col("#17352c",0.74);
    ctx.beginPath(); ctx.moveTo(0,845);
    ctx.bezierCurveTo(320,800,640,880,960,838); ctx.bezierCurveTo(1120,820,1220,842,W,830);
    ctx.lineTo(W,H); ctx.lineTo(0,H); ctx.closePath(); ctx.fill();
    // front pines
    treesFront.forEach(function(tr){ ctx.fillStyle=col("#0f2a22",0.9); pine(ctx,tr[0],tr[1],tr[2]); });
    // rocks + flowers (nearest)
    ctx.fillStyle=col("#5b6a72",0.94);
    [[150,918,86,34],[1080,930,110,40],[620,946,70,26]].forEach(function(r){
      ctx.beginPath(); ctx.ellipse(r[0],r[1],r[2],r[3],0,0,7); ctx.fill(); });
    if(mode!=="depth"){ var cols=["#ffd166","#ef476f","#f8f4ec","#c77dff"];
      for(var k=0;k<90;k++){ ctx.fillStyle=cols[k%4];
        ctx.beginPath(); ctx.arc(rng()*W, 862+rng()*92, 3.4+rng()*3, 0, 7); ctx.fill(); } }
    else{ ctx.fillStyle=col(null,1);
      for(var k2=0;k2<90;k2++){ ctx.beginPath(); ctx.arc(rng()*W, 862+rng()*92, 5, 0, 7); ctx.fill(); } }
  }
  paint(img.getContext("2d"),"color");
  paint(dep.getContext("2d"),"depth");
  return {image:img, depth:dep};
}

/* ================= instant depth heuristic ================= */
function instantDepth(src){
  var MAX=220, scale=Math.min(1, MAX/Math.max(src.width,src.height));
  var w=Math.max(2,Math.round(src.width*scale)), h=Math.max(2,Math.round(src.height*scale));
  var c=makeCanvas(w,h), ctx=c.getContext("2d",{willReadFrequently:true});
  ctx.drawImage(src,0,0,w,h);
  var px=ctx.getImageData(0,0,w,h).data;
  var lum=new Float32Array(w*h), sat=new Float32Array(w*h), i,x,y;
  for(i=0;i<w*h;i++){ var r=px[i*4]/255,g=px[i*4+1]/255,b=px[i*4+2]/255;
    lum[i]=0.2126*r+0.7152*g+0.0722*b;
    sat[i]=Math.max(r,g,b)-Math.min(r,g,b); }
  var depth=new Float32Array(w*h), min=1e9,max=-1e9;
  for(y=0;y<h;y++) for(x=0;x<w;x++){
    i=y*w+x;
    var gx=(x<w-1?lum[i+1]:lum[i])-(x>0?lum[i-1]:lum[i]);
    var gy=(y<h-1?lum[i+w]:lum[i])-(y>0?lum[i-w]:lum[i]);
    var sharp=clamp(Math.sqrt(gx*gx+gy*gy)*3.2,0,1);
    var dx=(x/w-0.5)/0.42, dy=(y/h-0.46)/0.46;
    var centre=Math.exp(-(dx*dx+dy*dy));
    var vert=Math.pow(y/h,1.25);
    var d=0.40*centre + 0.30*vert + 0.17*sharp + 0.13*sat[i];
    depth[i]=d; if(d<min)min=d; if(d>max)max=d;
  }
  var out=ctx.createImageData(w,h), range=Math.max(1e-6,max-min);
  for(i=0;i<w*h;i++){ var v=Math.round(255*clamp((depth[i]-min)/range,0,1));
    out.data[i*4]=v; out.data[i*4+1]=v; out.data[i*4+2]=v; out.data[i*4+3]=255; }
  ctx.putImageData(out,0,0);
  return smoothCanvas(c);
}
function smoothCanvas(src){
  var cur=src;
  for(var i=0;i<2;i++){
    var w=Math.max(2,Math.round(cur.width/2)), h=Math.max(2,Math.round(cur.height/2));
    var small=makeCanvas(w,h); small.getContext("2d").drawImage(cur,0,0,w,h);
    var big=makeCanvas(src.width,src.height), bctx=big.getContext("2d");
    bctx.imageSmoothingEnabled=true; bctx.imageSmoothingQuality="high";
    bctx.drawImage(small,0,0,src.width,src.height);
    cur=big;
  }
  return cur;
}

/* ================= image intake ================= */
function setImage(imageCanvas, depthCanvas, source, bgUrl){
  state.imageCanvas=imageCanvas; state.depthCanvas=depthCanvas; state.depthSource=source;
  state.imageId++; state.target.x=0; state.target.y=0;
  if(bgObjectUrl && bgObjectUrl!==bgUrl){ /* keep until replaced below */ }
  $("stageBg").style.backgroundImage = bgUrl ? "url("+bgUrl+")" : "";
  uploadTextures(); fitCanvas(); updateBadge();
}
function updateBadge(){
  $("depthBadge").textContent = state.depthSource==="ai" ? t("badgeAI")
    : state.depthSource==="instant" ? t("badgeInstant") : t("badgeDemo");
}
function loadDemo(){
  var d=paintDemo();
  setImage(d.image, d.depth, "demo", d.image.toDataURL("image/jpeg",0.7));
  setStatus("stDemo");
}
function handleFile(file){
  if(!file) return;
  if(file.type && file.type.indexOf("image/")!==0){ setStatus("stNotImage",null,"err"); return; }
  var url=URL.createObjectURL(file);
  var img=new Image();
  img.onload=function(){
    var MAX=2048, scale=Math.min(1, MAX/Math.max(img.naturalWidth,img.naturalHeight));
    var w=Math.max(2,Math.round(img.naturalWidth*scale)), h=Math.max(2,Math.round(img.naturalHeight*scale));
    var c=makeCanvas(w,h); c.getContext("2d").drawImage(img,0,0,w,h);
    var depth=instantDepth(c);
    if(bgObjectUrl) URL.revokeObjectURL(bgObjectUrl);
    bgObjectUrl=url;
    setImage(c, depth, "instant", url);
    setStatus("stInstant",null,"ok");
  };
  img.onerror=function(){ URL.revokeObjectURL(url); setStatus("stBadFile",null,"err"); };
  img.src=url;
}
/* ================= WebGL renderer ================= */
var gl=null, glProg=null, texImage=null, texDepth=null, uni={};
function initGL(){
  try{ gl=canvas.getContext("webgl",{preserveDrawingBuffer:true,antialias:true})
        || canvas.getContext("experimental-webgl",{preserveDrawingBuffer:true}); }
  catch(e){ gl=null; }
  if(!gl) return false;
  var vs="attribute vec2 p;varying vec2 uv;void main(){uv=p*0.5+0.5;gl_Position=vec4(p,0.,1.);}";
  var fs=[
    "precision highp float;varying vec2 uv;",
    "uniform sampler2D tex;uniform sampler2D dep;",
    "uniform vec2 view;uniform float strength;uniform float focus;uniform float margin;",
    "uniform vec2 uvScale;uniform vec2 uvOffset;",
    "uniform float invert;uniform float showDepth;uniform float compare;",
    "void main(){",
    " vec2 c=vec2(0.5);",
    " vec2 base=uvOffset+(c+(uv-c)*(1.0-margin))*uvScale;",
    " float d=texture2D(dep,base).r;",
    " if(invert>0.5) d=1.0-d;",
    " if(showDepth>0.5){ gl_FragColor=vec4(vec3(d),1.0); return; }",
    " float amt=(compare>0.5)?0.0:strength;",
    " vec2 off=view*(d-focus)*amt*uvScale;",
    " vec2 suv=clamp(base+off,vec2(0.001),vec2(0.999));",
    " vec4 col=texture2D(tex,suv);",
    " gl_FragColor=col;",
    "}"
  ].join("\n");
  function shader(type,src){ var s=gl.createShader(type); gl.shaderSource(s,src); gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
  try{
    glProg=gl.createProgram();
    gl.attachShader(glProg,shader(gl.VERTEX_SHADER,vs));
    gl.attachShader(glProg,shader(gl.FRAGMENT_SHADER,fs));
    gl.linkProgram(glProg);
    if(!gl.getProgramParameter(glProg,gl.LINK_STATUS)) throw new Error("link");
  }catch(e){ gl=null; return false; }
  gl.useProgram(glProg);
  var buf=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buf);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  var loc=gl.getAttribLocation(glProg,"p");
  gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  ["tex","dep","view","strength","focus","margin","invert","showDepth","compare","uvScale","uvOffset"].forEach(function(n){
    uni[n]=gl.getUniformLocation(glProg,n);
  });
  gl.uniform1i(uni.tex,0); gl.uniform1i(uni.dep,1);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
  return true;
}
function makeTexture(src){
  var tx=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,tx);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
  return tx;
}
function uploadTextures(){
  if(!gl||!state.imageCanvas) return;
  if(texImage) gl.deleteTexture(texImage);
  if(texDepth) gl.deleteTexture(texDepth);
  gl.activeTexture(gl.TEXTURE0); texImage=makeTexture(state.imageCanvas);
  gl.activeTexture(gl.TEXTURE1); texDepth=makeTexture(state.depthCanvas);
}
var ctx2d=null;
function draw(){
  if(!state.imageCanvas) return;
  var vx=state.view.x, vy=state.view.y;
  if(gl){
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,texImage);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,texDepth);
    gl.uniform2f(uni.view,vx,vy);
    gl.uniform1f(uni.strength,state.strength*0.16);
    gl.uniform1f(uni.focus,state.focus);
    gl.uniform1f(uni.margin,state.margin);
    gl.uniform1f(uni.invert,state.invert?1:0);
    gl.uniform1f(uni.showDepth,state.showDepth?1:0);
    gl.uniform1f(uni.compare,state.compare?1:0);
    gl.uniform2f(uni.uvScale,uvScale.x,uvScale.y);
    gl.uniform2f(uni.uvOffset,uvOffset.x,uvOffset.y);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  }else{
    if(!ctx2d) ctx2d=canvas.getContext("2d");
    var W=canvas.width,H=canvas.height,src=state.showDepth?state.depthCanvas:state.imageCanvas;
    var cropW=src.width*uvScale.x*(1-state.margin), cropH=src.height*uvScale.y*(1-state.margin);
    var cx=src.width*(uvOffset.x+uvScale.x/2) + (state.compare?0:vx*state.strength*src.width*0.03);
    var cy=src.height*(uvOffset.y+uvScale.y/2) + (state.compare?0:vy*state.strength*src.height*0.03);
    cx=clamp(cx,cropW/2,src.width-cropW/2); cy=clamp(cy,cropH/2,src.height-cropH/2);
    ctx2d.fillStyle="#0a0f14"; ctx2d.fillRect(0,0,W,H);
    ctx2d.drawImage(src,cx-cropW/2,cy-cropH/2,cropW,cropH,0,0,W,H);
  }
}
/* Framing: the stage follows the photo's aspect ratio (capped at ~70dvh so
   controls stay reachable). Fill = canvas covers the whole stage, cover-
   cropping via uvScale/uvOffset like Facebook; Fit = whole photo contained,
   blurred backdrop only when the shapes differ. Immersive/fullscreen uses
   the full viewport the same way, so no giant blurred pillars in Fill. */
var uvScale={x:1,y:1}, uvOffset={x:0,y:0};
function fitCanvas(){
  if(!state.imageCanvas) return;
  var iw=state.imageCanvas.width, ih=state.imageCanvas.height, ia=iw/ih;
  var fs=immersive || document.fullscreenElement || document.webkitFullscreenElement;
  if(!fs){
    var boxW=stage.getBoundingClientRect().width || stage.clientWidth;
    if(boxW>0){
      var maxH=clamp(window.innerHeight*0.70,320,780);
      var minH=Math.min(state.frameMode==="fill"?200:180,maxH);
      var hgt=clamp(boxW/ia,minH,maxH);
      if(Math.abs(stage.clientHeight-hgt)>1) stage.style.height=Math.round(hgt)+"px";
    }
  }
  var box=stage.getBoundingClientRect();
  if(box.width<10||box.height<10) return;
  var cw,ch;
  if(state.frameMode==="fill"){
    cw=box.width; ch=box.height;
    var ca=cw/ch;
    if(ca>ia){ uvScale={x:1,y:ia/ca}; uvOffset={x:0,y:(1-ia/ca)/2}; }
    else{ uvScale={x:ca/ia,y:1}; uvOffset={x:(1-ca/ia)/2,y:0}; }
  }else{
    var scale=Math.min(box.width/iw,box.height/ih);
    cw=Math.max(50,Math.floor(iw*scale)); ch=Math.max(50,Math.floor(ih*scale));
    uvScale={x:1,y:1}; uvOffset={x:0,y:0};
  }
  var dpr=clamp(window.devicePixelRatio||1,1,2);
  var pw=Math.round(cw*dpr), ph=Math.round(ch*dpr);
  if(canvas.style.width!==Math.round(cw)+"px") canvas.style.width=Math.round(cw)+"px";
  if(canvas.style.height!==Math.round(ch)+"px") canvas.style.height=Math.round(ch)+"px";
  if(canvas.width!==pw||canvas.height!==ph){ canvas.width=pw; canvas.height=ph; }
  draw();
}
function setFrameMode(mode){
  state.frameMode=mode;
  stage.classList.toggle("fill",mode==="fill");
  $("fillBtn").setAttribute("aria-pressed",mode==="fill"?"true":"false");
  $("fitBtn").setAttribute("aria-pressed",mode==="fit"?"true":"false");
  fitCanvas();
}
var swayT0=performance.now();
function loop(now){
  requestAnimationFrame(loop);
  var tx=state.target.x, ty=state.target.y;
  if(state.sway && !state.recording && now-state.lastInteract>2600){
    var s=(now-swayT0)/1000;
    tx=Math.sin(s*0.55)*0.55; ty=Math.sin(s*0.38+1.2)*0.32;
  }
  if(state.recording && recordStart){
    var p=((now-recordStart)%4000)/4000, a=p*Math.PI*2;
    tx=Math.sin(a)*0.7; ty=Math.sin(a*2)*0.28;
    state.view.x=tx; state.view.y=ty;
  }else{
    state.view.x+=(tx-state.view.x)*0.085;
    state.view.y+=(ty-state.view.y)*0.085;
  }
  draw();
}

/* ================= interaction ================= */
function interacted(){ state.lastInteract=performance.now(); $("hint").classList.add("gone"); }
var dragging=false;
function pointerToTarget(e){
  var r=stage.getBoundingClientRect();
  state.target.x=clamp(((e.clientX-r.left)/r.width-0.5)*2,-1,1);
  state.target.y=clamp(((e.clientY-r.top)/r.height-0.5)*2,-1,1);
}
stage.addEventListener("pointerdown",function(e){
  if(e.target.closest("button")) return;
  dragging=true; stage.setPointerCapture(e.pointerId); pointerToTarget(e); interacted();
});
stage.addEventListener("pointermove",function(e){
  if(dragging || e.pointerType==="mouse"){ pointerToTarget(e); if(dragging) interacted(); }
});
["pointerup","pointercancel"].forEach(function(ev){
  stage.addEventListener(ev,function(){ dragging=false; });
});
canvas.addEventListener("keydown",function(e){
  var step=0.18, used=true;
  if(e.key==="ArrowLeft") state.target.x=clamp(state.target.x-step,-1,1);
  else if(e.key==="ArrowRight") state.target.x=clamp(state.target.x+step,-1,1);
  else if(e.key==="ArrowUp") state.target.y=clamp(state.target.y-step,-1,1);
  else if(e.key==="ArrowDown") state.target.y=clamp(state.target.y+step,-1,1);
  else used=false;
  if(used){ e.preventDefault(); interacted(); }
});
$("resetBtn").addEventListener("click",function(){
  state.target.x=0; state.target.y=0; tiltBase=null; interacted();
});
/* Fullscreen: iOS web views have no element requestFullscreen (video only),
   so on iPhone/iPad the expand button opens an in-app immersive view that
   fills the viewport. Elsewhere native fullscreen is tried first and any
   absence, throw, or rejection falls back to immersive — never a no-op. */
function isFsActive(){ return immersive || !!document.fullscreenElement || !!document.webkitFullscreenElement; }
function updateFsLabel(){
  var label=isFsActive() ? t("exitFullscreen") : t("fullscreen");
  var btn=$("fsBtn");
  btn.setAttribute("aria-label",label);
  btn.setAttribute("title",label);
  btn.setAttribute("aria-pressed",isFsActive()?"true":"false");
  $("fsLabel").textContent=label;
}
function enterImmersive(){
  if(immersive) return;
  immersive=true;
  savedScrollY=window.scrollY||window.pageYOffset||0;
  var ph=$("stagePlaceholder");
  ph.style.height=stage.offsetHeight+"px";
  ph.style.display="block";
  stage.classList.add("immersive");
  document.body.classList.add("immersive");
  stage.style.height="";
  updateFsLabel();
  requestAnimationFrame(fitCanvas);
  setTimeout(fitCanvas,80);
}
function exitImmersive(){
  if(!immersive) return;
  immersive=false;
  stage.classList.remove("immersive");
  document.body.classList.remove("immersive");
  $("stagePlaceholder").style.display="none";
  updateFsLabel();
  fitCanvas();
  window.scrollTo(0,savedScrollY);
  requestAnimationFrame(function(){ fitCanvas(); window.scrollTo(0,savedScrollY); });
}
function isIOSLike(){
  return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform==="MacIntel" && navigator.maxTouchPoints>1);
}
$("fsBtn").addEventListener("click",function(){
  if(immersive){ exitImmersive(); return; }
  if(document.fullscreenElement || document.webkitFullscreenElement){
    var p=document.exitFullscreen ? document.exitFullscreen()
      : (document.webkitExitFullscreen && document.webkitExitFullscreen());
    if(p && p.catch) p.catch(function(){});
    return;
  }
  if(isIOSLike()){ enterImmersive(); return; }
  var req=stage.requestFullscreen || stage.webkitRequestFullscreen;
  if(req && document.fullscreenEnabled!==false){
    try{
      var r=req.call(stage);
      if(r && r.catch) r.catch(function(){ enterImmersive(); });
    }catch(e){ enterImmersive(); }
  }else{
    enterImmersive();
  }
});
["fullscreenchange","webkitfullscreenchange"].forEach(function(ev){
  document.addEventListener(ev,function(){ updateFsLabel(); setTimeout(fitCanvas,60); });
});
document.addEventListener("fullscreenerror",function(){ if(!immersive) enterImmersive(); });
/* stage buttons must always receive their taps, never start a drag */
[$("fsBtn"),$("resetBtn")].forEach(function(btn){
  btn.addEventListener("pointerdown",function(e){ e.stopPropagation(); });
  btn.addEventListener("touchstart",function(e){ e.stopPropagation(); },{passive:true});
});
window.addEventListener("resize",fitCanvas);
window.addEventListener("orientationchange",function(){ setTimeout(fitCanvas,120); setTimeout(fitCanvas,450); });
if(window.ResizeObserver) new ResizeObserver(function(){ fitCanvas(); }).observe(stage);

/* tilt */
var tiltBase=null;
function onTilt(e){
  if(e.gamma==null||e.beta==null) return;
  if(!tiltBase) tiltBase={g:e.gamma,b:e.beta};
  state.target.x=clamp((e.gamma-tiltBase.g)/22,-1,1);
  state.target.y=clamp((e.beta-tiltBase.b)/22,-1,1);
  state.lastInteract=performance.now();
}
function setTilt(on){
  state.tilt=on; tiltBase=null;
  $("tiltBtn").setAttribute("aria-pressed",on?"true":"false");
  if(on) window.addEventListener("deviceorientation",onTilt);
  else window.removeEventListener("deviceorientation",onTilt);
}
$("tiltBtn").addEventListener("click",function(){
  if(state.tilt){ setTilt(false); setStatus("stTiltOff"); return; }
  if(typeof DeviceOrientationEvent==="undefined"){ setStatus("stTiltUnsupported",null,"err"); return; }
  if(typeof DeviceOrientationEvent.requestPermission==="function"){
    DeviceOrientationEvent.requestPermission().then(function(res){
      if(res==="granted"){ setTilt(true); setStatus("stTiltOn",null,"ok"); interacted(); }
      else setStatus("stTiltDenied",null,"err");
    }).catch(function(){ setStatus("stTiltDenied",null,"err"); });
  }else{
    setTilt(true); setStatus("stTiltOn",null,"ok"); interacted();
    setTimeout(function(){
      if(state.tilt && !tiltBase){ setTilt(false); setStatus("stTiltUnsupported",null,"err"); }
    },2500);
  }
});
/* ================= AI depth: worker first, direct fallback =================
   Dixon's iPhone (in-app web view) failed with a bare "worker error": a
   blob module worker importing Transformers.js from CDN can be blocked by
   host CSP (worker-src), iOS module-worker quirks, or multi-thread WASM
   needing SharedArrayBuffer/cross-origin isolation the iframe lacks.
   Chain: (1) worker with single-thread WASM forced; on any worker failure
   or long silence, (2) automatically retry on the main thread via dynamic
   import of the same CDN library, single-thread WASM, no proxy worker,
   smaller input (320px), progress stages, cancel until inference starts,
   timeouts, and a warning that inference may pause the view briefly.
   If both paths fail, the status card shows the actual error chain in a
   Details line and instant depth keeps working. The ~25 MB model + ORT
   WASM runtime cannot be inlined into this artifact, so if the host blocks
   the CDN itself there is no third path — the Details line will say so. */
var AI_LIB_URL="https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1";
var AI_MODEL="Xenova/depth-anything-small-hf";
var aiWorker=null, aiJob=0, aiTimer=null, aiBusy=false;
var aiMainLib=null, aiMainEstimator=null, aiErrors=[];
var WORKER_SRC = [
"import { pipeline, RawImage, env } from '"+AI_LIB_URL+"';",
"env.allowLocalModels = false;",
"try{ if(env.backends && env.backends.onnx && env.backends.onnx.wasm){",
"  env.backends.onnx.wasm.numThreads = 1;",
"  env.backends.onnx.wasm.proxy = false;",
"} }catch(e){}",
"var estimator = null;",
"self.onmessage = async function(e){",
"  var d = e.data;",
"  try{",
"    if(!estimator){",
"      self.postMessage({type:'status', stage:'loading'});",
"      estimator = await pipeline('depth-estimation', '"+AI_MODEL+"', {",
"        dtype: 'q8', device: 'wasm',",
"        progress_callback: function(p){",
"          if(p && p.status === 'progress' && typeof p.progress === 'number')",
"            self.postMessage({type:'progress', progress:p.progress, file:p.file||''});",
"        }",
"      });",
"    }",
"    self.postMessage({type:'status', stage:'running'});",
"    var img = new RawImage(new Uint8Array(d.data), d.width, d.height, 3);",
"    var out = await estimator(img);",
"    var depth = out.depth;",
"    var buf = depth.data.buffer.slice(depth.data.byteOffset, depth.data.byteOffset + depth.data.byteLength);",
"    self.postMessage({type:'done', data:buf, width:depth.width, height:depth.height}, [buf]);",
"  }catch(err){",
"    self.postMessage({type:'error', message:String((err && err.message) || err)});",
"  }",
"};"
].join("\n");

function aiSetBusy(busy){
  aiBusy=busy;
  $("aiBtn").disabled=busy;
  $("aiProgress").classList.toggle("on",busy);
  if(!busy){ $("aiBar").style.width="0%"; $("aiPct").textContent="0%"; $("aiCancel").disabled=false; }
}
function aiProgress(p){
  p=clamp(Math.round(p),0,100);
  $("aiBar").style.width=p+"%"; $("aiPct").textContent=p+"%";
}
function aiStop(terminate){
  if(aiTimer){ clearTimeout(aiTimer); aiTimer=null; }
  if(terminate && aiWorker){ try{ aiWorker.terminate(); }catch(e){} aiWorker=null; }
  aiSetBusy(false);
}
function aiDetail(){ return aiErrors.join("  ·  ").slice(0,320); }
function aiFailFinal(){
  aiStop(true);
  setStatus("stAIFailed",null,"err",aiDetail());
}
function aiApplyDepth(data,width,height,forImage){
  aiStop(false);
  if(forImage!==state.imageId){ setStatus("stAIStale",null,"err",aiDetail()); return; }
  var dc=makeCanvas(width,height), dctx=dc.getContext("2d");
  var id=dctx.createImageData(width,height);
  for(var i=0;i<width*height;i++){
    var v=data[i]; id.data[i*4]=v; id.data[i*4+1]=v; id.data[i*4+2]=v; id.data[i*4+3]=255;
  }
  dctx.putImageData(id,0,0);
  state.depthCanvas=smoothCanvas(dc);
  state.depthSource="ai";
  uploadTextures(); updateBadge();
  setStatus("stAIReady",null,"ok");
}
function aiMakeRGB(maxDim){
  var src=state.imageCanvas, scale=Math.min(1,maxDim/Math.max(src.width,src.height));
  var w=Math.max(2,Math.round(src.width*scale)), h=Math.max(2,Math.round(src.height*scale));
  var c=makeCanvas(w,h), ctx=c.getContext("2d",{willReadFrequently:true});
  ctx.drawImage(src,0,0,w,h);
  var px=ctx.getImageData(0,0,w,h).data;
  var rgb=new Uint8Array(w*h*3);
  for(var i=0;i<w*h;i++){ rgb[i*3]=px[i*4]; rgb[i*3+1]=px[i*4+1]; rgb[i*3+2]=px[i*4+2]; }
  return {rgb:rgb,width:w,height:h};
}
function startAI(){
  if(aiBusy || !state.imageCanvas) return;
  var job=++aiJob, forImage=state.imageId;
  aiErrors=[];
  aiSetBusy(true);
  setStatus("stAILoading");
  aiProgress(2);
  aiWorkerAttempt(job,forImage);
}
function aiWorkerAttempt(job,forImage){
  function fallback(reason){
    if(job!==aiJob) return;
    aiErrors.push("worker: "+reason);
    if(aiTimer){ clearTimeout(aiTimer); aiTimer=null; }
    if(aiWorker){ try{ aiWorker.terminate(); }catch(e){} aiWorker=null; }
    aiMainAttempt(job,forImage);
  }
  if(typeof Worker==="undefined"){ fallback("Web Worker unsupported"); return; }
  if(!aiWorker){
    try{
      aiWorker=new Worker(URL.createObjectURL(new Blob([WORKER_SRC],{type:"text/javascript"})),{type:"module"});
    }catch(e){
      fallback(String((e&&e.message)||e)); return;
    }
  }
  /* inactivity watchdog: progress/status messages reset it, so a slow
     download is fine but a silently blocked worker falls back instead
     of hanging (the SLS Camera lesson). */
  function armWatchdog(){
    if(aiTimer) clearTimeout(aiTimer);
    aiTimer=setTimeout(function(){ fallback("no response for 120s (blocked or hung)"); },120000);
  }
  armWatchdog();
  aiWorker.onmessage=function(e){
    if(job!==aiJob) return;
    armWatchdog();
    var m=e.data;
    if(m.type==="progress"){
      aiProgress(m.progress);
    }else if(m.type==="status"){
      if(m.stage==="running"){ $("aiBar").style.width="100%"; $("aiPct").textContent="…"; setStatus("stAIRunning"); }
      else setStatus("stAILoading");
    }else if(m.type==="done"){
      if(aiTimer){ clearTimeout(aiTimer); aiTimer=null; }
      aiApplyDepth(new Uint8Array(m.data),m.width,m.height,forImage);
    }else if(m.type==="error"){
      fallback(String(m.message||"error").slice(0,180));
    }
  };
  aiWorker.onerror=function(e){
    var msg=(e&&e.message)||"worker error";
    if(e&&e.filename) msg+=" ("+e.filename.split("/").pop()+":"+(e.lineno||"?")+")";
    fallback(String(msg).slice(0,180));
  };
  var input=aiMakeRGB(512);
  try{
    aiWorker.postMessage({data:input.rgb.buffer,width:input.width,height:input.height},[input.rgb.buffer]);
  }catch(e){
    fallback(String((e&&e.message)||e));
  }
}
function aiWithTimeout(promise,ms,label){
  return Promise.race([promise,new Promise(function(_,reject){
    setTimeout(function(){ reject(new Error(label+" timed out after "+Math.round(ms/1000)+"s")); },ms);
  })]);
}
async function aiMainAttempt(job,forImage){
  if(job!==aiJob) return;
  setStatus("stAIFallback",null,"",aiDetail());
  aiProgress(4);
  try{
    if(!aiMainLib){
      setStatus("stAILibLoading",null,"",aiDetail());
      aiMainLib=await aiWithTimeout(import(AI_LIB_URL),90000,"library download");
    }
    if(job!==aiJob) return; /* cancelled while loading */
    var tf=aiMainLib;
    try{
      tf.env.allowLocalModels=false;
      if(tf.env.backends && tf.env.backends.onnx && tf.env.backends.onnx.wasm){
        tf.env.backends.onnx.wasm.numThreads=1;
        tf.env.backends.onnx.wasm.proxy=false;
      }
    }catch(e){}
    if(!aiMainEstimator){
      setStatus("stAILoading",null,"",aiDetail());
      aiMainEstimator=await aiWithTimeout(
        tf.pipeline("depth-estimation",AI_MODEL,{
          dtype:"q8", device:"wasm",
          progress_callback:function(p){
            if(job===aiJob && p && p.status==="progress" && typeof p.progress==="number")
              aiProgress(p.progress);
          }
        }),300000,"model download");
    }
    if(job!==aiJob) return; /* cancelled before inference: honoured */
    if(forImage!==state.imageId){ aiStop(false); setStatus("stAIStale",null,"err",aiDetail()); return; }
    setStatus("stAIRunningMain",null,"",aiDetail());
    $("aiBar").style.width="100%"; $("aiPct").textContent="…";
    $("aiCancel").disabled=true; /* inference itself cannot be interrupted */
    var input=aiMakeRGB(320);
    var img=new tf.RawImage(input.rgb,input.width,input.height,3);
    var out=await aiWithTimeout(aiMainEstimator(img),240000,"inference");
    if(job!==aiJob) return;
    aiApplyDepth(out.depth.data,out.depth.width,out.depth.height,forImage);
  }catch(err){
    if(job!==aiJob) return;
    aiErrors.push("direct: "+String((err&&err.message)||err).slice(0,180));
    aiFailFinal();
  }
}
$("aiBtn").addEventListener("click",startAI);
$("aiCancel").addEventListener("click",function(){
  aiJob++; aiStop(true); setStatus("stAICancelled");
});

/* ================= export: snapshot + video ================= */
function shareOrDownload(blob, filename, okSharedKey, okSavedKey, cancelKey, failKey, params){
  var file=null;
  try{ file=new File([blob],filename,{type:blob.type}); }catch(e){}
  if(file && navigator.canShare && navigator.canShare({files:[file]}) && navigator.share){
    navigator.share({files:[file]}).then(function(){
      setStatus(okSharedKey,params,"ok");
    }).catch(function(err){
      if(err && err.name==="AbortError") setStatus(cancelKey,params);
      else downloadBlob(blob,filename,okSavedKey,failKey,params);
    });
  }else{
    downloadBlob(blob,filename,okSavedKey,failKey,params);
  }
}
function downloadBlob(blob,filename,okKey,failKey,params){
  try{
    var a=document.createElement("a");
    a.href=URL.createObjectURL(blob); a.download=filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ URL.revokeObjectURL(a.href); },4000);
    setStatus(okKey,params,"ok");
  }catch(e){ setStatus(failKey,{msg:String(e.message||e)},"err"); }
}
$("snapBtn").addEventListener("click",function(){
  draw();
  if(canvas.toBlob){
    canvas.toBlob(function(blob){
      if(!blob){ setStatus("stSnapFailed",{msg:"empty image"},"err"); return; }
      shareOrDownload(blob,"3d-photo.png","stSnapShared","stSnapSaved","stSnapCancelled","stSnapFailed",null);
    },"image/png");
  }else setStatus("stSnapFailed",{msg:"unsupported"},"err");
});

var recordStart=0;
function pickVideoMime(){
  if(typeof MediaRecorder==="undefined" || !canvas.captureStream) return null;
  var candidates=[
    ["video/mp4;codecs=avc1.42E01E,mp4a.40.2","MP4"],["video/mp4","MP4"],
    ["video/webm;codecs=vp9","WebM"],["video/webm","WebM"]
  ];
  for(var i=0;i<candidates.length;i++){
    if(MediaRecorder.isTypeSupported(candidates[i][0]))
      return {mime:candidates[i][0],label:candidates[i][1],ext:candidates[i][1].toLowerCase()};
  }
  return null;
}
$("videoBtn").addEventListener("click",function(){
  var pick=pickVideoMime();
  if(!pick){ setStatus("stVideoUnsupported",null,"err"); return; }
  if(state.recording) return;
  var stream;
  try{ stream=canvas.captureStream(30); }catch(e){
    setStatus("stVideoFailed",{msg:String(e.message||e)},"err"); return;
  }
  var rec;
  try{ rec=new MediaRecorder(stream,{mimeType:pick.mime,videoBitsPerSecond:8000000}); }
  catch(e){ setStatus("stVideoFailed",{msg:String(e.message||e)},"err"); return; }
  var chunks=[];
  rec.ondataavailable=function(e){ if(e.data && e.data.size) chunks.push(e.data); };
  rec.onstop=function(){
    state.recording=false; recordStart=0;
    $("videoBtn").disabled=false;
    var blob=new Blob(chunks,{type:pick.mime.split(";")[0]});
    if(!blob.size){ setStatus("stVideoFailed",{msg:"empty recording"},"err"); return; }
    shareOrDownload(blob,"3d-photo-sway."+pick.ext,"stVideoShared","stVideoSaved",
      "stVideoCancelled","stVideoFailed",{fmt:pick.label});
  };
  rec.onerror=function(e){
    state.recording=false; recordStart=0; $("videoBtn").disabled=false;
    setStatus("stVideoFailed",{msg:String((e.error&&e.error.message)||"recorder error")},"err");
  };
  state.recording=true; recordStart=performance.now();
  $("videoBtn").disabled=true;
  setStatus("stVideoRec",{fmt:pick.label});
  rec.start(200);
  setTimeout(function(){ if(rec.state!=="inactive") rec.stop(); },4050);
});

/* ================= controls wiring ================= */
function bindSlider(id,outId,apply){
  var el=$(id);
  el.addEventListener("input",function(){ $(outId).textContent=el.value; apply(+el.value); });
}
bindSlider("strength","strengthOut",function(v){ state.strength=v/100; });
bindSlider("focus","focusOut",function(v){ state.focus=v/100; });
bindSlider("margin","marginOut",function(v){ state.margin=v/100; });

function bindToggle(id,apply){
  var el=$(id);
  el.addEventListener("click",function(){
    var on=el.getAttribute("aria-pressed")!=="true";
    el.setAttribute("aria-pressed",on?"true":"false");
    apply(on);
  });
}
bindToggle("swayBtn",function(on){ state.sway=on; swayT0=performance.now(); });
bindToggle("invertBtn",function(on){ state.invert=on; });
bindToggle("depthBtn",function(on){ state.showDepth=on; });

var compareBtn=$("compareBtn");
function compareOn(e){ e.preventDefault(); state.compare=true; compareBtn.setAttribute("aria-pressed","true"); }
function compareOff(){ state.compare=false; compareBtn.setAttribute("aria-pressed","false"); }
compareBtn.addEventListener("pointerdown",compareOn);
["pointerup","pointerleave","pointercancel"].forEach(function(ev){ compareBtn.addEventListener(ev,compareOff); });
compareBtn.addEventListener("keydown",function(e){ if(e.key===" "||e.key==="Enter") compareOn(e); });
compareBtn.addEventListener("keyup",compareOff);

$("pickBtn").addEventListener("click",function(){ $("fileInput").click(); });
$("fileInput").addEventListener("change",function(e){
  handleFile(e.target.files && e.target.files[0]);
  e.target.value="";
});
$("demoBtn").addEventListener("click",loadDemo);
$("fillBtn").addEventListener("click",function(){ setFrameMode("fill"); });
$("fitBtn").addEventListener("click",function(){ setFrameMode("fit"); });
["dragenter","dragover"].forEach(function(ev){
  window.addEventListener(ev,function(e){ e.preventDefault(); stage.classList.add("dragging"); });
});
["dragleave","drop"].forEach(function(ev){
  window.addEventListener(ev,function(e){ e.preventDefault(); stage.classList.remove("dragging"); });
});
window.addEventListener("drop",function(e){
  var f=e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
  if(f) handleFile(f);
});

/* ================= language / font / help ================= */
function applyLang(){
  document.documentElement.lang = lang==="zh" ? "zh-Hant" : "en";
  $("langEn").setAttribute("aria-pressed",lang==="en"?"true":"false");
  $("langZh").setAttribute("aria-pressed",lang==="zh"?"true":"false");
  document.querySelectorAll("[data-i18n]").forEach(function(el){
    el.textContent=t(el.getAttribute("data-i18n"));
  });
  $("privacy").innerHTML=t("privacy");
  $("helpBody").innerHTML=t("helpBody");
  $("fontSeg").setAttribute("aria-label",t("fontSize"));
  $("frameSeg").setAttribute("aria-label",t("frameLabel"));
  updateFsLabel();
  canvas.setAttribute("aria-label", lang==="zh"
    ? "3D 相片。拖動、移動指標或用方向鍵改變視角。"
    : "3D photo. Drag, move the pointer, or use arrow keys to shift the view.");
  var fontLabels = lang==="zh" ? {s:"小",m:"中",l:"大"} : {s:"S",m:"M",l:"L"};
  document.querySelectorAll("#fontSeg button").forEach(function(b){
    b.textContent=fontLabels[b.getAttribute("data-font")];
  });
  updateBadge();
  if(lastStatus) setStatus(lastStatus.key,lastStatus.params,lastStatus.cls,lastStatus.detail);
  updateVideoFmt();
}
$("langEn").addEventListener("click",function(){ lang="en"; try{localStorage.setItem("dixonary-lang",lang);}catch(e){} applyLang(); });
$("langZh").addEventListener("click",function(){ lang="zh"; try{localStorage.setItem("dixonary-lang",lang);}catch(e){} applyLang(); });
function applyFontSize(){
  document.querySelectorAll("#fontSeg button").forEach(function(x){
    x.setAttribute("aria-pressed",x.getAttribute("data-font")===fontSize?"true":"false");
  });
  document.documentElement.style.fontSize={s:"15px",m:"17px",l:"19.5px"}[fontSize];
}
document.querySelectorAll("#fontSeg button").forEach(function(b){
  b.addEventListener("click",function(){
    fontSize=b.getAttribute("data-font");
    try{localStorage.setItem("dixonary-font-size",fontSize);}catch(e){}
    applyFontSize();
    setTimeout(fitCanvas,30);
  });
});
applyFontSize();
function updateVideoFmt(){
  var pick=pickVideoMime();
  $("videoFmt").textContent = pick ? "· "+pick.label : "";
}
$("helpBtn").addEventListener("click",function(){ $("helpModal").classList.add("on"); });
$("helpClose").addEventListener("click",function(){ $("helpModal").classList.remove("on"); });
$("helpModal").addEventListener("click",function(e){
  if(e.target===$("helpModal")) $("helpModal").classList.remove("on");
});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"){ if(immersive) exitImmersive(); $("helpModal").classList.remove("on"); }
});

/* ================= init ================= */
$("swayBtn").setAttribute("aria-pressed",state.sway?"true":"false");
var glOk=initGL();
loadDemo();
applyLang();
if(!glOk) setStatus("stNoGL",null,"err");
requestAnimationFrame(loop);

/* GitHub Pages PWA: register the service worker only where a manifest is
   present (the in-Muse version has none, so it stays inert there). */
if("serviceWorker" in navigator&&document.querySelector('link[rel="manifest"]')){
  navigator.serviceWorker.register("sw.js").catch(function(){});
}

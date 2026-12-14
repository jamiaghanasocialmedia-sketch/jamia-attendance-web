var e=96,t={dark:{line:`rgba(243,236,224,0.85)`,budget:`rgba(243,236,224,0.24)`,gpu:`rgba(231,204,158,0.62)`,warn:`#eaa96a`},light:{line:`rgba(31,27,22,0.8)`,budget:`rgba(31,27,22,0.22)`,gpu:`rgba(138,103,56,0.6)`,warn:`#a95f22`}},n=e=>String(Math.round(e*100)/100),r=e=>e>=1e6?`${(e/1e6).toFixed(e>=1e7?0:1)}M`:e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)}k`:String(Math.round(e)),i=class{el;style;spark;g;fields=new Map;last=new Map;frames=new Float32Array(e);gpu=new Float32Array(e).fill(-1);head=0;count=0;light=!1;sparkDpr=0;constructor(e,t={}){this.style=document.createElement(`style`),this.style.dataset.eclipse=`quality-hud`,this.style.textContent=`
.eq-hud{--eq-px:clamp(20px,2.6vw,40px);--eq-py:clamp(18px,2.3vw,34px);position:absolute;left:0;bottom:0;z-index:40;
padding:0 0 calc(var(--eq-py) + env(safe-area-inset-bottom,0px)) calc(var(--eq-px) + env(safe-area-inset-left,0px));
pointer-events:none;user-select:none;-webkit-user-select:none;
--eq-fg:rgba(243,236,224,.92);--eq-mute:rgba(243,236,224,.46);--eq-acc:#e7cc9e;--eq-warn:#eaa96a;--eq-bad:#ef8063;
--eq-bg:rgba(15,12,10,.58);--eq-line:rgba(243,226,194,.13);--eq-hi:rgba(255,255,255,.05);--eq-shadow:rgba(0,0,0,.6)}
.eq-hud[data-light]{--eq-fg:rgba(31,27,22,.9);--eq-mute:rgba(31,27,22,.5);--eq-acc:#8a6738;--eq-warn:#a95f22;--eq-bad:#b1442b;
--eq-bg:rgba(252,249,244,.64);--eq-line:rgba(31,27,22,.1);--eq-hi:rgba(255,255,255,.7);--eq-shadow:rgba(60,45,25,.28)}
.eq-panel{box-sizing:border-box;width:226px;padding:9px 12px 8px;border-radius:12px;
font:500 11px/1.5 ui-monospace,"SF Mono",SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace;
font-variant-numeric:tabular-nums;letter-spacing:.01em;color:var(--eq-fg);background:var(--eq-bg);
border:1px solid var(--eq-line);box-shadow:0 12px 32px -14px var(--eq-shadow),inset 0 1px 0 var(--eq-hi);
-webkit-backdrop-filter:blur(14px) saturate(1.25);backdrop-filter:blur(14px) saturate(1.25);contain:layout paint;
transition:color .45s ease,background-color .45s ease,border-color .45s ease,box-shadow .45s ease}
.eq-static .eq-panel{transition:none}
.eq-head{display:flex;align-items:baseline;gap:9px;margin:0 0 5px}
.eq-head b{font-weight:600}
.eq-fps b{font-size:16px;letter-spacing:-.01em;color:var(--eq-acc)}
.eq-ms b{font-size:12px}
.eq-head i{font-style:normal;font-size:9px;letter-spacing:.1em;text-transform:uppercase;color:var(--eq-mute);margin-left:3px}
.eq-ms.eq-warn b{color:var(--eq-warn)}
.eq-ms.eq-bad b{color:var(--eq-bad)}
.eq-spark{margin-left:auto;align-self:center;width:84px;height:22px;display:block}
.eq-grid{display:grid;grid-template-columns:auto 1fr auto 1fr;align-items:baseline;column-gap:7px;margin:0}
.eq-grid dt{font-size:9px;letter-spacing:.1em;text-transform:uppercase;color:var(--eq-mute);line-height:1.8}
.eq-grid dd{margin:0;white-space:nowrap;line-height:1.8}
.eq-grid dd.eq-dim{color:var(--eq-mute)}
.eq-foot{margin-top:5px;padding-top:5px;border-top:1px solid var(--eq-line);color:var(--eq-mute);font-size:10px;
white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media (max-width:640px){.eq-hud{bottom:auto;top:0;padding:calc(var(--eq-py) + env(safe-area-inset-top,0px) + 42px) 0 0 calc(var(--eq-px) + env(safe-area-inset-left,0px))}
.eq-panel{width:212px;padding:8px 10px 7px}}
@media (forced-colors:active){.eq-panel{background:Canvas;color:CanvasText;border-color:CanvasText}}
@media print{.eq-hud{display:none}}
`,document.head.appendChild(this.style);let n=document.createElement(`div`);n.className=t.still?`eq-hud eq-static`:`eq-hud`,n.setAttribute(`aria-hidden`,`true`),n.innerHTML=`<div class="eq-panel">
<div class="eq-head">
  <span class="eq-fps"><b data-k="fps">--</b><i>fps</i></span>
  <span class="eq-ms" data-k="msbox"><b data-k="ms">--</b><i>ms</i></span>
  <canvas class="eq-spark" width="84" height="22"></canvas>
</div>
<dl class="eq-grid">
  <dt>gpu</dt><dd data-k="gpu">–</dd><dt>cpu</dt><dd data-k="cpu">–</dd>
  <dt>work</dt><dd data-k="work">–</dd><dt>hz</dt><dd data-k="hz">–</dd>
  <dt>dpr</dt><dd data-k="dpr">–</dd><dt>bg</dt><dd data-k="bg">–</dd>
  <dt>tier</dt><dd data-k="tier">–</dd><dt>bloom</dt><dd data-k="bloom">–</dd>
  <dt>calls</dt><dd data-k="calls">–</dd><dt>tris</dt><dd data-k="tris">–</dd>
  <dt>tex</dt><dd data-k="tex">–</dd><dt>geo</dt><dd data-k="geo">–</dd>
  <dt>prog</dt><dd data-k="prog">–</dd><dt>heap</dt><dd data-k="heap">–</dd>
</dl>
<div class="eq-foot" data-k="foot">–</div>
</div>`,e.appendChild(n),this.el=n;for(let e of Array.from(n.querySelectorAll(`[data-k]`))){let t=e.dataset.k;t&&this.fields.set(t,e)}this.spark=n.querySelector(`canvas`),this.g=this.spark?.getContext(`2d`)??null}push(t,n){this.frames[this.head]=t,this.gpu[this.head]=n,this.head=(this.head+1)%e,this.count=Math.min(this.count+1,e)}setLight(e){e!==this.light&&(this.light=e,this.el.toggleAttribute(`data-light`,e))}center(){let e=this.el.firstElementChild;if(!e)return null;let t=e.getBoundingClientRect();return t.width>0?{x:t.left+t.width/2,y:t.top+t.height/2}:null}render(e){this.setLight(e.light),this.set(`fps`,e.fps>=0?String(Math.round(e.fps)):`--`),this.set(`ms`,e.frameMs>=0?e.frameMs.toFixed(1):`--`);let t=this.fields.get(`msbox`),i=`eq-ms`+(e.level===2?` eq-bad`:e.level===1?` eq-warn`:``);t&&t.className!==i&&(t.className=i),this.set(`gpu`,e.gpuMs>=0?`${e.gpuSource===`probe`?`~`:`≤`}${e.gpuMs.toFixed(1)} ms`:`n/a`);let a=this.fields.get(`gpu`),o=e.gpuSource===`timer`&&!e.gpuTrusted;a&&a.classList.contains(`eq-dim`)!==o&&a.classList.toggle(`eq-dim`,o),this.set(`work`,e.workMs>=0?`${e.workMs.toFixed(1)} ms`:`--`),this.set(`hz`,e.hz>0?String(Math.round(e.hz)):`--`),this.set(`cpu`,e.cpuMs>=0?`${e.cpuMs.toFixed(1)} ms`:`--`),this.set(`dpr`,`${n(e.dpr)}/${n(e.cap)}`),this.set(`bg`,e.bgScale.toFixed(2)),this.set(`tier`,e.tier),this.set(`bloom`,e.bloom?`on`:`off`),this.set(`calls`,String(e.calls)),this.set(`tris`,r(e.triangles)),this.set(`tex`,String(e.textures)),this.set(`geo`,String(e.geometries)),this.set(`prog`,String(e.programs)),this.set(`heap`,e.heapMB>=0?`${Math.round(e.heapMB)} MB`:`n/a`),this.set(`foot`,e.status?`${e.mode} · ${e.status}`:e.mode)}draw(n){let r=this.g,i=this.spark;if(!r||!i)return;let a=Math.min(3,Math.max(1,Math.round((window.devicePixelRatio||1)*4)/4));a!==this.sparkDpr&&(this.sparkDpr=a,i.width=Math.round(84*a),i.height=Math.round(22*a));let o=i.width,s=i.height,c=this.light?t.light:t.dark,l=a,u=e=>s-l-Math.min(Math.max(e,0),40)/40*(s-2*l),d=e=>e/95*(o-1)+.5;r.clearRect(0,0,o,s);let f=Math.round(u(n))+.5;r.lineWidth=a,r.strokeStyle=c.budget,r.setLineDash([2*a,2*a]),r.beginPath(),r.moveTo(0,f),r.lineTo(o,f),r.stroke(),r.setLineDash([]);let p=this.count;if(p<2)return;let m=e-p,h=t=>(this.head-p+t+e)%e;r.strokeStyle=c.gpu,r.lineWidth=a,r.beginPath();let g=!1;for(let e=0;e<p;e++){let t=this.gpu[h(e)],n=d(m+e);t>=0?(g?r.lineTo(n,u(t)):r.moveTo(n,u(t)),g=!0):g=!1}r.stroke(),r.strokeStyle=c.line,r.lineWidth=1.25*a,r.lineJoin=`round`,r.beginPath();for(let e=0;e<p;e++){let t=d(m+e),n=u(this.frames[h(e)]);e===0?r.moveTo(t,n):r.lineTo(t,n)}r.stroke(),r.fillStyle=c.warn;for(let e=0;e<p;e++){let t=this.frames[h(e)];t>18&&r.fillRect(d(m+e)-a,u(t)-a,2*a,2*a)}}dispose(){this.el.remove(),this.style.remove()}set(e,t){if(this.last.get(e)===t)return;this.last.set(e,t);let n=this.fields.get(e);n&&(n.textContent=t)}};export{i as StatsHud};
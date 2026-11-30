/* I-FUNC Canvas localisation and rendering optimisation V1.0
   Existing equations, numerical parameters, colours and animation timeline stay intact. */
(() => {
 'use strict';
 if (window.IFUNC_CANVAS) return;
 const terms = new Map();
 const rows = `PARENT FUNCTIONS|FUNGSI ASAS|基本函数
Constant Function|Fungsi Malar|常数函数
Linear Function|Fungsi Linear|一次函数
Absolute Value Function|Fungsi Nilai Mutlak|绝对值函数
Quadratic Function|Fungsi Kuadratik|二次函数
Cubic Function|Fungsi Kubik|三次函数
Square Root Function|Fungsi Punca Kuasa Dua|平方根函数
Cube Root Function|Fungsi Punca Kuasa Tiga|立方根函数
Exponential Function|Fungsi Eksponen|指数函数
Logarithmic Function|Fungsi Logaritma|对数函数
Reciprocal Function|Fungsi Salingan|倒数函数
Sine Function|Fungsi Sinus|正弦函数
Cosine Function|Fungsi Kosinus|余弦函数
Tangent Function|Fungsi Tangen|正切函数
Radical Function|Fungsi Radikal|根式函数
Natural Logarithm Function|Fungsi Logaritma Asli|自然对数函数
Constant|Malar|常数
Linear|Linear|一次
Quadratic|Kuadratik|二次
Cubic|Kubik|三次
Absolute Value|Nilai Mutlak|绝对值
absolute|nilai mutlak|绝对值
reciprocal|salingan|倒数
1. Functions, Relations, Domain and Range|1. Fungsi, Hubungan, Domain dan Julat|1. 函数、关系、定义域与值域
2. Vertical and Horizontal Line Tests|2. Ujian Garis Mencancang dan Mengufuk|2. 竖直线与水平线检验
3. Basic Graph Families|3. Jenis Graf Asas|3. 基本函数图像
4. Domain and Range Methods|4. Kaedah Menentukan Domain dan Julat|4. 定义域与值域求法
5. Inverse Functions|5. Fungsi Songsang|5. 反函数
6. Exponential and Logarithmic Functions|6. Fungsi Eksponen dan Logaritma|6. 指数与对数函数
Vertical Line Test|Ujian Garis Mencancang|竖直线检验
Horizontal Line Test|Ujian Garis Mengufuk|水平线检验
Domain X|Domain X|定义域 X
Codomain Y|Kodomain Y|陪域 Y
Onto: every target is used.|Surjektif: setiap unsur sasaran mempunyai praimaj.|满射：每个目标元素都有原像。
Function: each input has one output.|Fungsi: setiap input mempunyai satu output.|函数：每个输入恰有一个输出。
one vertical hit -> function|Satu persilangan mencancang → fungsi|竖直线仅交于一点 → 函数
horizontal hit once -> one-to-one|Satu persilangan mengufuk → satu dengan satu|水平线仅交于一点 → 一一函数
Algebraic proof|Bukti algebra|代数证明
Let f(a) = f(b)|Katakan f(a) = f(b)|设 f(a) = f(b)
For 7x + 9: 7a + 9 = 7b + 9|Bagi 7x + 9: 7a + 9 = 7b + 9|对于 7x + 9：7a + 9 = 7b + 9
Therefore a = b, so it is one-to-one.|Maka a = b, jadi fungsi ini satu dengan satu.|因此 a = b，故为一一函数。
For 3 - 4x²: a = +/- b|Bagi 3 - 4x²: a = ± b|对于 3 - 4x²：a = ± b
Two inputs can share one output.|Dua input boleh mempunyai output yang sama.|两个输入可以对应同一个输出。
one-to-one|satu dengan satu|一一函数
repeated y-value|nilai y berulang|重复的 y 值
PASS: inverse exists|LULUS: songsang wujud|通过：反函数存在
FAIL: two outputs|GAGAL: dua praimaj|未通过：两个原像
Horizontal line test: one hit means the function can be reversed safely.|Ujian garis mengufuk: paling banyak satu persilangan menunjukkan fungsi satu dengan satu.|水平线检验：至多一个交点，表示函数为一一函数。
constant: range {k}|malar: julat {k}|常数函数：值域 {k}
linear: D and R are all real|linear: D dan R ialah semua nombor nyata|一次函数：定义域和值域均为实数集
forbidden x-value|nilai x yang tidak dibenarkan|不可取的 x 值
denominator not 0|penyebut bukan 0|分母不为 0
domain: scan left to right|domain: imbas dari kiri ke kanan|定义域：从左向右观察
range: scan bottom to top|julat: imbas dari bawah ke atas|值域：从下向上观察
domain: x coverage|domain: liputan x|定义域：x 的取值范围
range: y coverage|julat: liputan y|值域：y 的取值范围
So f^-1(x) = (x - 3) / 5|Maka f^-1(x) = (x - 3) / 5|所以 f^-1(x) = (x - 3) / 5
reflection in y=x|pantulan pada y=x|关于 y=x 对称
asymptote y=0|asimptot y=0|渐近线 y=0
asymptote x=0|asimptot x=0|渐近线 x=0
inverse pair|pasangan fungsi songsang|互为反函数
Graph Adjuster · Trigonometric Functions|Pelaras Graf · Fungsi Trigonometri|图像调节器 · 三角函数
Change b — wave density changes|Ubah b — kepadatan gelombang berubah|改变 b — 波形疏密变化
Change c — horizontal shift|Ubah c — anjakan mengufuk|改变 c — 水平平移
Change d — vertical shift|Ubah d — anjakan mencancang|改变 d — 竖直平移
I-FUNC INTERACTIVE KIT — Understand graph changes in real time|I-FUNC INTERACTIVE KIT — Fahami perubahan graf secara langsung|I-FUNC INTERACTIVE KIT — 实时理解图像变化
y = tan x — original|y = tan x — asal|y = tan x — 原函数
y = sin x — original|y = sin x — asal|y = sin x — 原函数
y = cos x — original|y = cos x — asal|y = cos x — 原函数
No maximum or minimum point|Tiada titik maksimum atau minimum|没有最大值点或最小值点
Range: all real y · Domain: x ≠ π/2 + nπ|Julat: semua y nyata · Domain: x ≠ π/2 + nπ|值域：全体实数 · 定义域：x ≠ π/2 + nπ
Maximum and minimum points|Titik maksimum dan minimum|最大值点与最小值点
Range: [-1, 1] · Domain: all real x|Julat: [-1, 1] · Domain: semua x nyata|值域：[-1, 1] · 定义域：全体实数
a controls vertical stretch|a mengawal regangan mencancang|a 控制竖直伸缩
No amplitude — branches get steeper · Range: all real y|Tiada amplitud — cabang lebih curam · Julat: semua y nyata|无振幅 — 分支变陡 · 值域：全体实数
a controls amplitude|a mengawal amplitud|a 控制振幅
b controls frequency / period|b mengawal frekuensi / tempoh|b 控制频率 / 周期
c controls horizontal shift|c mengawal anjakan mengufuk|c 控制水平平移
Asymptotes move too — domain shifts|Asimptot turut beralih — domain berubah|渐近线也平移 — 定义域改变
Wave slides left and right along the x-axis|Gelombang beralih ke kiri dan kanan sepanjang paksi-x|波形沿 x 轴左右平移
d controls vertical shift|d mengawal anjakan mencancang|d 控制竖直平移
Range stays all real — midline moves|Julat kekal semua nombor nyata — garis tengah beralih|值域仍为全体实数 — 中线平移
Amplitude = ¦a¦|Amplitud = ¦a¦|振幅 = ¦a¦
Period = 2π/¦b¦|Tempoh = 2π/¦b¦|周期 = 2π/¦b¦
corner vs asymptote|bucu berbanding asimptot|尖点与渐近线
reflections of eˣ and ln x|pantulan eˣ dan ln x|eˣ 与 ln x 的对称图像
reflect, shift, stretch|pantulan, anjakan, regangan|反射、平移、伸缩
scan bottom to top|imbas dari bawah ke atas|从下向上观察
try sliders below|cuba peluncur di bawah|尝试下方滑块
growth vs restriction|pertumbuhan dan sekatan|增长与限制
amplitude and period|amplitud dan tempoh|振幅与周期
This is not an asymptote|Ini bukan asimptot|这不是渐近线
positive angle|sudut positif|正角
negative angle|sudut negatif|负角
anticlockwise is positive, clockwise is negative|lawan arah jam positif, ikut arah jam negatif|逆时针为正，顺时针为负
divide by cos² theta -> 1 + tan² theta = sec² theta|bahagi dengan cos² theta → 1 + tan² theta = sec² theta|除以 cos² theta → 1 + tan² theta = sec² theta
divide by sin² theta -> cot² theta + 1 = cosec² theta|bahagi dengan sin² theta → cot² theta + 1 = cosec² theta|除以 sin² theta → cot² theta + 1 = cosec² theta
— Transformed function|— Fungsi selepas penjelmaan|— 变换后的函数
— Parent function|— Fungsi asas|— 基本函数
- - - Grey: parent function|- - - Kelabu: fungsi asas|- - - 灰色：基本函数
↓ Save graph image|↓ Simpan imej graf|↓ 保存图像`;
 // ¦ marks literal mathematical vertical bars, not a field separator.
 for (const row of rows.split('\n')) {const a=row.split('|').map(v=>v.replaceAll('¦','|')); if(a.length===3)terms.set(a[0].toLowerCase(),a.slice(1));}
 const dynamic = [
  [/^period = (2π \/ .+)$/i,'Tempoh = $1','周期 = $1'],
  [/^Period = (.+) · one full cycle highlighted$/,'Tempoh = $1 · satu kitaran penuh diserlahkan','周期 = $1 · 高亮一个完整周期'],
  [/^Range: (\[.*\]) · Domain: all real x$/,'Julat: $1 · Domain: semua x nyata','值域：$1 · 定义域：全体实数'],
  [/^Wave height stretches · Range: (\[.*\])$/,'Ketinggian gelombang berubah · Julat: $1','波形高度伸缩 · 值域：$1'],
  [/^Midline moves to y = (.+)$/,'Garis tengah beralih ke y = $1','中线平移至 y = $1'],
  [/^(.+) transformed graph and parent function$/,'$1 — graf selepas penjelmaan dan fungsi asas','$1 — 变换图像与基本函数'],
  [/^(.+) parent function graph$/,'$1 — graf fungsi asas','$1 — 基本函数图像']
 ];
 const language=()=>window.IFUNC_I18N?.getLanguage?.()||'en';
 let cachedLang='', cache=new Map();
 function text(value){
  if(typeof value!=='string')return value;
  const lang=language(); if(lang!=='ms'&&lang!=='zh')return value==='FAIL: two outputs'?'FAIL: two preimages':value;
  if(cachedLang!==lang){cache.clear();cachedLang=lang;}
  if(cache.has(value))return cache.get(value);
  if(!/[A-Za-z]/.test(value)||/^[A-Za-z0-9]$/.test(value))return value;
  const idx=lang==='ms'?0:1;
  let result=terms.get(value.trim().toLowerCase())?.[idx];
  if(result===undefined)for(const [re,ms,zh] of dynamic){if(re.test(value)){result=value.replace(re,idx===0?ms:zh);if(value.endsWith(' graph')||value.endsWith(' function')){const m=value.match(re);if(m?.[1])result=result.replace(m[1],text(m[1]));}break;}}
  if(result===undefined)result=window.IFUNC_I18N?.t?.(value)||value;
  // Single letters, axes, equations and numbers are left unchanged unless an explicit entry matches.
  if(cache.size>=512)cache.clear();cache.set(value,result);return result;
 }
 const contexts=new WeakSet();
 function attach(ctx){
  if(!ctx||contexts.has(ctx))return ctx;
  contexts.add(ctx);
  const measure=ctx.measureText.bind(ctx);
  ctx.measureText=function(value){return measure(text(value));};
  for(const method of ['fillText','strokeText']){
   const original=ctx[method].bind(ctx);
   ctx[method]=function(value,x,y,maxWidth){
    const translated=text(value);
    if(translated!==value&&typeof translated==='string'){
     // Respect existing maxWidth; bound newly translated labels to the available canvas space.
     let available;
     const alignment=ctx.textAlign;
     if(alignment==='center')available=2*Math.min(x,ctx.canvas.width-x)-12;
     else if(alignment==='right'||alignment==='end')available=x-6;
     else available=ctx.canvas.width-x-6;
     if(ctx.canvas.id===''&&ctx.canvas.closest?.('.topic-card')&&alignment==='center')available=Math.min(available,ctx.canvas.width*.45);
     if(Number.isFinite(available)&&available>0&&measure(translated).width>available)maxWidth=maxWidth===undefined?available:Math.min(maxWidth,available);
    }
    return maxWidth===undefined?original(translated,x,y):original(translated,x,y,maxWidth);
   };
  }
  return ctx;
 }
 const miniTypes=new WeakMap(), aiGraphs=new WeakMap();
 function registerGraph(wrapper,redraw){if(wrapper&&typeof redraw==='function'){wrapper.dataset.ifuncGraph='1';aiGraphs.set(wrapper,redraw);}}
 function refreshGraph(target,source){
  if(!target||!source)return;
  const destImg=target.querySelector('img'),srcImg=source.querySelector('img');
  const destLink=target.querySelector('a[download]'),srcLink=source.querySelector('a[download]');
  if(destImg&&srcImg){destImg.src=srcImg.src;destImg.alt=srcImg.alt;}
  if(destLink&&srcLink){destLink.href=srcLink.href;destLink.textContent=srcLink.textContent;}
 }
 function redraw(){
  for(const wrapper of document.querySelectorAll('[data-ifunc-graph]')){const render=aiGraphs.get(wrapper);if(render)try{render(wrapper);}catch(e){console.warn('I-FUNC graph refresh:',e);}}
  if(typeof window.drawMini==='function')document.querySelectorAll('canvas').forEach(canvas=>{if(!miniTypes.has(canvas)||!canvas.getClientRects().length)return;window.drawMini(canvas,miniTypes.get(canvas));});
  const lab=document.querySelector('.desmos-lab-card');
  // Only refresh the native canvas when visible; do not reset the external Desmos calculator.
  if(lab?.querySelector('#desmosCanvas')?.getClientRects().length&&typeof window.drawDesmosAdjuster==='function')window.drawDesmosAdjuster(lab);
 }
 window.IFUNC_CANVAS={t:text,attach,registerGraph,refreshGraph};
 if(typeof window.resizeCanvas==='function'){
  const base=window.resizeCanvas;
  window.resizeCanvas=function(...args){const result=base.apply(this,args);attach(result.ctx);return result;};
  if(typeof window.drawMini==='function'){
   const baseMini=window.drawMini;
   window.drawMini=function(canvas,type){if(!canvas)return;miniTypes.set(canvas,type);const ctx=canvas.getContext('2d');if(ctx)ctx.clearRect(0,0,canvas.width,canvas.height);return baseMini.apply(this,arguments);};
  }
  // Translate before wrapping so line breaks are based on the translated wording.
  if(typeof window.wrapCenterText==='function'){
   const baseWrap=window.wrapCenterText;
   window.wrapCenterText=function(ctx,value,...args){return baseWrap.call(this,ctx,text(value),...args);};
  }
  // The original animation loop and frame counter stay unchanged. Avoid painting display:none panels.
  for(const [fn,id] of [['drawHero','heroCanvas'],['drawLesson','lessonCanvas']])if(typeof window[fn]==='function'){
   const original=window[fn];window[fn]=function(...args){const canvas=document.getElementById(id);if(canvas&&!canvas.getClientRects().length)return;return original.apply(this,args);};
  }
 }
 let raf=0;
 function schedule(){if(raf)return;raf=requestAnimationFrame(()=>{raf=0;redraw();});}
 document.addEventListener('ifunc-language-change',schedule);
 // Initial script runs after existing page scripts. Register and repaint already-created topic cards.
 if(typeof window.drawMini==='function')try{if(typeof chapters!=='undefined'&&typeof state!=='undefined'){const chapter=chapters[state.chapter];document.querySelectorAll('#topicGrid .topic-card canvas').forEach((canvas,i)=>{const topic=chapter?.topics?.[i];if(topic)miniTypes.set(canvas,topic.visual);});}}catch{}
 schedule();
})();

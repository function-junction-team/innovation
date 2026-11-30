/* I-FUNC Interactive User Manual v2.2 — independent from website/AI code. */
(() => {
  'use strict';
  const KEY = 'ifunc_guided_tour_v1';
  const $ = (s, root = document) => root.querySelector(s);
  const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
  const visible = el => !!el && el.isConnected && el.getClientRects().length > 0 && el.getBoundingClientRect().width > 0 && el.getBoundingClientRect().height > 0 && getComputedStyleFor(el).visibility !== 'hidden';
  const getComputedStyleFor = el => el.ownerDocument.defaultView.getComputedStyle(el);
  const sections = { home:'01 / HOME', ai:'02 / AI ASSISTANT', functions:'03 / FUNCTION GRAPH TYPES', lesson:'04 / LEARNING', graph:'05 / GRAPH ADJUSTER' };
  // Only real controls in the supplied index.html and ai-assistant.html are referenced.
  const steps = [
    ['home','#home h1','Welcome to I-FUNC!','Explore Matriculation mathematics with <strong>animated graphs</strong>, interactive lessons, quizzes and AI guidance.','f(x)'],
    ['home','[data-chapter="functions"]','Start with Function Graphs','Open <strong>Function Graph Types</strong> to discover different functions, their shapes, domains and ranges.','ƒ'],
    ['home','[data-chapter="desmos"]','Explore Graph Adjuster','Use <strong>Graph Adjuster</strong> to change function parameters and see how the graph responds. We will explore it in detail at the end.','↗'],
    ['home','#fj-settings-btn','Find Your Settings','The <strong>Settings</strong> button is here. Open it whenever you want to personalise your learning experience.','⚙'],
    ['home','#ifu-tour-replay','Need a Reminder?','Select <strong>User Manual</strong> whenever you want to revisit this guided tour.','?'],
    ['home','#aiLauncher','Meet Ms. Effie AI!','Select the <strong>AI assistant</strong> whenever you need help understanding a mathematical concept.','✦'],
    ['ai','iframe:.ai-header-text','Your AI Learning Companion','Ms. Effie AI provides <strong>explanations, hints and guidance</strong> to help you learn independently.','AI'],
    ['ai','iframe:#chatInput','Ask a Maths Question','<strong>Type your question</strong> here. For example, ask how to find the domain of a quadratic function.','?'],
    ['ai','iframe:#attachBtn','Snap, Upload & Learn','Select the <strong>attachment button</strong> to add a photo of a mathematical question or handwritten working.','＋'],
    ['ai','iframe:#sendBtn','Send Your Question','Select <strong>Send</strong> to receive guidance. You can also ask Ms. Effie AI to generate a graph or clarify an earlier explanation.','➜'],
    ['ai','iframe:#chatLog','Read and Explore','Answers appear here. Where available, use <strong>Read Aloud</strong> or save AI-generated graphs for revision. No question is sent during this tour.','✦', {fallback:'#ai-popup-header'}],
    ['ai','#ai-popup-close','Return to Learning','Select <strong>Close</strong> to leave the AI assistant and return to your learning activities.','×'],
    ['functions','#topicGrid .topic-card:first-child .topic-visual','Discover Function Types','Each card includes a <strong>graph preview</strong> to help you recognise a mathematical function by its shape.','ƒ'],
    ['functions','#topicGrid .topic-card:first-child button','Choose a Subtopic','Select <strong>Start Learning</strong> on any function card. The tour will open an example lesson next.','➜'],
    ['lesson','#slideText','Understand the Concept','Read the <strong>definition and explanation</strong> before exploring the graph.','≡'],
    ['lesson','#keyList li:first-child','Focus on Key Points','Use these <strong>key points</strong> to identify important properties, including domain, range and graph behaviour.','✦'],
    ['lesson','.visual-card','Visualise Mathematics','Observe the <strong>animated graph</strong> and connect the visual example to the notes.','↗',{graph:true}],
    ['lesson','#nextSlide','Learn at Your Own Pace','Select <strong>Next Page</strong> to continue through the lesson. On the final page, this button becomes <strong>Start Game</strong>.','➜'],
    ['lesson','#prevSlide','Review Earlier Pages','Use <strong>Previous Page</strong> to revisit earlier explanations. It is disabled on the first page.','←'],
    ['lesson','.progress-wrap','Track Your Progress','Check the <strong>page counter and progress bar</strong> to see how far you have progressed.','◔'],
    ['lesson','#nextSlide','Ready for a Challenge?','At the end of the lesson, choose <strong>Start Game</strong> to practise with an interactive maths quiz. The tour will not launch the game.','★',{last:true}],
    ['lesson','#closeLesson','Explore Another Function','Select <strong>All Subtopics</strong> to return to the function cards and choose another lesson.','▦'],
    ['functions','#jumpTop','Back to the Homepage','Select <strong>Return</strong> to go back to the homepage. The next part introduces Graph Adjuster.','⌂',{closeLesson:true}],
    ['graph','#desmosType','Choose a Function Graph','Choose a <strong>function type</strong> from the list. We will use a linear function as the example if no function has been selected.','ƒ'],
    ['graph','[data-param="a"]','You Are in Control!','<strong>Move the slider</strong> to change a parameter and explore its effect.<span class="ifu-tip"><strong>Quick Tip:</strong> Change one parameter at a time.</span>','±',{select:true,interactive:true}],
    ['graph','#desmosEquation','Read the Equation','The <strong>function equation</strong> updates as you adjust the parameters. Compare the equation with the graph.','y='],
    ['graph','.desmos-canvas-wrap','See the Difference!','Observe the graph in real time. Explore <strong>translations, reflections, stretches and compressions</strong> as appropriate for each function.','↗',{graph:true}],
    ['graph','#jumpTop','You’re Ready to Explore!','You have completed the tour! Select <strong>Done</strong> to continue exploring, or return to the homepage whenever you like.','✓']
  ].map(([section,selector,title,body,symbol,opts]) => ({section,selector,title,body,symbol,...opts}));
  let root,card,shades,ring,shield,arrow,replay,index=0,active=false,busy=false,epoch=0,raf=0,previousFocus=null,openedAI=false,lastSection=null,savedScrollBehavior='',lastGeometry='',lastFallback='';
  let direction=1;
  const aiPopup = () => $('#ai-popup-window');
  function markSeen(){try{localStorage.setItem(KEY,'1')}catch{}}
  function seen(){try{return localStorage.getItem(KEY)==='1'}catch{return false}}
  function box(el,r){Object.assign(el.style,{left:r.x+'px',top:r.y+'px',width:Math.max(0,r.w)+'px',height:Math.max(0,r.h)+'px'});}
  function setRect(r){const W=innerWidth,H=innerHeight; const a=clamp(r.x,0,W),b=clamp(r.y,0,H),c=clamp(r.x+r.w,0,W),d=clamp(r.y+r.h,0,H); box(shades[0],{x:0,y:0,w:W,h:b});box(shades[1],{x:0,y:b,w:a,h:d-b});box(shades[2],{x:c,y:b,w:W-c,h:d-b});box(shades[3],{x:0,y:d,w:W,h:H-d});box(ring,{x:a,y:b,w:c-a,h:d-b});box(shield,{x:a,y:b,w:c-a,h:d-b});ring.style.visibility='visible';}
  function dimAll(){box(shades[0],{x:0,y:0,w:innerWidth,h:innerHeight});for(let i=1;i<4;i++)box(shades[i],{x:0,y:0,w:0,h:0});ring.style.visibility='hidden';box(shield,{x:0,y:0,w:0,h:0});arrow.hidden=true;}
  function target(step){if(step.selector.startsWith('iframe:')){try{const f=$('#ai-popup-iframe'), d=f.contentDocument, t=d&&$(step.selector.slice(7),d);if(visible(f)&&visible(t))return {el:t,frame:f};}catch{}return null;} const el=$(step.selector);return visible(el)?{el}:null;}
  function rect(t){let r=t.el.getBoundingClientRect();let x=r.left,y=r.top,w=r.width,h=r.height;if(t.frame){const f=t.frame.getBoundingClientRect();x+=f.left+t.frame.clientLeft;y+=f.top+t.frame.clientTop; const x2=Math.min(x+w,f.right),y2=Math.min(y+h,f.bottom);x=Math.max(x,f.left);y=Math.max(y,f.top);w=x2-x;h=y2-y;} const p=5;return {x:x-p,y:y-p,w:w+2*p,h:h+2*p};}
  function closeAI(){if(visible(aiPopup()))$('#ai-popup-close')?.click();openedAI=false;}
  function home(){closeAI();if(!$('#subtopics')?.classList.contains('hidden'))$('#jumpTop')?.click();window.scrollTo({top:0,behavior:'instant'});}
  function openChapter(which){closeAI();const btn=$(`[data-chapter="${which}"]`);if(!btn?.classList.contains('active')||$('#subtopics')?.classList.contains('hidden'))btn?.click();}
  function selectExample(){const sel=$('#desmosType');if(sel&&!sel.value){sel.value='linear';sel.dispatchEvent(new Event('change',{bubbles:true}));}}
  async function prepare(step,token){ if(step.section==='home'){if(lastSection!=='home')home();}
    else if(step.section==='ai'){if(!visible(aiPopup())){$('#aiLauncher')?.click();openedAI=true;} aiPopup()?.classList.toggle('ifu-tour-compact',innerWidth<1000);}
    else if(step.section==='functions'){openChapter('functions');if(visible($('#lessonShell')))$('#closeLesson')?.click();}
    else if(step.section==='lesson'){openChapter('functions');if(!visible($('#lessonShell')))$('#topicGrid .topic-card:first-child button')?.click();try{if(typeof stopLessonSpeech==='function')stopLessonSpeech();}catch{} if(step.last){try{if(typeof state!=='undefined'&&state.topic&&typeof renderSlide==='function'){state.slide=state.topic.slides.length-1;renderSlide(false);}}catch{}}if(!step.last){try{if(typeof state!=='undefined'&&state.topic&&state.slide!==0){state.slide=0;renderSlide(false);}}catch{}}}
    else if(step.section==='graph'){openChapter('desmos');if(step.select||step.selector!=='#desmosType')selectExample();}
    if(step.section!=='ai')aiPopup()?.classList.remove('ifu-tour-compact');lastSection=step.section;
    for(let n=0;n<30&&active&&token===epoch&&!target(step);n++)await pause(100);
    if(!active||token!==epoch)return false;
    let t=target(step);if(!t&&step.fallback){const el=$(step.fallback);if(visible(el))t={el};}
    if(!t)return false;
    if(!t.frame&&!isFixed(t.el)){t.el.scrollIntoView({behavior:'instant',block:'center',inline:'nearest'});}
    await new Promise(requestAnimationFrame);return true;
  }
  function isFixed(el){for(let e=el;e;e=e.parentElement){if(getComputedStyleFor(e).position==='fixed')return true;}return false;}
  const clamp=(v,min,max)=>Math.max(min,Math.min(v,Math.max(min,max)));
  function updateText(){const s=steps[index];$('.ifu-eyebrow',root).textContent=sections[s.section];$('.ifu-count',root).textContent=`STEP ${String(index+1).padStart(2,'0')} / ${steps.length}`;$('.ifu-symbol',root).textContent=s.symbol;$('#ifu-tour-title',root).textContent=s.title;$('#ifu-tour-description',root).innerHTML=s.body;$('.ifu-progress i',root).style.width=`${(index+1)/steps.length*100}%`;$('.ifu-back',root).disabled=index===0;$('.ifu-next',root).textContent=index===steps.length-1?'Done ✓':'Next →';$('.ifu-next',root).title=index===steps.length-1?'Press Enter to finish':'Press Enter to continue';$('.ifu-body',root).scrollTop=0;}
  const cssNum = (name,fallback) => parseFloat(getComputedStyle(root).getPropertyValue(name))||fallback;
  function arrange(t,step,allowScroll=true){
    const W=innerWidth,H=innerHeight,m=cssNum('--ifu-margin',10),gap=cssNum('--ifu-gap',14);
    const idealW=Math.min(cssNum('--ifu-width',350),W-2*m), minW=Math.min(cssNum('--ifu-min-width',250),idealW);
    let r=rect(t);card.style.visibility='hidden';card.classList.remove('ifu-tight');
    const body=$('.ifu-body',root);
    function measure(width){card.style.width=Math.floor(width)+'px';card.style.maxHeight='none';const full=card.offsetHeight,line=parseFloat(getComputedStyle(body).lineHeight)||22;return {full,min:full-body.clientHeight+Math.min(body.scrollHeight,Math.ceil(line*2))+2};}
    function regions(){return [{side:'right',x:r.x+r.w+gap,y:m,w:W-m-r.x-r.w-gap,h:H-2*m},{side:'left',x:m,y:m,w:r.x-gap-m,h:H-2*m},{side:'bottom',x:m,y:r.y+r.h+gap,w:W-2*m,h:H-m-r.y-r.h-gap},{side:'top',x:m,y:m,w:W-2*m,h:r.y-gap-m}];}
    function choose(){if(r.x>=W||r.y>=H||r.x+r.w<=0||r.y+r.h<=0)return null;const list=regions().filter(a=>a.w>=minW&&a.h>0).map(a=>{const w=Math.min(idealW,a.w);return {...a,width:w,...measure(w)};}).filter(a=>a.h>=a.min);const full=list.filter(a=>a.h>=a.full);return (full.length?full:list).sort((a,b)=>(Math.min(b.h,b.full)/b.full*1000+b.width/idealW*100)-(Math.min(a.h,a.full)/a.full*1000+a.width/idealW*100))[0];}
    let a=choose();
    if(!a&&allowScroll&&!t.frame&&!isFixed(t.el)){
      for(const desired of [m+2,H-m-r.h-2]){window.scrollBy({top:r.y-desired,behavior:'instant'});r=rect(t);a=choose();if(a)break;}
    }
    if(!a){card.classList.add('ifu-tight');a=choose();}
    if(!a&&step.graph&&allowScroll&&!t.frame&&!isFixed(t.el)){
      // Preserve the original graph size. On a short viewport show a portion of
      // the graph, with the guide in separate screen space above or below it.
      const originalScroll=window.scrollY;
      for(const fraction of [.65,.5,.35]){
        for(const desired of [H*fraction-r.h,H*(1-fraction)]){
          window.scrollBy({top:r.y-desired,behavior:'instant'});r=rect(t);
          if(Math.min(H,r.y+r.h)-Math.max(0,r.y)<Math.min(100,H*.2))continue;
          a=choose();if(a)break;
        }
        if(a)break;
      }
      if(!a){window.scrollTo({top:originalScroll,behavior:'instant'});r=rect(t);}
    }
    if(!a)return false;
    card.style.width=Math.floor(a.width)+'px';card.style.maxHeight=Math.floor(a.h)+'px';
    const cw=card.offsetWidth,ch=card.offsetHeight;
    let x,y;if(a.side==='right'||a.side==='left'){x=a.side==='right'?a.x:a.x+a.w-cw;y=clamp(r.y+r.h/2-ch/2,m,H-m-ch);}else{x=clamp(r.x+r.w/2-cw/2,m,W-m-cw);y=a.side==='bottom'?a.y:a.y+a.h-ch;}
    if(x<0||y<0||x+cw>W+1||y+ch>H+1||(Math.min(x+cw,r.x+r.w)>Math.max(x,r.x)&&Math.min(y+ch,r.y+r.h)>Math.max(y,r.y)))return false;
    card.style.left=x+'px';card.style.top=y+'px';card.style.visibility='visible';setRect(r);shield.style.pointerEvents=step.interactive?'none':'auto';arrow.hidden=false;arrow.dataset.side=a.side;
    if(a.side==='right'||a.side==='left'){arrow.style.left=(a.side==='right'?x:x+cw)+'px';arrow.style.top=clamp(r.y+r.h/2,y+15,y+ch-15)+'px';}else{arrow.style.left=clamp(r.x+r.w/2,x+15,x+cw-15)+'px';arrow.style.top=(a.side==='bottom'?y:y+ch)+'px';}
    lastGeometry=[r.x,r.y,r.w,r.h,W,H].map(Math.round).join(',');return true;
  }
  function showUnavailable(step){dimAll();card.classList.remove('ifu-tight');card.style.width=Math.min(cssNum('--ifu-width',350),innerWidth-20)+'px';card.style.maxHeight=(innerHeight-20)+'px';card.style.left=Math.max(10,(innerWidth-card.offsetWidth)/2)+'px';card.style.top=Math.max(10,(innerHeight-card.offsetHeight)/2)+'px';card.style.visibility='visible'; if(lastFallback!==step.selector){$('#ifu-tour-description',root).insertAdjacentHTML('beforeend','<span class="ifu-tip">This control is not available in the current view. Continue with Next.</span>');lastFallback=step.selector;}}
  async function go(n){if(busy||!active)return;if(n<0){finish();return;}if(n>=steps.length){finish();return;}direction=n<index?-1:1;busy=true;const token=++epoch;index=n;lastGeometry='';lastFallback='';updateText();dimAll();card.style.visibility='hidden';try{const ready=await prepare(steps[index],token);if(!active||token!==epoch)return;const s=steps[index];let t=target(s);if(!t&&s.fallback&&visible($(s.fallback)))t={el:$(s.fallback)};if(!ready||!t){showUnavailable(s);}else if(!arrange(t,s)){busy=false;go(index+direction);return;}card.focus({preventScroll:true});}catch(e){console.warn('[I-FUNC User Manual]',e);if(active&&token===epoch)showUnavailable(steps[index]);}finally{if(token===epoch)busy=false;}}
  function tick(){if(!active)return; if(!busy){const s=steps[index];if(s.section==='ai'){
      aiPopup()?.classList.toggle('ifu-tour-compact',innerWidth<1000);
      // The chat iframe autofocuses its input after opening. The tour shields
      // chat controls, so return focus to the guide for keyboard navigation.
      if(document.activeElement===$('#ai-popup-iframe'))card.focus({preventScroll:true});
    }let t=target(s);if(!t&&s.fallback&&visible($(s.fallback)))t={el:$(s.fallback)};if(t){const r=rect(t),key=[r.x,r.y,r.w,r.h,innerWidth,innerHeight].map(Math.round).join(',');if(key!==lastGeometry){if(!arrange(t,s,false)){if(!arrange(t,s,true)){go(index+direction);return;}}else if(lastFallback){updateText();lastFallback='';arrange(t,s,false);}}}else if(!lastFallback)showUnavailable(s);}raf=requestAnimationFrame(tick);}
  function start(){if(active)return;active=true;busy=false;lastSection=null;previousFocus=document.activeElement;savedScrollBehavior=document.documentElement.style.scrollBehavior;document.documentElement.style.scrollBehavior='auto';document.body.classList.add('ifu-tour-active');root.hidden=false;go(0);raf=requestAnimationFrame(tick);}
  function finish(){if(!active)return;active=false;busy=false;++epoch;cancelAnimationFrame(raf);aiPopup()?.classList.remove('ifu-tour-compact');if(openedAI)closeAI();document.body.classList.remove('ifu-tour-active');document.documentElement.style.scrollBehavior=savedScrollBehavior;root.hidden=true;markSeen();if(previousFocus?.isConnected&&visible(previousFocus))previousFocus.focus({preventScroll:true});else replay?.focus({preventScroll:true});}
  function init(){if($('#ifu-tour')||!$('#home'))return;
    replay=document.createElement('button');replay.type='button';replay.id='ifu-tour-replay';replay.innerHTML='<span aria-hidden="true">ⓘ</span> User Manual';const brand=$('.brand-row');(brand||$('#home')).append(replay);replay.addEventListener('click',start);
    root=document.createElement('div');root.id='ifu-tour';root.hidden=true;root.innerHTML='<div class="ifu-shade"></div>'.repeat(4)+'<div class="ifu-ring"></div><div class="ifu-shield"></div><div class="ifu-arrow" hidden></div><section class="ifu-card" role="dialog" aria-labelledby="ifu-tour-title" aria-describedby="ifu-tour-description" tabindex="-1"><div class="ifu-head"><span class="ifu-symbol" aria-hidden="true">ƒ</span><div><div class="ifu-eyebrow"></div><div class="ifu-count"></div></div><button type="button" class="ifu-close" aria-label="Close tour">×</button></div><h2 id="ifu-tour-title"></h2><div class="ifu-body" id="ifu-tour-description"></div><div class="ifu-progress" aria-hidden="true"><i></i></div><div class="ifu-actions"><button type="button" class="ifu-back">← Back</button><button type="button" class="ifu-skip">Skip tour</button><button type="button" class="ifu-next" aria-keyshortcuts="Enter" title="Press Enter to continue">Next →</button></div></section>';
    document.body.append(root);card=$('.ifu-card',root);shades=[...root.querySelectorAll('.ifu-shade')];ring=$('.ifu-ring',root);shield=$('.ifu-shield',root);arrow=$('.ifu-arrow',root);
    $('.ifu-next',root).addEventListener('click',()=>go(index+1));$('.ifu-back',root).addEventListener('click',()=>go(index-1));$('.ifu-skip',root).addEventListener('click',finish);$('.ifu-close',root).addEventListener('click',finish);
    document.addEventListener('keydown',e=>{if(!active)return;
      if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
        // Keep native keyboard activation for explicitly focused navigation buttons.
        // Do not advance while a learner is typing or selecting a value.
        const focused=document.activeElement;
        if(focused?.closest('textarea,select,[contenteditable]:not([contenteditable="false"]),input:not([type="range"])'))return;
        if(!busy&&!e.repeat&&focused?.matches('.ifu-back,.ifu-skip,.ifu-close')&&card.contains(focused))return;
        e.preventDefault();e.stopImmediatePropagation();
        if(!busy&&!e.repeat)go(index+1);
        return;
      }
      if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();finish();return;}if(e.key==='Tab'){const focusable=[...card.querySelectorAll('button:not(:disabled)')];if(!card.contains(document.activeElement)||(!e.shiftKey&&document.activeElement===focusable.at(-1))||(e.shiftKey&&document.activeElement===focusable[0])){e.preventDefault();(e.shiftKey?focusable.at(-1):focusable[0]).focus();}}},true);
    window.IFuncManual={start,stop:finish};if(!seen())setTimeout(()=>{if(!active&&!document.body.classList.contains('content-open')&&!visible(aiPopup())&&!visible($('#fj-settings-panel')))start();},650);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

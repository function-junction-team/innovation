/* I-FUNC Analytics v1.4 — website language tracking; v11 event compatibility. */
(() => {
  'use strict';
  if (window.IFUNC_ANALYTICS) return;
  const endpoint = 'https://ifunc-analytics.fj-gemini-proxy.workers.dev/api/event';
  const valid = s => typeof s === 'string' && /^[a-zA-Z0-9_-]{1,100}$/.test(s);
  const types = new Set(['page_view','page_leave','game_start','game_complete','ai_open','ai_request','manual_open','language_change','graph_select','test']);
  const $ = id => document.getElementById(id);
  const uid = () => typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), x => x.toString(16).padStart(2,'0')).join('');
  let session = uid();
  let testing = false;
  try {
    const key = 'ifunc_analytics_session_v1';
    const old = sessionStorage.getItem(key);
    const mode = new URLSearchParams(location.search).get('analytics_test');
    // Mode is scoped to this browser tab and same-origin frames. A mode change rotates the session.
    const inherited = valid(old) && old.startsWith('test-');
    testing = mode === '1' ? true : mode === '0' ? false : inherited;
    if (valid(old) && inherited === testing) session = old;
    else session = (testing ? 'test-' : '') + uid();
    sessionStorage.setItem(key, session);
  } catch (_) { testing = new URLSearchParams(location.search).get('analytics_test') === '1'; if(testing)session='test-'+uid(); }
  // Read the actual website UI language, not the language of an AI answer.
  const normalizeLanguage = value => {
    if (typeof value !== 'string') return null;
    const code = value.trim().toLowerCase().split(/[-_]/)[0];
    return ['en','ms','zh'].includes(code) ? code : null;
  };
  const readLanguage = reader => { try { return normalizeLanguage(reader()); } catch (_) { return null; } };
  const lang = () => {
    // Embedded game and AI frames follow the same-origin parent Settings.
    const parentLang = readLanguage(() => window.parent !== window && window.parent.location.origin === location.origin
      ? window.parent.IFUNC_I18N?.getLanguage?.() : null);
    const localGame = readLanguage(() => window.IFUNC_GAME_I18N?.getLanguage?.());
    const localUI = readLanguage(() => window.IFUNC_I18N?.getLanguage?.());
    const stored = readLanguage(() => localStorage.getItem('ifunc_website_language'));
    const query = readLanguage(() => new URLSearchParams(location.search).get('lang'));
    const html = readLanguage(() => document.documentElement.lang);
    return parentLang || localGame || localUI || stored || query || html || 'en';
  };
  async function send(event, retry = true) {
    try {
      const res = await fetch(endpoint, {method:'POST', headers:{'Content-Type':'text/plain;charset=UTF-8'}, body:JSON.stringify(event), keepalive:true, credentials:'omit', cache:'no-store'});
      if (res.ok) { const result = await res.json(); return result.success === true; }
      if (retry && res.status >= 500) return send(event, false);
    } catch (_) { if (retry) return send(event, false); }
    return false;
  }
  function track(event_type, page, topic = null, duration_seconds = 0, language = lang(), eventId = null) {
    try {
      if (!types.has(event_type) || !valid(page) || (topic !== null && !valid(topic)) || !['en','ms','zh'].includes(language)) return Promise.resolve(false);
      const event = {id:eventId || 'v11-' + uid(), event_type, page, topic, language, duration_seconds:Math.min(86400,Math.max(0,Math.floor(Number(duration_seconds)||0))), session_id:session};
      return send(event);
    } catch (_) { return Promise.resolve(false); }
  }
  // V2.3: independent quiz events, using the same marked-test session as existing analytics.
  function quizStart(topic,total){
    if(!valid(topic)||total!==5)return null;
    const attempt='q23-'+uid();
    void send({event_type:'quiz_start',attempt_id:attempt,session_id:session,topic,language:lang(),total});
    return attempt;
  }
  function quizAnswer(attempt,topic,total,position,bank_no,correct){
    if(!valid(attempt)||!valid(topic)||!Number.isInteger(bank_no)||bank_no<1)return;
    void send({event_type:'quiz_answer',attempt_id:attempt,session_id:session,topic,language:lang(),total,position,bank_no,correct:!!correct});
  }
  function visitorDay(){
    // Browser ID is pseudonymous and separated from quiz/session records in the database.
    if(window.top!==window)return;
    try{
      const storageKey='ifunc_visitor_v23_'+(testing?'test':'normal');
      let visitor=localStorage.getItem(storageKey);
      if(!valid(visitor)){visitor='b23-'+uid();localStorage.setItem(storageKey,visitor);}
      void send({event_type:'visitor_day',visitor_id:visitor,session_id:session});
    }catch(_){/* No local storage: do not count this browser as a persistent visitor. */}
  }
  window.IFUNC_ANALYTICS = {track, version:'1.4', testing, getLanguage:lang,quizStart,quizAnswer};
  function appState() { try { return typeof state === 'object' ? state : null; } catch (_) { return null; } }
  function topicId(s) { const id = typeof s?.topic === 'string' ? s.topic : s?.topic?.id; return valid(id) ? id : null; }
  function visible(e) {
    if (!e) return false;
    for (let n=e;n && n.nodeType===1;n=n.parentElement) {
      if(n.hidden) return false;
      const css=getComputedStyle(n);
      if(css.display==='none'||css.visibility==='hidden') return false;
    }
    return true;
  }
  function watch(elements, callback, options={attributes:true,attributeFilter:['class','style','hidden']}) {
    const observer = new MutationObserver(callback);
    for (const e of elements) if (e) observer.observe(e, options);
    return observer;
  }
  // Exactly one view and at most one leave per visit. Retry IDs remain identical.
  function visit(page, topic=null) {
    const key='v11-'+uid(), language=lang();
    const v={page,topic,language,elapsed:0,since:null,closed:false,key};
    void track('page_view',page,topic,0,language,key+'-view');
    return v;
  }
  function pause(v) {
    if(!v||v.since===null)return;
    v.elapsed+=Math.max(0,performance.now()-v.since);v.since=null;
  }
  function resume(v) { if(v&&!v.closed&&v.since===null&&!document.hidden)v.since=performance.now(); }
  function close(v) {
    if(!v||v.closed)return;
    pause(v);v.closed=true;
    void track('page_leave',v.page,v.topic,v.elapsed/1000,v.language,v.key+'-leave');
  }
  function matches(v,route) {return !!v&&v.page===route[0]&&v.topic===route[1];}
  function main() {
    let base=null, manual=null, ai=null, settings=null;
    let previousLang=lang(), previousGraph=null, scheduled=false, suspended=false;
    function route() {
      const s=appState();
      if(document.body.classList.contains('game-playing'))return ['pixel_game',topicId(s)];
      if(s?.topic&&visible($('lessonShell')))return ['learning',topicId(s)];
      if($('subtopics')?.classList.contains('hidden')||!document.body.classList.contains('content-open'))return ['homepage',null];
      if(s?.chapter==='desmos')return ['graph_adjuster',null];
      return ['learning_topics',valid(s?.chapter)?s.chapter:null];
    }
    function sync() {
      scheduled=false;if(suspended)return;
      if(document.hidden){[base,manual,ai,settings].forEach(pause);return;}
      const tour=document.body.classList.contains('ifu-tour-active');
      const chat=visible($('ai-popup-window')) || (visible($('aiPanel'))&&$('aiPanel').classList.contains('open'));
      const config=$('fj-settings-panel')?.classList.contains('open')||false;
      if(tour&&!manual){manual=visit('user_manual');void track('manual_open','user_manual');}
      if(!tour&&manual){close(manual);manual=null;}
      // The guided tour opens controls and navigates programmatically. Do not count those as ordinary visits.
      if(!tour){
        if(chat&&!ai){ai=visit('ai_assistant');void track('ai_open','ai_assistant');}
        if(!chat&&ai){close(ai);ai=null;}
        if(config&&!settings)settings=visit('settings');
        if(!config&&settings){close(settings);settings=null;}
        const next=route();
        if(!matches(base,next)){
          close(base);base=visit(...next);previousGraph=null;
        }
        if(base.page==='graph_adjuster'){
          const value=$('desmosType')?.value||appState()?.desmosAdjuster?.type||null;
          if(valid(value)&&value!==previousGraph){void track('graph_select','graph_adjuster',value);previousGraph=value;}
          else if(!valid(value))previousGraph=null;
        }else previousGraph=null;
      }
      const focused=manual||settings||ai||base;
      for(const v of [base,manual,ai,settings])if(v!==focused)pause(v);
      resume(focused);
    }
    function schedule(){if(!scheduled){scheduled=true;queueMicrotask(sync);}}
    watch([document.body,$('subtopics'),$('lessonShell'),$('gamePanel'),$('ai-popup-window'),$('aiPanel'),$('fj-settings-panel')],schedule);
    watch([$('lessonTitle'),$('topicGrid')],schedule,{childList:true,subtree:true});
    document.addEventListener('change',schedule);
    // Capture clicks even when the AI launcher stops bubbling.
    document.addEventListener('click',schedule,true);
    document.addEventListener('ifunc-language-change',event=>{
      const next=normalizeLanguage(event.detail?.lang)||lang();if(next!==previousLang){previousLang=next;void track('language_change','settings',null,0,next);}schedule();
    });
    document.addEventListener('visibilitychange',sync);
    window.addEventListener('pagehide',()=>{
      suspended=true;[base,manual,ai,settings].forEach(close);base=manual=ai=settings=null;previousGraph=null;
    });
    window.addEventListener('pageshow',()=>{suspended=false;sync();});
    sync();
  }
  function game() {
    let previous=null,battle=false,quiz=null,standalone=null,suspended=false;
    function sync(){
      if(suspended)return;
      const s=appState(),mode=s?.mode;
      if(!mode)return;
      if(window.parent===window&&!standalone)standalone=visit('pixel_game',topicId(s));
      if(mode!==previous){
        if(previous==='quiz'){close(quiz);quiz=null;}
        if(mode==='guide')battle=false;
        if(mode==='playing'){battle=true;void track('game_start','pixel_game',topicId(s));}
        if(mode==='quiz')quiz=visit('quiz',topicId(s));
        if(mode==='win'&&battle){void track('game_complete','pixel_game',topicId(s));battle=false;}
        if(mode==='lose')battle=false;
        previous=mode;
      }
      // The parent tracks the embedded game visit; this frame tracks quiz visits separately.
      if(document.hidden){pause(quiz);pause(standalone);}else{resume(quiz);resume(standalone);}
    }
    watch(['guideModal','confirmModal','chestModal','quizModal','endModal'].map($),sync);
    document.addEventListener('visibilitychange',sync);
    window.addEventListener('pagehide',()=>{suspended=true;close(quiz);close(standalone);quiz=standalone=null;});
    window.addEventListener('pageshow',()=>{if(suspended){suspended=false;if(previous==='quiz')quiz=visit('quiz',topicId(appState()));}sync();});
    sync();
  }
  function init(){visitorDay();if(testing&&window.top===window){const mark=document.createElement('div');mark.textContent='ANALYTICS TEST MODE';mark.setAttribute('role','status');mark.style.cssText='position:fixed;bottom:8px;left:8px;z-index:2147483647;background:#78350f;color:white;font:600 11px/1.4 system-ui;padding:5px 8px;border-radius:5px;pointer-events:none';document.body.append(mark);}const file=location.pathname.split('/').pop();if(file==='game.html')game();else if(file!=='ai-assistant.html')main();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

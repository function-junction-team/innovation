/* I-FUNC Analytics v1.0 — independent, first-party event collection. */
(() => {
  'use strict';
  if (window.IFUNC_ANALYTICS) return;
  const endpoint = 'https://ifunc-analytics.fj-gemini-proxy.workers.dev/api/event';
  const valid = s => typeof s === 'string' && /^[a-zA-Z0-9_-]{1,100}$/.test(s);
  const types = new Set(['page_view','page_leave','game_start','game_complete','ai_open','ai_request','manual_open','language_change','test']);
  const $ = id => document.getElementById(id);
  const uid = () => typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), x => x.toString(16).padStart(2,'0')).join('');
  let session = uid();
  try {
    const key = 'ifunc_analytics_session_v1';
    const old = sessionStorage.getItem(key);
    if (valid(old)) session = old;
    else sessionStorage.setItem(key, session);
  } catch (_) {}
  const lang = () => {
    try {
      const v = window.IFUNC_I18N?.getLanguage() || localStorage.getItem('ifunc_website_language') || document.documentElement.lang;
      const l = String(v || 'en').toLowerCase().split(/[-_]/)[0];
      return ['en','ms','zh'].includes(l) ? l : 'en';
    } catch (_) { return 'en'; }
  };
  // Send only event metadata. Never inspect chat text, files, or images.
  async function send(event, retry = true) {
    try {
      const res = await fetch(endpoint, {method:'POST', headers:{'Content-Type':'text/plain;charset=UTF-8'}, body:JSON.stringify(event), keepalive:true, credentials:'omit', cache:'no-store'});
      if (res.ok) return true;
      if (retry && res.status >= 500) return send(event, false);
    } catch (_) { if (retry) return send(event, false); }
    return false;
  }
  function track(event_type, page, topic = null, duration_seconds = 0, language = lang()) {
    try {
      if (!types.has(event_type) || !valid(page) || (topic !== null && !valid(topic))) return Promise.resolve(false);
      const event = {id:uid(), event_type, page, topic, language, duration_seconds:Math.min(86400,Math.max(0,Math.floor(Number(duration_seconds)||0))), session_id:session};
      return send(event);
    } catch (_) { return Promise.resolve(false); }
  }
  window.IFUNC_ANALYTICS = {track};
  function appState() { try { return typeof state === 'object' ? state : null; } catch (_) { return null; } }
  function topicId(s) { const id = typeof s?.topic === 'string' ? s.topic : s?.topic?.id; return valid(id) ? id : null; }
  const visible = e => !!e && !e.hidden && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden';
  function watch(elements, callback, options={attributes:true,attributeFilter:['class','style','hidden']}) {
    const observer = new MutationObserver(callback);
    for (const e of elements) if (e) observer.observe(e, options);
    return observer;
  }
  function main() {
    let active = null, since = null, activeLang = lang(), previousLang = activeLang;
    let manual = false, ai = false, settings = false;
    let scheduled = false;
    function route() {
      const s = appState();
      if (document.body.classList.contains('game-playing')) return ['pixel_game', topicId(s)];
      if (s?.topic && visible($('lessonShell'))) return ['learning', topicId(s)];
      if ($('subtopics')?.classList.contains('hidden') || !document.body.classList.contains('content-open')) return ['homepage',null];
      if (s?.chapter === 'desmos') {
        const t = $('desmosType')?.value || s.desmosAdjuster?.type;
        return ['graph_adjuster',valid(t)?t:null];
      }
      return ['learning_topics', valid(s?.chapter)?s.chapter:null];
    }
    function flush() {
      if (!active || since === null) return;
      const seconds = Math.floor((performance.now()-since)/1000); since = null;
      if (seconds > 0) void track('page_leave',active[0],active[1],seconds,activeLang);
    }
    function resume() { if (active && since === null && !document.hidden && !manual && !ai && !settings) {since=performance.now();activeLang=lang();} }
    function sync() {
      scheduled=false;
      if (document.hidden) {flush();return;}
      const tour = document.body.classList.contains('ifu-tour-active');
      const chat = visible($('ai-popup-window')) || $('aiPanel')?.classList.contains('open') || false;
      const config = $('fj-settings-panel')?.classList.contains('open') || false;
      if (tour && !manual) {void track('page_view','user_manual');void track('manual_open','user_manual');}
      if (!tour && chat && !ai) {void track('page_view','ai_assistant');void track('ai_open','ai_assistant');}
      if (!tour && config && !settings) void track('page_view','settings');
      manual=tour;ai=chat;settings=config;
      if (manual || ai || settings) flush();
      if (manual) return; // Guided-tour automated navigation is not ordinary learning traffic.
      const next=route();
      if (!active || active[0]!==next[0] || active[1]!==next[1]) {
        flush(); active=next;void track('page_view',next[0],next[1]);
      }
      resume();
    }
    function schedule(){ if(!scheduled){scheduled=true;queueMicrotask(sync);} }
    watch([document.body,$('subtopics'),$('lessonShell'),$('gamePanel'),$('ai-popup-window'),$('aiPanel'),$('fj-settings-panel')],schedule);
    watch([$('lessonTitle'),$('topicGrid')],schedule,{childList:true,subtree:true});
    document.addEventListener('change',schedule);
    document.addEventListener('click',schedule);
    document.addEventListener('ifunc-language-change',()=>{
      const next=lang();
      if(next!==previousLang){flush();previousLang=next;void track('language_change','settings',null,0,next);resume();}
    });
    document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();else sync();});
    window.addEventListener('pagehide',flush);
    window.addEventListener('pageshow',sync);
    sync();
  }
  function game() {
    let previous=null, battle=false, quizStart=null, quizTopic=null, quizLang=lang();
    function closeQuiz(){if(quizStart===null)return;const d=Math.floor((performance.now()-quizStart)/1000);quizStart=null;if(d>0)void track('page_leave','quiz',quizTopic,d,quizLang);}
    function sync(){
      const s=appState(),mode=s?.mode;
      if(!mode||mode===previous)return;
      if(previous==='quiz')closeQuiz();
      if(mode==='guide')battle=false;
      if(mode==='playing'&&previous!=='playing'){battle=true;void track('game_start','pixel_game',topicId(s));}
      if(mode==='quiz'){quizTopic=topicId(s);quizLang=lang();void track('page_view','quiz',quizTopic);if(!document.hidden)quizStart=performance.now();}
      if(mode==='win'&&battle){void track('game_complete','pixel_game',topicId(s));battle=false;}
      if(mode==='lose')battle=false;
      previous=mode;
    }
    watch(['guideModal','confirmModal','chestModal','quizModal','endModal'].map($),sync);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)closeQuiz();else if(previous==='quiz'&&quizStart===null){quizStart=performance.now();quizLang=lang();}});
    window.addEventListener('pagehide',closeQuiz);
    window.addEventListener('pageshow',()=>{if(previous==='quiz'&&!document.hidden&&quizStart===null){quizStart=performance.now();quizLang=lang();}});
    sync();
  }
  function init(){
    const file=location.pathname.split('/').pop();
    if(file==='game.html')game();
    else if(file!=='ai-assistant.html')main();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

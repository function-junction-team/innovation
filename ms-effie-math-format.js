/* Ms. Effie — mathematical typesetting v1.0. Existing renderer remains the fallback. */
(function (global) {
  'use strict';
  const pattern = () => /\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]|\$\$([\s\S]*?)\$\$/g;
  function ready() { return typeof global.katex?.renderToString === 'function'; }
  function format(text, originalRenderer) {
    text = String(text);
    if (!ready()) return originalRenderer(text);
    let prefix = 'EFFIEMATHPLACEHOLDER';
    while (text.includes(prefix)) prefix += 'X';
    const slots = [];
    const masked = text.replace(pattern(), (whole, inline, block, dollars) => {
      const tex = (inline ?? block ?? dollars).trim();
      if (!tex || tex.length > 2000 || slots.length >= 60) return whole;
      const display = inline === undefined;
      let html;
      try {
        html = global.katex.renderToString(tex, {
          displayMode: display, throwOnError: true, trust: false,
          maxExpand: 100, maxSize: 12, strict: 'error', output: 'htmlAndMathml'
        });
        html = `<span class="effie-math-${display ? 'block' : 'inline'}">${html}</span>`;
      } catch (_) {
        // Legacy renderer escapes the input; preserve a readable fallback.
        html = originalRenderer(whole);
      }
      const key = prefix + slots.length + 'END';
      slots.push(html);
      return key;
    });
    return originalRenderer(masked).replace(new RegExp(prefix + '(\\d+)END', 'g'), (key, n) => slots[Number(n)] ?? key);
  }
  global.EffieMath = Object.freeze({ready, format});
})(globalThis);

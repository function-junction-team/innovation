/* Ms. Effie AI — streaming response reader v1.0
 * Protocol: application/x-ndjson, delta/text + done, or error.
 * Existing Gemini-compatible JSON responses remain supported.
 */
(function (global) {
  'use strict';
  const LIMIT = 100000;

  // Hide complete and unfinished internal commands in the live preview.
  // The unmodified reply is returned for the existing final renderer.
  function previewText(text) {
    let visible = text
      .replace(/\[\[GRAPH:[^\]\r\n]*\]\]/gi, '')
      .replace(/\[\[\/?(?:OK|WRONG|HINT)\]\]/gi, '')
      .replace(/\[\[[^\]\r\n]*\]?$/g, '')
      .replace(/\[$/, '')
      .replace(/\*\*/g, '');
    return visible.trim();
  }

  global.readEffieResponse = async function (response, bubble, scrollBottom) {
    const type = response.headers.get('content-type') || '';
    if (!response.ok || !/\bapplication\/(?:x-ndjson|ndjson)\b/i.test(type)) {
      return response.json();
    }
    if (!response.body) throw new Error('Streaming response has no body.');

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '', reply = '', done = false, ended = false;
    const previousWhiteSpace = bubble ? bubble.style.whiteSpace : '';
    const previousOpacity = bubble ? bubble.style.opacity : '';

    function consume(line) {
      if (!line.trim()) return;
      if (done) throw new Error('Unexpected data after completion.');
      const event = JSON.parse(line);
      if (event.type === 'error') throw new Error('AI stream interrupted.');
      if (event.type === 'done') { done = true; return; }
      if (event.type !== 'delta' || typeof event.text !== 'string') {
        throw new Error('Invalid streaming response.');
      }
      reply += event.text;
      if (reply.length > LIMIT) throw new Error('Streaming answer exceeds limit.');
      if (bubble) {
        const visible = previewText(reply);
        bubble.style.whiteSpace = 'pre-wrap';
        bubble.style.opacity = '1';
        // Use textContent, never execute provider-supplied HTML.
        bubble.textContent = visible ? visible + ' ▍' : 'Ms. Effie is thinking…';
        if (typeof scrollBottom === 'function') scrollBottom();
      }
    }

    try {
      while (!done) {
        const chunk = await reader.read();
        if (chunk.done) { ended = true; break; }
        buffer += decoder.decode(chunk.value, { stream: true });
        let newline;
        while ((newline = buffer.indexOf('\n')) !== -1) {
          const line = buffer.slice(0, newline);
          buffer = buffer.slice(newline + 1);
          consume(line);
        }
        if (buffer.length > LIMIT * 2) throw new Error('Streaming event exceeds limit.');
      }
      if (ended) {
        buffer += decoder.decode();
        if (buffer.trim()) consume(buffer);
      }
      if (!done || !reply.trim()) throw new Error('AI response did not complete.');
      // Preserve the existing final formatting, graph generation, TTS and memory.
      return { candidates: [{ content: { role: 'model', parts: [{ text: reply }] }, finishReason: 'STOP' }] };
    } finally {
      if (!ended) { try { await reader.cancel(); } catch (_) {} }
      reader.releaseLock();
      if (bubble) {
        bubble.style.whiteSpace = previousWhiteSpace;
        bubble.style.opacity = previousOpacity;
      }
    }
  };
})(globalThis);

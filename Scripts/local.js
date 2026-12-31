// The local model (Ollama). Nothing leaves this computer. Models fill in forms and word answers; code does every sum.
const HOST = "http://127.0.0.1:11434", MODEL = "qwen3.5:4b";
const body = (model, messages, x = {}) => JSON.stringify({ model, messages, think: false, stream: false, ...x, options: { temperature: 0, num_ctx: 8192, num_predict: 900 } });
async function json(system, text, schema, model = MODEL) {
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 90e3);
  try { const r = await fetch(HOST + "/api/chat", { method: "POST", signal: stop.signal, body: body(model, [{ role: "system", content: system }, { role: "user", content: text }], { format: schema }) }); if (!r.ok) throw Error("Ollama answered " + r.status); return JSON.parse((await r.json()).message.content); } finally { clearTimeout(t); }
}
// Numbers a model returns must be in what the person typed.
const said = (v, text) => (text.replace(/(\d+)\s*[- ]\s*(\d+)\/(\d+)/g, (m, a, b, c) => m + " " + (+a + b / c)).replace(/(^|[^\d/])(\d+)\/(\d+)/g, (m, p, a, b) => m + " " + a / b).match(/\d*\.?\d+/g) ?? []).some(x => Math.abs(x - v) < 0.011);
return { HOST, MODEL, body, json, said };

// Voice module: listens to one line, shows the words live, and stops by itself after a pause.
// It uses the browser's own speech service, so it needs Chrome or Edge, a microphone and internet.
const PAUSE = 1800, LONGEST = 30000, FIRST_WORD = 8000;
const PROBLEMS = {
  "not-allowed": "The microphone is blocked. Allow it in your browser, or type instead.",
  "service-not-allowed": "This browser blocks speech. Try Chrome or Edge, or type instead.",
  "audio-capture": "I can't find a microphone. Check it's connected, or type instead.",
  network: "The speech service needs internet. Reconnect, or type instead.",
  "no-speech": "I didn't hear anything. Try again a little closer to the microphone."
};
const engine = () => window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = () => Boolean(engine());

export function listen({onWords, onDone, onProblem, lang = "en-SG"}) {
  const Rec = engine();
  if (!Rec) { onProblem("This browser can't listen. Try Chrome or Edge, or type instead."); return {finish() {}, cancel() {}}; }
  const rec = new Rec();
  let words = "", quiet, over = false;
  const end = result => {
    if (over) return;
    over = true; clearTimeout(quiet); clearTimeout(limit);
    try { rec.stop(); } catch { /* already stopped */ }
    result();
  };
  const finish = () => end(() => words ? onDone(words) : onProblem(PROBLEMS["no-speech"]));
  const wait = ms => { clearTimeout(quiet); quiet = setTimeout(finish, ms); };
  const limit = setTimeout(finish, LONGEST);
  Object.assign(rec, {lang, continuous: true, interimResults: true});
  rec.onresult = e => {
    if (over) return;
    words = [...e.results].map(r => r[0].transcript.trim()).join(" ").trim();
    onWords(words); wait(PAUSE);
  };
  rec.onerror = e => { if (e.error !== "aborted") end(() => words && e.error === "no-speech" ? onDone(words) : onProblem(PROBLEMS[e.error] || "I couldn't hear that. Try again, or type instead.")); };
  rec.onend = finish;
  try { rec.start(); wait(FIRST_WORD); } catch { end(() => onProblem("The microphone is busy. Try again in a moment.")); }
  return {finish, cancel: () => end(() => {})};
}

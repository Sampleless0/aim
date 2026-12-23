// The privacy moment: your words fill the screen, get blacked out, and only one choice is left.
const CSS = `
#hush{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0;padding:clamp(18px,3.4vw,54px);background:#0b2f2b;color:#fff;--loud:"Cooper Black","Rockwell Extra Bold","Arial Black",serif;font:20px/1.4 "Franklin Gothic Book",Arial,sans-serif}
#hush[open]{display:flex;flex-direction:column;justify-content:space-between;gap:20px}#hush p{margin:0;font-size:22px;min-height:1.4em}
#hush .big{flex:1;display:flex;align-items:center;overflow:hidden;font:400 clamp(38px,7.6vw,122px)/1.06 var(--loud);letter-spacing:-.012em;overflow-wrap:anywhere}#hush .big.long{font-size:clamp(30px,5.2vw,82px)}#hush .big.faint{color:#7fb3aa}
#hush .big span span{background:linear-gradient(#000,#000) no-repeat 0 50%/0 100%;transition:background-size .22s linear,color 0s .2s;transition-delay:calc(var(--i)*75ms),calc(var(--i)*75ms + 200ms)}#hush .gone span span{background-size:100% 100%;color:#000}
#hush .big.left{color:#ffc928}#hush .opts{display:flex;flex-wrap:wrap;gap:12px 26px;align-items:center;min-height:62px}
#hush button{text-decoration:none;font:400 22px/1 var(--loud);min-height:54px;padding:15px 24px;border:0;border-radius:0;background:#ff9fba;color:#0b2f2b;cursor:pointer}#hush button:hover{background:#fff}#hush button.quietly{background:none;color:#fff;text-decoration:underline;text-underline-offset:6px;padding:8px 0;font:600 19px "Franklin Gothic Medium",Arial,sans-serif}#hush :focus-visible{outline:3px solid #fff;outline-offset:4px}
@media(prefers-reduced-motion:reduce){#hush .big span span{transition:none}}`;

export function openEar(doc) {
  doc.getElementById("hush")?.remove();
  const el = (t, c, x) => { const n = doc.createElement(t); if (c) n.className = c; if (x !== undefined) n.textContent = x; return n; };
  const box = el("dialog"), style = el("style", "", CSS), hint = el("p"), big = el("div", "big faint"), opts = el("div", "opts");
  box.id = "hush"; box.setAttribute("aria-label", "Private message"); hint.setAttribute("role", "status");
  box.append(style, hint, big, opts); doc.body.append(box); box.showModal();
  const buttons = list => { opts.replaceChildren(...list.map(([text, fn, quietly]) => { const b = el("button", quietly ? "quietly" : "", text); b.type = "button"; b.onclick = fn; return b; })); opts.firstChild?.focus(); };
  const close = () => { box.close(); box.remove(); };
  const ear = {close, buttons, onCancel(fn) { box.addEventListener("cancel", e => { e.preventDefault(); fn(); }); },
    listening(example) { hint.textContent = "Listening. I'll stop when you pause."; big.textContent = example; },
    words(text) {
      big.className = "big" + (text.length > 60 ? " long" : "");
      const line = el("span"); text.split(/\s+/).forEach((w, i) => { const s = el("span", "", w); s.style.setProperty("--i", i); line.append(s, " "); });
      big.replaceChildren(line);
    },
    // Resolves once the last word is covered, then the words are removed from the page itself.
    async black() {
      hint.textContent = "Read once. Now it's gone.";
      const n = big.querySelectorAll("span span").length;
      await new Promise(r => setTimeout(r, 500)); big.classList.add("gone");
      await new Promise(r => setTimeout(r, Math.min(n, 60) * 75 + 900)); big.replaceChildren();
    },
    left(text, caption) { hint.textContent = caption; big.className = "big left" + (text.length > 60 ? " long" : ""); big.textContent = text; }
  };
  return ear;
}

// The plan in four languages. It is built from fixed sentences, so nothing private can slip in through translation.
// The Chinese, Malay and Tamil lines were drafted by AI and still need checking by fluent speakers.
const parts = t => { const [h, m] = t.split(":").map(Number); return {h, n: (h % 12 || 12) + (m ? "." + String(m).padStart(2, "0") : ""), z: (h % 12 || 12) + "点" + (m === 30 ? "半" : m ? m + "分" : "")}; };
const pick = (h, night, late, dawn, noon) => h === 0 ? late : h === 12 ? noon : h < 6 ? dawn : h < 12 ? null : night;
const when = {
  en: t => { const {h, n} = parts(t); return h === 0 && n === "12" ? "midnight" : h === 12 && n === "12" ? "noon" : n + (h < 12 ? "am" : "pm"); },
  zh: t => { const {h, z} = parts(t); return (pick(h, "晚上", "午夜", "凌晨", "中午") ?? "早上") + z; },
  ms: t => { const {h, n} = parts(t); return `${n} ${pick(h, "malam", "tengah malam", "pagi", "tengah hari") ?? "pagi"}`; },
  ta: t => { const {h, n} = parts(t); return `${pick(h, "இரவு", "நள்ளிரவு", "அதிகாலை", "மதியம்") ?? "காலை"} ${n} மணி`; }
};
const TEXT = {
  en: {name: "English", title: "Our block's plan", loud: t => `The loud part ends by ${t}. Guests can stay.`, karaoke: t => t ? `No karaoke after ${t}.` : "No karaoke, please.", morning: t => `Keep the morning quiet until ${t}.`, corridor: () => "Keep the corridor clear."},
  zh: {name: "中文", title: "我们这座楼的约定", loud: t => `热闹的活动请在${t}前结束。客人可以留下。`, karaoke: t => t ? `${t}后请不要唱卡拉OK。` : "请不要唱卡拉OK。", morning: t => `${t}前请保持安静。`, corridor: () => "请保持走廊畅通。"},
  ms: {name: "Bahasa Melayu", title: "Persetujuan blok kita", loud: t => `Bahagian yang bising tamat sebelum ${t}. Tetamu boleh terus berada di rumah.`, karaoke: t => t ? `Tiada karaoke selepas ${t}.` : "Tolong jangan berkaraoke.", morning: t => `Sila senyap sehingga ${t}.`, corridor: () => "Pastikan koridor tidak terhalang."},
  ta: {name: "தமிழ்", title: "நமது பிளாக்கின் திட்டம்", loud: t => `சத்தமான கொண்டாட்டத்தை ${t}க்குள் முடிக்கவும். விருந்தினர்கள் தொடர்ந்து இருக்கலாம்.`, karaoke: t => t ? `${t}க்குப் பிறகு கரோக்கே வேண்டாம்.` : "கரோக்கே வேண்டாம்.", morning: t => `${t} வரை அமைதியாக இருக்கவும்.`, corridor: () => "நடைபாதையைத் தடையின்றி வைத்திருக்கவும்."}
};
export const inEveryLanguage = plan => Object.entries(TEXT).map(([lang, w]) => ({lang, name: w.name, title: w.title,
  lines: [...plan.rules, ...plan.requests].map(r => w[r.id](r.time ? when[lang](r.time) : null))}));

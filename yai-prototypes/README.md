# The two demos

This folder has the quiet block agent, which is our main idea, and the event agent, which is our backup. Everything in them is made up. Nothing is really sent, booked or registered.

## Run

From this folder:

    node server.mjs

Then open http://localhost:8790. It needs Node 20 or newer and no installs.

- **Connect live AI:** set `OPENAI_API_KEY` in your terminal before starting. Never put the key in a file or chat. `AGENT_MODEL` changes the model. Without a key, simple word rules read the messages, and the screen says "Practice mode".
- **Use real phones:** `node server.mjs --lan`, then open the links shown on the quiet block screen. Only do this on Wi-Fi you trust.

## Test

    node --test tests/*.test.mjs
    node tests/run-cases.mjs

The second command runs 20 draft cases on whichever reader is active and saves the raw results.

## How it works

| Part | File |
|---|---|
| Quiet block rules, privacy and voting | `lib/block.mjs` |
| Event dates, sums, documents and approvals | `public/event-core.mjs` |
| Blacking out spoken words | `public/ear.mjs` |
| Lift poster in four languages | `public/poster.html`, `public/say.mjs` |
| Listening to one spoken line | `public/voice.mjs` |
| Reading messages (live AI or practice) | `lib/brain.mjs` |
| Local server | `server.mjs` |

The part that reads your message cannot write the plan, and the part that writes the plan never sees your message. Your message becomes a fixed choice such as "quiet from 10pm", and normal code writes the plan from those choices.

## What does not work yet

- Not tested yet: live AI, a real microphone, and real phones over Wi-Fi. Voice was tested with simulated speech.
- Voice needs Chrome or Edge, internet and microphone permission. Phones joining over Wi-Fi will probably block the microphone, because browsers require a secure (https) address.
- Only clean-ups use checked official rules. Other events get a general draft and a reminder to ask the venue.
- The organiser's screen holds every code in this prototype, so an organiser could open a home's page. A real version must hand out codes without the organiser seeing them.
- The operator panel sits on the organiser's screen for the demo. A real version needs its own login and a trained person on duty.
- The noise diary uses the demo clock with today's date. A real version must save the real time. Anyone who can open the phone's browser can read it.
- In practice mode the talks only understand a few common trades. Real negotiation needs live AI.
- Practice rules can miss threats that are worded unusually, so this must not be relied on for safety.
- "Show everything we kept" is for fictional demos only. A real organiser must not have it.
- The Chinese, Malay and Tamil poster lines were drafted by AI and need checking by fluent speakers.
- Choices are kept in memory by code until the server stops or a new round starts.
- With live AI on, an outside AI service reads each message. Voice may use the browser maker's speech service.
- Event price estimates are guesses. Official rules were checked on 23 December 2026.
- `LATEST`, `MIN_HOMES`, `MIN_SHOWN` and the two-thirds vote are starting numbers that we still have to decide on.

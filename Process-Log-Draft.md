# Process log draft

For Ash to check, correct and rewrite in Ash's own words before submitting. Y.AI wants at least 5 key University entries, by display name only.

| Date | What we did | What the AI did, and what we decided | What we changed, and why | Help received | Evidence |
|---|---|---|---|---|---|
| 24 Nov 2026 | Ash's first idea: CheckIn Brief, follow-ups for befriending volunteers | ChatGPT/Codex helped build a demo and 20 test cases. Ash chose the topic: *add why* | Later set aside: *add why* | ChatGPT/Codex | `handoff.md`, CheckIn Brief ZIPs |
| 23 Dec 2026 | Chose an event-organising agent and the AI Agents quest | Claude suggested pitching it on rule-checking, then tested a chatbot, which found most rules itself. Claude suggested focusing on changes after the announcement. **Ash rejected that** and kept one sentence to a full draft with easy spaces | Rule-checking is no longer the main selling point | Claude | `Event-Agent-Concept.md` |
| 23 Dec 2026 | Looked for a stronger idea | Claude researched and suggested a private go-between for noise disputes. Ash linked it to a real late-night party during Chinese New Year | The idea moved from settling disputes to preventing them | Claude | `reports/`, `research_notes/` |
| 23 Dec 2026 | Fixed the biggest flaw in the noise idea | **Ash said Ash would never message a neighbour, hosts would not either, and nobody must be able to tell who asked for quiet.** Claude suggested one block-wide plan from a lift poster. Ash pointed out the committee's poster slots in the lifts | No host cards. Every home gets the same message | Claude | `Quiet-Block-Concept.md` |
| 23 Dec 2026 | Built rough versions of both ideas | **Ash decided to keep both and compare them.** Claude wrote the code and the draft test cases. Ash reviewed: *add what you tried and changed* | *Add your changes* | Claude | `yai-prototypes/`, saved test results |
| 23 Dec 2026 | Set the look | **Ash rejected the first plain design and a Singapore-themed redesign**, kept the layout, and asked for something with no AI-looking style that would stand out. Claude chose the colours and fonts, drew the pictures and wrote the styling. Ash found the yellow event agent the more eye-catching of the two: *add your own design changes* | Flat poster colours, large lettering, no chat bubbles or rounded boxes | Claude | `yai-prototypes/public/` |
| 23 Dec 2026 | Put voice at the centre | **Ash asked to return to the original idea: one spoken line, then a complete draft.** Claude built the listening screen, spoken changes and general event drafts | Voice is now the main way in, and other events work too | Claude | `public/voice.mjs`, `tests/event.test.mjs` |
| 23 Dec 2026 | Returned to the HDB idea | **Ash questioned whether the event idea was strong enough and chose to focus on HDB while keeping both.** Claude suggested blacking out the spoken words, host wind-down reminders, the morning check and the four-language poster | The demo now follows one whole night, from asking to the morning after | Claude | `public/ear.mjs`, `lib/block.mjs`, `public/poster.html` |
| 23 Dec 2026 | Answered "isn't this just a poll?" | **A teammate said it looked like a simple polling system.** Claude agreed and suggested private negotiation. **Ash proposed passing threats of violence to a human operator**, and asked how the agent would know which home is noisy | Added private talks, approved wording and operator alerts. The agent never records who is noisy. Loan shark reports were considered and dropped | Teammate, Claude | `lib/block.mjs`, `tests/talks.test.mjs` |
| 23 Dec 2026 | Tested the idea against the worst case | **Ash asked what happens if the noisy home ignores the agent and keeps partying.** Claude admitted the demo only kept sending reminders, and suggested sending a person and keeping a private diary. Ash approved both | After two ignored reminders a person is called. Diary and next steps added | Claude | `tests/talks.test.mjs`, `public/home.html` |

## Still to add

- What classmates said, in their words
- Which idea was picked on 29 December, and why
- First live AI results, including failures
- What the three outsiders managed to break
- Each member's own reflection

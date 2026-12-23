# Process log

This is a record of what I decided, what AI did and what changed. I used ChatGPT and Codex for my first idea, and Claude for everything from 23 December. Claude wrote the code, drew the pictures and helped to write these documents.

| Date | What we did | What the AI did, and what we decided | What we changed, and why | Help received | Evidence |
|---|---|---|---|---|---|
| 24 Nov 2026 | I started with CheckIn Brief, a tool that helps befriending volunteers track follow-ups after a visit. | ChatGPT and Codex built a demo and 20 test cases. Volunteers were my idea. | We stopped this in December when we moved to a new idea. | ChatGPT, Codex | `handoff.md`, CheckIn Brief files |
| 23 Dec 2026 | We chose an agent that organises events from one spoken line, and picked the AI Agents quest. | Claude tested a normal chatbot and found it already knew most of the clean-up rules. Claude wanted to focus on what happens after an event is announced. I said no and kept our original idea. | We stopped using rule checking as the main selling point. | Claude | `Event-Agent-Concept.md` |
| 23 Dec 2026 | I asked Claude to search for a stronger idea. | Claude suggested an agent that settles noise disputes between neighbours. I connected it to a party in my block that went on until about 2am during Chinese New Year. | The idea changed from settling a dispute to stopping it before it starts. | Claude | `research_notes`, `reports` |
| 23 Dec 2026 | We worked out why people like me would not use it. | I said I would never message a neighbour because we are all strangers, and that nobody can be able to tell who asked. Claude suggested one plan for the whole block. I pointed out that our lifts already have poster slots. | Hosts no longer have to give out cards. Every home gets the same message. | Claude | `Quiet-Block-Concept.md` |
| 23 Dec 2026 | We built rough versions of both ideas. | Claude wrote the code and the first test cases. I decided to keep both and compare them. | We now have a backup in case the main idea does not work. | Claude | `yai-prototypes` |
| 23 Dec 2026 | We fixed how it looked. | I did not like the first design and I stopped a second one that was too Singapore-themed. I kept the layout and asked for something that does not look AI-made. Claude chose the colours and fonts and drew the pictures. | It now has flat colours and big lettering, with no chat bubbles or rounded boxes. | Claude | `yai-prototypes/public` |
| 23 Dec 2026 | We made voice the main way to use it. | I asked to go back to one spoken line that becomes a full draft. Claude built it, and later added the part where your words get blacked out. | You can speak to both demos. | Claude | `voice.mjs`, `ear.mjs` |
| 23 Dec 2026 | A teammate said it looked like a simple polling system. | Claude agreed and suggested private negotiation. I suggested sending threats of violence to a human operator. | We added private talks and operator alerts. We dropped my idea about reporting loan sharks because it is a police matter. | Teammate, Claude | `talks.test.mjs` |
| 23 Dec 2026 | I asked what happens if the noisy home ignores everything. | Claude said the demo only kept sending reminders. It suggested sending a person down and keeping a private diary, and I agreed to both. | After two ignored reminders, a person is called. | Claude | `talks.test.mjs`, `home.html` |

## Mistakes we found

- A normal chatbot could already do what we first wanted to sell. We only found out because we tested it.
- One plan said the loud part ended at 11pm and also that music stopped by 10.30pm. We found it by playing through a full night and fixed it.
- Hosts who rejected a plan got extra weight in the next one, which rewarded being stubborn. We removed that.
- Our word rules got 17 out of 20 test messages right and missed three trick ones. Claude wrote both the rules and the messages, so we do not count this as a real result.

## Still to do

- Connect the live AI and record the first results, including what goes wrong.
- Ask classmates whether they would really stop a party on time.
- Test the agent against a Google Form with eight people outside the team.
- Get three people outside the team to try to break it.
- Each member writes their own reflection.

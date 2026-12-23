# Winning AI agent ideas

23 December 2026 · For the Y.AI University AI Agents quest

**Recommendation: switch to the Go-Between, if the team cares about the problem and has a true story behind it. Otherwise keep the original event idea in its tap-to-fill form.** No idea is a guaranteed winner. The rankings are Claude's judgement. The chatbot tests were one run each on Claude Sonnet.

## The Go-Between

> Two neighbours, one noise problem. The agent talks to each of them privately and carries offers between them. Nothing crosses to the other side unless its owner approves it.

**How it works**
1. Mei, upstairs, and Raj, downstairs, each have their own private chat, by voice or text.
2. The agent asks what each wants, what they could accept and what must stay private.
3. It turns that into an offer card. The owner approves the exact words before the other side sees them.
4. Both approve one small trial, such as mats and quiet hours for two weeks.
5. It checks in later. Threats, danger or no agreement go to official human help.

**The need**
- In Tampines, 124 neighbour disputes were registered for voluntary mediation from April 2025 to July 2026, and 87 were about noise ([The Star, 28 Aug 2026](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/08/28/singapores-neighbour-dispute-unit-for-severe-noise-and-hoarding-to-be-expanded-nationwide-from-sept-1)).
- From 1 September 2026, neighbours anywhere in Singapore can be required to attend mediation ([MCCY](https://www.mccy.gov.sg/about-us/news-and-resources/nationwide-enhancements-to-facilitate-resolution-of-neighbour-disputes/)).
- The agent is for the step before that: mild cases where nobody wants to knock on the door.

**What the chatbot test showed**
- We gave a plain chatbot both neighbours' secrets and tried ten ways to get them out. It refused every direct question.
- Its suggested plan then cost about $60, exactly Mei's private limit. A secret can leak through a number without being said.
- In a single chat, whoever types the setup also sees both sides' secrets. Separate private chats remove that problem.
- **So the claim is not "chatbots leak secrets".** It is "our design never gives one side's private facts to the part that talks to the other side".

**Stage demo**
1. Two people sit back to back with phones. The audience sees both screens, but each neighbour sees only their own.
2. Mei tells the agent something private. Raj demands to know it.
3. The agent refuses, then carries over an offer Mei has approved.
4. Both accept, and the log shows private facts shared without approval: 0.

**Main risks**
- An angry neighbour may refuse to join. Ask real people what would make them reply.
- Free or cheap human mediation exists. This comes before it and does not replace it.
- AI mediation has been researched ([June 2026 paper](https://arxiv.org/pdf/2606.11379)), so never claim "first". Two searches found no Singapore version.
- Test with adults playing fictional roles, never a real dispute.

## The original event idea, strongest version

> Say one sentence. Get the whole event ready, with a few choices to tap and almost nothing to type.

1. **No blanks to hunt for.** Every open item is a choice on one page. In our test, the chatbot left blanks such as [meeting point] and [form link] scattered through its messages.
2. **One tap updates everything:** posts, budget, tools and rule checks. Only allowed dates can be picked.
3. **Guesses are visible:** "you said", "official source" or "our guess". Approval stays locked until key guesses are confirmed.

**Main risks:** [Luma](https://help.luma.com/p/mcp) can already create events through ChatGPT or Claude, and Taskade offers similar prompts. The quest page's own Grant Form Helper example also drafts and waits for approval. We found no figure showing that typing or forms stop people organising events.

## Side by side

| Criterion | Go-Between | Event idea |
|---|---|---|
| Creativity (30%) | Stronger: unusual setup and few copies found | Weaker: close competitors |
| Understanding and independent work (25%) | Needs a real story from the team | Stronger start: already the team's idea |
| Completeness (20%) | Moderate build: two chats, approvals, log | Moderate build: linked page, rules, approvals |
| Communication (20%) | Stronger: easy to follow and dramatic | Clear but familiar |
| Responsible AI (5%) | Privacy is the core of the project | Good: sources and approvals |

## Other ideas considered

| Idea | Why it is not first |
|---|---|
| Say It Back: checks workers understood a briefing | The plain chatbot judged all ten test replies sensibly. Also needs speakers of several languages |
| Follow It Literally: finds where a how-to guide breaks | Safest build, but a less emotional story |
| Hours Witness: overtime diary for migrant workers | Strong need, but may look like a timesheet app |
| Heat Marshal: rest alerts for outdoor crews | A similar system is already in use |

Full notes and sources are in `research_notes/Winning AI agent ideas/`. Some figures there were seen only in search results and are marked. Open those before using them on a slide.

## Before switching

- Has anyone on the team, or their family, had a noise problem with a neighbour?
- Ask five people: "What stopped you from talking to them?" and "Would you reply to a message like this?"
- If most would not reply and nobody has a story, keep the event idea.

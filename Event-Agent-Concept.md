# Idea B: the event agent (the team's original idea)

23 December 2026 · Draft for the team. A working prototype is in `yai-prototypes/`.

## Pitch

> Say one sentence. Get the whole event ready, with a few choices to tap and almost nothing to type.

**Voice comes first:** you say one line, your words fill the screen, and the full draft appears. You can also say changes, such as "make it 50 people and start at 9.30am".

First user: a student or first-time organiser running a clean-up in Singapore. Other events get a general draft, without checked official rules.

## What makes it different from a chatbot

1. **No blanks to hunt for.** Every open item is a choice on one page. In our test, a chatbot left blanks such as [meeting point] and [form link] scattered through its messages.
2. **One tap updates everything:** posts, budget, tools and rule checks. Only allowed dates can be picked.
3. **Guesses are visible:** "you said", "official source" or "our guess".
4. **Approvals expire.** If the time changes after you approve a message, it is blocked until you approve the new one.

## Official rules it uses

- Register [7 to 90 days ahead](https://www.nea.gov.sg/e-services/organise-a-beach-or-park-clean-up)
- 50 people per area recommended
- NEA says clean-ups can start at 8am, while the [Public Hygiene Council says 9am](https://www.publichygienecouncil.sg/initiatives/clean-up-at-beaches-and-parks/). The agent shows both and asks.

## How we prove it

Eight people outside the team each prepare one event with the agent and one with a chatbot that has web search.

| Measure | How |
|---|---|
| Effort | Characters typed and minutes until ready |
| Missed blanks | Unfilled items left in the final messages |
| Outdated facts | Change the date, then count messages still showing the old one |
| Wrong guesses caught | Plant one wrong guess and see who notices |

## Main risks

- Luma can already create events through ChatGPT or Claude, and Taskade offers similar prompts.
- A chatbot with web search found nearly all the rules in our test, so rule-finding is not the selling point.
- We have no evidence yet that typing or forms stop people organising events.

---

# Running both ideas together

**Shared parts, built once:** message intake, asking one short question back, rules with sources, approvals, activity log and the test runner.

| By | Do |
|---|---|
| 26 Dec | Everyone registered. Ten people outside the team asked about both ideas |
| 28 Dec | A rough clickable version of each |
| 29 Dec | **Pick one** using the results. Y.AI allows one project per team |
| 2 Jan | Chosen idea works from start to finish, 20 test cases written. Registration closes |
| 5 Jan | Three outsiders try to break it, then fix and retest |
| 9 Jan, 23:59 | Hard deadline (aim for 8 Jan) |

## Questions for classmates

Ask before explaining the idea, and write down their exact words.

1. When did a neighbour last keep you awake? What did you do, and why?
2. If a lift poster let you ask for quiet with no name, would you scan it?
3. If you were hosting and the block's plan said "quiet after 11pm", what would you really do?
4. Have you ever organised an event? Which part was the most annoying?
5. What did you use to plan it?

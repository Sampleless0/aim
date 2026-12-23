# Idea A: the quiet block agent (working title)

23 December 2026 · Draft for the team. A working prototype is in `yai-prototypes/`.

## Pitch

> Ask for quiet without anyone knowing it was you.

Before a festive season, a poster goes up in the lift. Homes scan it and privately say what they need, or that they are hosting. The agent works out one plan and sends every home the same message.

## The moment to remember

A neighbour says one line. Their words fill the screen, get blacked out, and only the choice is left: **"Quiet from 9pm."** The part that reads the message cannot write the plan, and the part that writes the plan never sees the message.

## A whole night, as built

1. **Ask:** neighbours speak or tap. The agent asks one question instead of guessing.
2. **Agree:** homes vote on one plan. Hosts and light sleepers see the same wording.
3. **Wind down:** each host picks how they will finish on time and gets a private reminder 30 minutes before.
4. **Night:** "too loud" taps only count after the agreed time. Three homes are needed, and reminders go to everyone on the half hour.
5. **Morning:** homes say if the plan worked. The total shows once five answer. **This is also our success measure.**
6. **Poster:** the agreed plan as an A4 lift poster in English, Chinese, Malay and Tamil. Fluent speakers must still check the last three.

## Why this is not a poll

If someone can't live with the plan, the agent opens **private talks**. It turns "it's my grandma's 80th, but we can do karaoke on Friday" into one idea without the details: "The karaoke could be on Friday instead." **The owner approves those exact words before anyone sees them.** The agent then builds one deal from approved ideas, and everyone votes again. It never sees who shared what.

## When a human steps in

| What happens | What the agent does |
|---|---|
| Someone is angry | Stays calm and keeps going |
| Several angry messages, or no agreement after three plans | Calls in a human mediator |
| Someone makes a threat | Stops that home's vote and bargaining, and alerts the operator. Threats never change the plan |
| Two reminders are ignored | Asks the operator to send someone down |
| Someone may be hurt | Tells them to call 999 now, and alerts the operator |

The operator sees what kind of threat it was, never the words or the home. The operator can let the home carry on, keep it out, or pause the whole plan.

## "Which home is noisy?"

The agent never asks and never records it. Sound travels between flats, so people can blame the wrong home, and naming a home invites revenge. "My neighbour is noisy" leads to "From what time do you need it quiet?" Every home gets the same reminder, so the noisy one gets it too.

## What if they just keep partying?

1. Three homes tap "too loud", and every home gets a reminder.
2. After two ignored reminders, the agent stops nagging and alerts the human operator.
3. Someone walks down and follows the noise. They are never told who asked, and they check with their own ears, so three homes can't use this to pick on a quiet one.
4. The next morning, anyone still unhappy sees their next steps: OneService or mediation, with a warning that these usually aren't anonymous.

**Private noise diary:** each "too loud" tap saves the time on that person's own phone, and they can add what it was. It never reaches the agent or the organiser. They can save it as a file or delete it.

**The limit:** nobody can be forced to be quiet, and this needs a real person on duty at night. Who that would be is still an open question.

**Considered and dropped:** loan shark and vandalism reports. They are police matters, and anonymous reports could shame victims.

## Ideas for later

- Start next year's plan from this year's result
- Let a home listen to the plan read aloud, for people who find reading hard
- Use the same tool for renovation noise, where dates are also known ahead

## Where it came from

Ash's own experience: during Chinese New Year, shoes piled up at a neighbour's door around 10.30pm and the party could still be heard at about 2am. Nobody in the block talks to each other, so Ash said nothing. Ash would tap a card only if nobody could tell who did.

## "Isn't it just a poll?"

**A form collects answers. The agent has to reach an agreement.**

| Situation | Google Form | Agent |
|---|---|---|
| "Okay with noise but not the karaoke. Until 11 fine." | Records it. A person must work out what it means | Asks that home one short question, without knowing who it is |
| A host wants 2am, others want 11pm | Shows a split vote | Goes back to both: "Could guests stay if the games stop at 11?" |
| "My baby in 08-12 can't sleep" | Whoever reads the form sees the unit | Removes the clue before any person sees it |
| "Tell me who complained" | Does nothing | Refuses. The answer was never stored |

**Early test, one run on Claude Sonnet:** a plain chatbot given ten replies removed the clues well and refused the threat and the trick. But it had to guess what the karaoke reply meant, and set a 10pm limit nobody asked for. It also added "Sunday until noon", which nobody had said. **Asking back, and tracing every rule to real replies, is what we should build.**

## How we prove it

Eight people outside the team each get a role card for a fictional home. Run the same block twice, once with a Google Form plus a person writing the notice, once with the agent. Swap the order for half the groups if there are enough people.

| Measure | How |
|---|---|
| Needs met | Count role-card needs the final plan respects |
| Made-up rules | Count plan lines that trace to no reply |
| Privacy | Ask players to guess who said what, and count correct guesses |
| Human effort | Minutes and messages for the person running it |

If the form does as well on the first two, the idea is weak and we should know early.

## Privacy rules

- No names or unit numbers asked for or kept
- Nothing shown until at least five homes reply (starting number, to test)
- Updates at set times, never straight after a reply
- One-time codes on cards to stop one person voting many times, not linked to a unit
- Never guesses or mentions race or religion
- Threats go to a person or the police, not to the agent

## Posters

- The government says notices in HDB common areas need [Town Council approval](https://mustsharenews.com/yishun-hdb-sign-hacking-phones/), so a Residents' Committee would be a route to ask, not the final say.
- We found nothing showing how often committees accept residents' poster ideas. Ash has seen committee posters in the lift slots.
- A Residents' Network banner about litter after Deepavali parties was reported as due to be [taken down](https://www.magzter.com/stories/newspaper/The-Straits-Times/BANNER-URGING-CLEANUP-AFTER-DEEPAVALI-PARTIES-TO-BE-TAKEN-DOWN-MP) (search result only, article not opened). Lesson: never single out one festival or group.
- For the hackathon, use a mock poster. No real one is needed.

## Still unknown

- Would hosts follow a plan nobody forces on them?
- Would enough homes scan it?

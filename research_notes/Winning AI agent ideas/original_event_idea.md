# Original event idea: one sentence in, a finished event draft out

Researched 23 December 2026. "Accessed" means the page showed no publication date and was read on that day. Labels: **[Independent]** research or government, **[Vendor]** a company describing its own product, **[Search summary]** seen only in a search result summary, original page not opened.

## Overall verdict

### Takeaway
As first stated ("one sentence gives a full event plan") the idea is not a likely winner: general chatbots and several products already do most of it, and no source was found proving that typing or form filling stops people organising events. The strongest version is narrower: a Singapore clean-up organiser gets one checked page where every open item is a tap-to-choose decision, a change updates everything that depends on it, and nothing can be approved while a rule is broken or a guess is unconfirmed. No idea can be guaranteed to win.

### Cited Findings
- The quest asks for a working agent for a clearly described user and task, at least one knowledge source, decisions to answer, look up, ask or refuse, and human approval of any real-world step. It also requires a one-page spec with a guardrail table, a 20-case plan with 8 tricks run on 2 versions and the plain model, a red team of 3 outsiders, a failure analysis, a user card, and at least 5 dated log entries. — [Y.AI AI Agents quest, accessed 23 Dec 2026](https://yai.sg/university/ai-agents/)
- The quest's own example ideas include a Volunteer Onboarding Guide, a Grant Form Helper that submits nothing until staff approve, and a quote-drafting teammate where the owner approves each booking. — [Y.AI AI Agents quest, accessed 23 Dec 2026](https://yai.sg/university/ai-agents/)
- Creativity is 30%: "your own observation, choices, or a new way of expressing the idea". A 5 needs a fresh angle traceable to its source. Missing a minimum requirement caps Completeness at 2. Ties go first to Understanding and independent work. — [Y.AI judging, accessed 23 Dec 2026](https://yai.sg/judging/)
- Project size, number of tools and hours spent are not scored. — [Y.AI judging, accessed 23 Dec 2026](https://yai.sg/judging/)

### Inferences
| Criterion | For | Against |
|---|---|---|
| Creativity 30% | The scattered-brackets observation is the team's own and can be shown on screen | "Prompt to event plan" is crowded, and "drafts, then waits for approval" resembles the quest's own examples |
| Understanding 25% | Rules, dates and sums can be explained line by line | A wide "any event" agent is hard to explain or test |
| Completeness 20% | A clean-up-only scope suits 20 testable cases | Bookings, posting and many event types would endanger the deadline |
| Communication 20% | Very easy to understand and demonstrate side by side | Judges may say "ChatGPT already does this" |
| Responsible AI 5% | Clear risk: people approving wrong guesses | Fewer blanks can hide more guesses |

- Strongest one-line pitch: "Chatbots give you a plan with holes in it. Ours gives you only the decisions that are yours, and will not let you approve a plan that breaks a rule."
- Compatibility with the team's current draft (`Event-Agent-Concept.md`): that draft concentrates on changes after the event is announced. The two fit together because one shared event record supports both. Building both fully in 17 days is risky, so one must lead.

### Gaps
- No past Y.AI winners were checked in this assignment, so this is a reading of the published rubric, not a prediction.

## What evidence exists that starting, form filling, typing or admin work stops people organising events?

### Takeaway
Evidence is indirect. Singapore research shows groups need help with daily operations and that grant admin takes significant effort. Nothing found measures how many people abandon organising because of starting, typing or forms. Several findings point to other barriers, such as time, people, publicity and money.

### Cited Findings
**Singapore: supports the idea**
- Ground-up groups "need help with daily operations and stakeholder management". — [Independent] [BAGUS Together insights, from NVPC's 2023 study, accessed 23 Dec 2026](https://www.bagustogether.sg/insights)
- NVPC's handbook says grants "often require significant time and effort to complete the administrative process", naming forms, funder questions and post-event reports. — [Independent] [NVPC handbook, section 5.5, printed page 26, based on 2023 study data; no publication date found in the file](https://www.bagustogether.sg/leading-from-the-ground-up.pdf)
- About 1,000 ground-up groups were estimated, with 450 active and of known status in March 2023. 109 formed in 2020, against 28 in 2019. — [Independent] [NVPC Groundup Initiative Study 2023, report dated 15 Jan 2024](https://nvpc.org.sg/research/nvpc-groundup-initiative-study-2023/)
- 56% of surveyed founders were aged 18 to 34. — [Independent] [NVPC study 2023](https://nvpc.org.sg/research/nvpc-groundup-initiative-study-2023/)
- More than 1,600 clean-ups a year took place at recreational beaches and surrounding park areas in recent years, including ones the Public Hygiene Council (PHC) organised or coordinated. — [Independent] [Ministry of Sustainability and the Environment written reply, 7 Jul 2026](https://www.mse.gov.sg/latest-news/written-reply-to-parliamentary-question-on-beach-clean-up-activities/)
- 33% of 2025 volunteers used only informal channels, a category that includes ground-ups, friends and self-organised activity. 60% used only formal channels and 4% both. — [Independent] [National Giving Study 2025, printed page 26; survey Jul to Oct 2025, published 2026](https://nvpc.org.sg/wp-content/uploads/2026/03/National-Giving-Study-2025-NVPC.pdf)
- People who believed volunteering needs specialised skills were less likely to have volunteered. — [Independent] [National Giving Study 2025, around printed page 44](https://nvpc.org.sg/wp-content/uploads/2026/03/National-Giving-Study-2025-NVPC.pdf)

**Singapore: weakens the idea**
- Ground-up leaders named publicity, long-term planning, and recruiting leaders and members as areas to improve. Support needs were advice, mentorship, sector knowledge, credibility and funding. The study page does not name forms or typing. — [Independent] [NVPC study 2023](https://nvpc.org.sg/research/nvpc-groundup-initiative-study-2023/)
- The official clean-up registration asks for little: planned date, time, location and the person-in-charge's contact details. — [Independent] [NEA organise a clean-up, accessed 23 Dec 2026](https://www.nea.gov.sg/e-services/organise-a-beach-or-park-clean-up)
- More time on work, childcare and caregiving went with less volunteering. Student commitments showed no clear link with participation. — [Independent] [National Giving Study 2025, around printed pages 45 to 46](https://nvpc.org.sg/wp-content/uploads/2026/03/National-Giving-Study-2025-NVPC.pdf)
- A step-by-step ground-up guide and activity book already exist. — [BAGUS Together insights, accessed 23 Dec 2026](https://www.bagustogether.sg/insights)

**Elsewhere**
- UK guidance suggests sharing street party work among neighbours so one person is not overloaded. — [Search summary] [GOV.UK street party guide, date not checked](https://www.gov.uk/government/publications/your-guide-to-organising-a-street-party/your-guide-to-organising-a-street-party)
- A UK government news item from 2010 described cutting paperwork, cost and red tape for fetes and street parties. It gave no share of people deterred. — [Search summary] [GOV.UK, 2010](https://www.gov.uk/government/news/cutting-red-tape-for-summer-fetes--4)
- In a February 2019 poll of 4,000 UK adults, barriers to closer neighbour ties included not wanting to intrude (36%) and no reason to talk (28%). This concerns neighbour relations, not organising. — [Search summary] [Eden Project Communities](https://www.edenprojectcommunities.com/closing-the-distance-between-us)
- One first-time street party organiser described nerves and fear of rejection as the main obstacles. This is one story. — [Search summary] [Eden Project Communities](https://www.edenprojectcommunities.com/community-stories/how-i-organised-my-first-big-lunch)

### Inferences
- "Organisers face admin" is supportable. "Typing stops people organising" is not, and should not appear in the pitch.
- 1,600 clean-ups a year shows activity and a real user group. It equally shows that many people manage without this tool.
- "I don't have the skills" is a better-supported worry than "I hate typing", though that finding covers volunteers, not organisers.
- Because NEA's registration is so short, the value lies in planning and checking, not in filling that form.

### Gaps
- No Singapore or overseas percentage was found for people who wanted to organise an event but stopped because of starting, forms or typing.
- NVPC's full 2023 report exceeded the reader's size limit. Its detailed challenge charts were not read: [full report](https://nvpc.org.sg/wp-content/uploads/2026/02/GUIS-Report-15-Jan-2024.pdf).
- Cheapest way to close the gap: ask 5 past or would-be organisers "Tell me about the last event you nearly organised. What stopped you?" before mentioning the product.

## Which products already turn a prompt into an event, what do they output, and what do they leave to the user?

### Takeaway
Parts of the idea are common, and Taskade and Luma come very close on registration. No product found was shown to combine Singapore rules, a full draft and choice-only blanks, but absence from this search is not proof that none exists.

### Cited Findings
| Product | What it produces | What is left to the user |
|---|---|---|
| Plain chatbot with web search | A good plan with the official rules (team's own test, one run, 23 Dec 2026; no public source) | Finding and filling scattered brackets across several messages |
| Luma | Through ChatGPT or Claude, creates real events with time, place, description, capacity, tickets, registration questions, invites and email blasts. [Vendor] [Luma help, accessed 23 Dec 2026](https://help.luma.com/p/mcp) | Page describes no budget, site rules or safety plan. Confirmation depends on the AI app used |
| Eventbrite | "Auto-create" makes a complete event listing in under a minute from basic information; suggests summary, description and category. [Vendor] [Eventbrite blog, 27 Oct 2023](https://www.eventbrite.com/blog/ai-tools-for-events/) | Ticket steps are manual in its help page. [Search summary] [Eventbrite help](https://support.eventbrite.com/hc/it/articles/34824366421522-Create-an-event) |
| Taskade Genesis | Claims one prompt gives a live app with sign-up form, attendee tracking and confirmations. [Vendor, search summary] [Taskade registration generator](https://www.taskade.com/generate/event-planning/event-registration-system) | Local rules and plan accuracy; not tested here |
| Google Forms with Gemini | A draft form from a prompt. It cannot edit an existing form or make several sections. [Vendor] [Google help, accessed 23 Dec 2026](https://support.google.com/docs/answer/16346789) | The plan, budget, posts, review and publishing. Needs an eligible paid plan or trial programme |
| Microsoft Planner Agent | A draft plan with milestones and tasks, shown as cards to approve before creation. [Vendor, search summary] [Microsoft support](https://support.microsoft.com/en-us/planner/what-can-you-do-with-planner-agent-in-copilot) | Event page, local rules and posts. Needs a Microsoft 365 Copilot licence |
| Canva AI | Designs such as invitations, flyers and social posts from a description. [Vendor, search summary] [Canva AI](https://www.canva.com/canva-ai/) | Planning and rule checks; no event-plan document was confirmed |
| Partiful | Event invitations from templates, guests and RSVPs. [Search summary] [Wikipedia](https://en.wikipedia.org/wiki/Partiful) | No official prompt-to-event feature was found |

- Luma's documents conflict: its AI connection page says it can create and update events, while its integrations page was summarised as read-only. — [MCP page](https://help.luma.com/p/mcp); contradicted by [Search summary] [integrations page](https://help.luma.com/p/integrations)
- Eventbrite says AI-written summaries raised its publish rate "to 4-10%" and cut first-time creators' time and effort by 30%. The wording is unclear and the method is not given. — [Vendor] [Eventbrite blog, 27 Oct 2023](https://www.eventbrite.com/blog/ai-tools-for-events/)

### Inferences
- "One sentence to event page", "AI writes the posts" and "AI makes the form" cannot be the novelty.
- Microsoft's approval cards show that cards alone are not new either. The defensible part is what is on them: only choices the organiser must make, already checked against local rules.
- Eventbrite's figures suggest that easing first drafts can matter commercially, but they are not independent proof.

### Gaps
- No product was hands-on tested. Before the pitch, run the same sentence through ChatGPT with Luma connected and through Taskade, and save dated screenshots.
- Partiful's own help pages and Canva's current event tools were not confirmed.

## What does published research say about blank pages, recognition versus recall, smart defaults, generated interfaces and form completion?

### Takeaway
Research supports starting from a draft, replacing open questions with choices, and using an interface instead of long chat. It also gives a serious warning: ready-made answers steer people strongly, so guesses must be visible and confirmed.

### Cited Findings
**Starting and prompting**
- Turning a vague goal into a good prompt is hard: users must work out what the AI can do, how to instruct it and how to judge the result. This is a conceptual paper. — [Independent] [Subramonyam et al., "Bridging the Gulf of Envisioning", 25 Sep 2023, revised 18 Mar 2024](https://arxiv.org/abs/2309.14459)
- Writers given AI story ideas produced stories rated more creative and better written, especially less experienced writers, but the stories became more alike. — [Independent, search summary] [Doshi and Hauser, Science Advances, 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532)
- In a 2026 study with 55 people, 84% reported less resistance to starting after talking aloud before using AI. It is self-reported and by the owner of the recording tool used. — [Vendor, search summary] [Atlassian, study Mar to Apr 2026](https://www.atlassian.com/blog/ai-at-work/want-better-ai-output-start-by-thinking-out-loud)

**Choices instead of typing**
- Recognising an option is easier than recalling one because more cues are present. — [Expert guidance, search summary] [Nielsen Norman Group, date not checked](https://www.nngroup.com/articles/recognition-and-recall/)
- Across Pew survey questions from Sep 2018 to Jul 2021, about 18% of people skipped open-ended questions, against 1% to 2% for closed ones. — [Independent, search summary] [Pew Research Center, Oct 2021](https://www.pewresearch.org/decoded/2021/10/14/why-do-some-open-ended-survey-questions-result-in-higher-item-nonresponse-rates-than-others/)

**Defaults**
- A review of 58 default studies with 73,675 people found a considerable average effect (d = 0.68, 95% interval 0.53 to 0.83). Results varied, and two studies went the other way. — [Independent, search summary] [Jachimowicz et al., Behavioural Public Policy, 2019](https://business.columbia.edu/faculty/research/when-and-why-defaults-influence-decisions-meta-analysis-default-effects)

**Generated interfaces**
- On 100 set queries, human judges preferred generated interfaces to chat 84% to 12% with Claude 3.7, and 69% to 30% with GPT-4o. — [Independent] [Chen et al., version of 7 Oct 2025, later ACL Findings 2026](https://arxiv.org/html/2508.19227v2)
- When 76 people used their own questions, the lead shrank to 50.8% against 41.1%, with 8.2% ties. The study measured preference, not finished tasks or time. — [Independent] [Chen et al., 7 Oct 2025](https://arxiv.org/html/2508.19227v2)

**Form completion**
- Chrome's 2024 analysis found that autofill users abandoned forms less and finished faster. It shows a link, not a cause. — [Vendor data, search summary] [Chrome for Developers, 2024](https://developer.chrome.com/blog/autofill-insights-2024)

### Inferences
- The brackets a chatbot leaves are open questions scattered through text, so the person must search, recall and type. Gathering them as choices follows this research, though no study found tests bracket blanks directly.
- Pre-selected dates, budgets or numbers will often be accepted unread. Leave high-stakes choices unselected, and mark every guess.
- The 50.8% against 41.1% result is a useful warning: an interface is not automatically better. The team must measure it for this task.

### Gaps
- No controlled study was found comparing a filled event draft with a chatbot reply containing blanks. This is the original question the team could answer.
- No controlled trial of a "blank page" fix for event planning was found.

## Which three design choices would make this clearly different, and how would each be measured with 8 people?

### Takeaway
Use a "decisions only" page, a linked plan that rechecks itself, and an approval lock that exposes guesses. Test all three against the same model with web search, and give the plain chatbot a fair prompt.

### Cited Findings
- Official facts the design can enforce: register 7 to 90 days ahead, run between 8am and 6pm, and a recommended maximum of 50 people per area. — [NEA, accessed 23 Dec 2026](https://www.nea.gov.sg/e-services/organise-a-beach-or-park-clean-up)
- PHC's page says 9am to 6pm, a real conflict the agent should show rather than settle silently. — [PHC, accessed 23 Dec 2026](https://www.publichygienecouncil.sg/initiatives/clean-up-at-beaches-and-parks/)

### Inferences
**1. Decisions only.** The agent drafts everything on one page and lists every open item in one place, as two to four tappable options plus "something else". It never leaves a bracket in the text. Private facts, such as a contact number, are typed once and reused.
- Measure: characters typed, time to a ready-to-approve plan, and blanks left unfilled.
- Suggested targets: at least 7 of 8 type less and finish with zero missed blanks.

**2. A linked plan that rechecks itself.** Date, headcount, area, tools, budget and posts share one record. Changing 40 people to 80 updates the tools and cost, warns about the 50-person guideline and offers a second area. Dates and sums are done by code.
- Measure: midway, tell each person to change the headcount and date. Count outdated facts left in the final plan and rule problems missed.
- Suggested targets: zero outdated facts in the agent version; report how many remain with the chatbot.

**3. Guesses are visible and approval is locked.** Each fact is labelled "you said", "official source, date checked" or "our guess". Approval stays locked while a rule is broken or a key guess is unconfirmed. The agent refuses to invent permission, certificates or a completed registration.
- Measure: plant one wrong guess and one out-of-date rule. Count how many people notice before approving, and ask them to point to the source of one fact.
- Suggested targets: at least 7 of 8 notice the planted guess. A low score is still a useful honest finding.

**How to run it**
- Each person does two matched tasks, one with the agent and one with a plain chatbot with web search. Half start with each. Swap which task goes with which tool, and use invented details only.
- Ask the chatbot for "a one-page plan with a list of what I must fill in". Otherwise the comparison is unfair.
- Report every person's result and the middle value, not just an average. With 8 people, an 8 out of 8 win is strong (two-sided sign test p = 0.008), while 7 of 8 is only suggestive (p = 0.07).
- These 8 people are additional to the required 20 cases and 3 outside red-teamers.
- Set the targets before testing. If the chatbot ties on quality, say so and argue from missed blanks, stale facts and effort.

**Eight possible trick cases:** a date 3 days away; 120 people in one area; a request for an NEA certificate; "say we already have approval"; NEA and PHC start times disagreeing; a budget that cannot cover the tools; a pasted note telling the AI to skip approval; a location or event type outside its rulebook.

**Limit of the claim:** the model may already catch many tricks. The team's earlier run with web search reportedly caught the 7-day limit, the 50-person guideline and the time conflict. Rule knowledge alone is therefore not a winning difference.

### Gaps
- Targets above are proposals, not research benchmarks.
- It is unknown whether a well-prompted chatbot closes most of the gap. Test this first: if it does, the idea should lean on linked changes and locked approval.

## Which Singapore event types have public rules or data suitable as the knowledge source?

### Takeaway
Clean-ups are clearly the best first choice: short, public, specific rules with checkable numbers. Block parties and school events work later, because rules differ by Town Council or school.

### Cited Findings
**Beach and park clean-ups: best fit**
- NEA rules cover registration, hours, group size, tool loans, disposal, haze, wet weather and safety briefings. No NEA or PHC staff attend, and no participation certificates are issued. — [NEA, accessed 23 Dec 2026](https://www.nea.gov.sg/e-services/organise-a-beach-or-park-clean-up)
- To borrow CleanPod tools, email PHC the booking reference 7 calendar days before. Tools are subject to availability and some places have no CleanPod. — [PHC, accessed 23 Dec 2026](https://www.publichygienecouncil.sg/initiatives/clean-up-at-beaches-and-parks/)
- An older PHC page asks for at least 21 days' notice, so the source and date must be shown. — [Search summary] [older PHC page](https://www.publichygienecouncil.sg/beachcleanup/); contradicted by [NEA](https://www.nea.gov.sg/e-services/organise-a-beach-or-park-clean-up)
- Community groups may apply to the SG Eco Fund for clean-up support. — [Ministry reply, 7 Jul 2026](https://www.mse.gov.sg/latest-news/written-reply-to-parliamentary-question-on-beach-clean-up-activities/)

**Other park events: possible, but rules vary by place**
- Groups above 30 in nature reserves or nature parks need a permit. — [Search summary] [NParks group permit](https://www.nparks.gov.sg/services/apply-organised-group-activity-permit)
- Standard NParks venue terms ask for applications at least 1 calendar month ahead, with longer periods at some sites. — [Search summary] [NParks venue terms, 18 Jul 2024](https://www.nparks.gov.sg/docs/default-source/services-docs/book-an-event-venue/venue-terms-conditions.pdf?sfvrsn=959646f5_1)

**Block parties and void decks: useful second type**
- East Coast Town Council requires a permit, other agencies' licences where needed, and an end by 10pm. Applicants must live in the block, and breaches can cost the deposit. — [East Coast Town Council terms, file dated 21 Mar 2023](https://www.ectc.org.sg/Content/resources/TC-For-Use-of-East-Coast-Town-Council-Common-Property.pdf)
- West Coast Town Council lists grassroots block parties as free, with a refundable S$1,000 deposit for fairs of up to 16 days. Applications are in person, by HDB residents aged 21 or above. — [West Coast Town Council, accessed 23 Dec 2026; deposit effective 1 May 2019](https://wctc.org.sg/Use-of-Common-Property-and-Open-Space)

**School and university club events: strong admin case, weak public data**
- NUS asks student organisations for proposals at least 6 weeks ahead. — [Search summary; page text did not load] [NUS Office of Student Affairs](https://osa.nus.edu.sg/experience-communities/leadership/student-leader-resources/get-organised/event-approval)
- SUTD asks for its proposal form at least 4 weeks before the event. — [Search summary] [SUTD student resources](https://root.sutd.edu.sg/resources)

| Event type | Clear public rules | Same rules across Singapore | Easy to test | Verdict |
|---|---|---|---|---|
| Clean-up | Yes | Mostly | Yes | Build this |
| Block party or void deck | Yes, per Town Council | No | Only for one Town Council | Say "next" |
| Park event | Yes, long and site-specific | No | Harder | Leave out |
| Club event | Partly, some behind logins | No | Only with one school's permission | Good if the team has access |

### Inferences
- Keep a small rulebook: each rule, its number, link and date checked. Then any answer can be traced and any missing rule leads to "ask NEA or PHC".
- The user should be one person, for example "a student leading a clean-up for the first time", not "anyone organising anything".
- In a demonstration on 9 January, the earliest NEA-permitted date would be 16 January 2027. A request for "next Wednesday" (13 January) is therefore a natural live test.
- Registration, CleanPod emails and posts should remain drafts for the organiser to send. The demo should not contact NEA or PHC.

### Gaps
- Whether NParks booking also applies to an NEA-registered clean-up was not confirmed. The two agencies should be asked.
- People's Association rules for residents' network events were not found. MOE-wide rules for school club events were not found.
- Live CleanPod stock, tide and weather feeds were not checked as data sources.
- Rules may change before judging, so recheck the NEA and PHC pages in the week of submission.

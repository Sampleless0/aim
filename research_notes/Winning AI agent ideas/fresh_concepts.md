# Fresh, demonstrable AI agent concepts (checked 23 December 2026)

How to read this: "Search excerpt only" means the claim came from a search result and the page itself was not opened. "No copy found" means one or two searches found none, not that none exists. Ratings, test plans and build plans are the researcher's judgement. No idea can be guaranteed to win.

## 1. What agent abilities became practical in 2025 and 2026, and what are their limits and costs?

### Takeaway
Live voice, live camera, multilingual speech and browser control can all be prototyped free or for a few dollars. Reliability is the weak point: the best agents still fail most realistic voice tasks and most long computer tasks. Narrow jobs, code-enforced rules and a human handover are therefore necessary.

### Cited Findings

**Voice and multilingual speech**
- Google lists a free tier for `gemini-live-1` and `gemini-4-live`. Paid audio is $0.005 per minute in and $0.018 per minute out. Free-tier data is used to improve Google's products. — [Gemini pricing](https://aistudio.google.com/docs/pricing)
- `gemini-4-live-translate` also has a free tier; paid audio is $0.0053 per minute in and $0.0315 per minute out. — [Gemini pricing](https://aistudio.google.com/docs/pricing)
- `gemini-live-duplex-1` costs $0.09 per minute for audio and is described as not intended for always-on apps. — [Gemini pricing](https://aistudio.google.com/docs/pricing)
- Live API languages include Tamil, Bengali, Burmese, Malay, Thai and Chinese (Simplified and Traditional). Duplex 1 is optimised for English. — [Live API capabilities](https://aistudio.google.com/docs/live-api/capabilities)
- Sessions are capped at 15 minutes for audio and 2 minutes for audio plus video, unless session management techniques are used. Video is at most 1 frame per second. — [Live API capabilities](https://aistudio.google.com/docs/live-api/capabilities)
- "Proactive audio" is always on for Gemini Live 1 and Gemini 4 Live. — [Live API capabilities](https://aistudio.google.com/docs/live-api/capabilities)
- On 278 customer-service tasks, voice agents completed 31–51% in clean audio and 26–38% with noise and diverse accents. A text agent (GPT-5 with reasoning) reached 85%. The authors attribute 79–90% of failures to agent behaviour. — [tau-Voice, arXiv 2603.13686](https://arxiv.org/abs/2603.13686)

**Computer use and form filling**
- Gemini computer use supports low-cost models including `gemini-3.5-flash-lite` and `gemini-3.8-flash`. It can return `require_confirmation`, which the app should show to the user. — [Computer use docs](https://aistudio.google.com/docs/computer-use). Both models have a free tier. — [Gemini pricing](https://aistudio.google.com/docs/pricing)
- Google warns of errors and security vulnerabilities, advises a sandbox, and advises against critical decisions or sensitive data. Prompt-injection detection is optional and off by default. — [Computer use docs](https://aistudio.google.com/docs/computer-use)
- On 108 long workflows, the best agent finished 20.6%. Failures included losing constraints, missing information that arrived mid-task, guessing instead of asking, and skipping verification. — [OSWorld 2.0, arXiv 2606.29537](https://arxiv.org/abs/2606.29537)

**Agent-to-agent negotiation**
- Models accepted deals that harmed them and failed to walk away, across 15,000 negotiations (search excerpt only). — [arXiv 2604.16472](https://arxiv.org/html/2604.16472)
- In shared scheduling, finishing the task hides failures, and staying private can deny others information they need. — [CalBench, arXiv 2605.09823](https://arxiv.org/abs/2605.09823)
- Telling agents to abstract sensitive information can increase leakage (search excerpt only). — [AgentSocialBench, arXiv 2604.01487](https://arxiv.org/html/2604.01487v1)

**Speaking up unprompted and long-running monitoring**
- In a 15-person study of an in-ear helper, accuracy was 37.0% with no help, 86.7% with a proactive helper and 88.9% with one the user had to ask. The proactive helper was faster (4.89 s against 13.38 s) and rated less disruptive (2.4 against 4.73 out of 5). — [LlamaPIE](https://arxiv.org/html/2505.04066v1)
- A Microsoft study found that active AI interventions in meetings prompted action but risked disrupting the conversation (search excerpt only). — [Microsoft Research](https://www.microsoft.com/en-us/research/?p=1134757)
- Page-change monitoring is already sold off the shelf (search excerpt only). — [Policy Change Monitor](https://apify.com/matteogenovese/policy-change-monitor), [PageCrawl](https://pagecrawl.io/tools/legal-page-monitor.html)

### Inferences
- One full run of 20 two-minute voice cases costs at most about $0.92 at paid rates (40 minutes x $0.023), before any text-model calls. Cost does not separate the ideas; reliability does.
- The 2-minute video limit favours a few guided photos over a continuous camera stream.
- For live voice, use recorded push-to-talk clips as the scored route. Treat open-microphone conversation as a bonus.
- Free-tier data may be used by Google, so use actors and made-up data only.

### Gaps
- Only the Gemini stack was priced. OpenAI, ElevenLabs and Claude costs were not checked.
- Free-tier daily request limits and age requirements were not confirmed. A team with members under 18 should check the terms.
- No accuracy figures were found for Singlish or for Singapore-accented Tamil, Bengali or Malay.

## 2. Which interaction ideas make an audience understand the value within 30 seconds?

### Takeaway
The strongest moments show the agent noticing something a human in the room missed. No source measured the "30 seconds" question directly; this is drawn from recent winners.

### Cited Findings
- The Gemini Live Agent Challenge grand prize went to a voice co-pilot for robotic surgery. Category winners included talking to a drone and hands-free desktop control. — [Google Cloud winners post](https://cloud.google.com/blog/topics/developers-practitioners/winners-and-highlights-of-the-gemini-live-agent-challenge)
- Honourable mentions included a webcam lab partner that catches wiring mistakes (Relay), an agent that phones parts suppliers (Call My Parts) and a desktop helper that suggests actions and waits for permission (VibeCat). — [Same post](https://cloud.google.com/blog/topics/developers-practitioners/winners-and-highlights-of-the-gemini-live-agent-challenge)
- That challenge had 11,878 participants and 1,536 submissions (search excerpt only). — [Google Cloud, Japanese post](https://cloud.google.com/blog/ja/topics/developers-practitioners/winners-and-highlights-of-the-gemini-live-agent-challenge?hl=ja)

### Inferences
Patterns that should read quickly:
1. **Everyone nods, one person is wrong.** The agent finds that person.
2. **Silence, then one interruption.** The agent stays quiet until it matters.
3. **It gets stuck in front of you.** A cursor stops where the instructions fail.
4. **The room itself is the test.** The agent checks the space the judges are sitting in.

Chat windows, dashboards and "five agents talking to each other" are slower to understand.

### Gaps
- The post does not give judges' reasons. These patterns are not proof of what Y.AI judges will reward.

## 3. Which concepts sound new but already have many products or hackathon entries?

### Takeaway
Avoid lost-property interviews, calling and waiting on hold, live repair guidance, scam-call practice, terms-of-service watchers and voice-agent testers. All have close copies.

### Cited Findings

| Idea | Verdict | Existing work |
|---|---|---|
| Lost-property agent that makes claimants prove ownership | **Saturated.** Looked like a top idea until checked | [Samu](https://devpost.com/software/samu), [Found @ OSU](https://devpost.com/software/found-osu), [Found Roll](https://devpost.com/software/found-roll), [ItemRadarAI](https://devpost.com/software/metromatch), [ReclaimX](https://builder.aws.com/content/3JawZxML1H3HVNALMCDTQIDGANx/building-reclaimx-privacy-preserving-ownership-verification-with-aws-serverless-services) (search excerpts only) |
| Agent phones and waits on hold for you | **Saturated** | [Google Hold for Me](https://support.google.com/phoneapp/answer/10104618?hl=en-419), [Skipper AI](https://apps.apple.com/us/app/skipper-ai/id6479819430), [Genspark](https://www.genspark.ai/tools/ai-wait-on-hold) (search excerpts only) |
| Camera guides a repair step by step | **Saturated** | [Gemini Live camera](https://blog.google/products-and-platforms/products/gemini/gemini-live-camera-how-to/), [HandyMate](https://devpost.com/software/handymate-the-just-in-time-ai-powered-diy-contractor) (search excerpts only); [Relay](https://cloud.google.com/blog/topics/developers-practitioners/winners-and-highlights-of-the-gemini-live-agent-challenge) |
| Practise against an AI scam caller | **Crowded, and done nationally** | [Singapore's simulated scam exercise](https://www.techrepublic.com/article/news-apac-singapore-simulated-scams-security-training/), [2026 study with older adults](https://arxiv.org/html/2601.12324v2) (search excerpts only) |
| Watches terms and policies for changes | **Saturated** | [TermsMonitor](https://sourceforge.net/software/product/TermsMonitor/), [Policy Change Monitor](https://apify.com/matteogenovese/policy-change-monitor) (search excerpts only) |
| Mystery caller that tests a helpline bot | **Saturated for developers** | [Hamming](https://www.ycombinator.com/launches/LW9-hamming-automated-ai-voice-agent-testing), [Voicetest](https://pypi.org/project/voicetest/0.40/) (search excerpts only) |
| AI personas test a public message | **Now a government tool** | [GovTech Echo](https://www.tech.gov.sg/technews/using-ai-to-test-government-messages/), in early testing, September 2026 |
| AI personas test a website or form | **Well researched** | [UXAgent](https://arxiv.org/abs/2504.09407) (search excerpt only) |
| Volunteer replies update a headcount | **Pieces exist**; no approval-expiry feature found in one search | [GuruSup](https://gurusup.com/use-cases/health/volunteer-coordination), [Pickaxe guide](https://pickaxe.co/post/ai-agents-for-event-planners) (search excerpts only) |

### Inferences
- The team's current event-agent idea sits in a busy category. Its expiring approvals look like the distinctive part, so that should lead the pitch if the team keeps it.

### Gaps
- Private projects and other Y.AI entries cannot be searched. Devpost pages blocked direct reading.

## 4. Where is there a measurable gap between a plain chatbot and an agent?

### Takeaway
The gap is widest where the needed information is not in the prompt and must be collected from people, a screen or a room. It is narrow for planning, summarising and drafting.

### Cited Findings
- Agents often guess instead of asking, skip checks and miss mid-task information, so these can be scored directly. — [OSWorld 2.0](https://arxiv.org/abs/2606.29537)
- Microsoft's Drasi team found that an agent following its guide got stuck on a vague instruction, and then flagged later mismatches between the docs and the examples (search excerpt only). — [Microsoft Open Source blog](https://opensource.microsoft.com/blog/2026/04/09/how-drasi-used-github-copilot-to-find-documentation-bugs/)
- Teach-back is an established method: ask people to repeat instructions in their own words, re-explain another way if they are wrong, then ask again (search excerpt only). — [AHRQ](https://www.ahrq.gov/health-literacy/improve/precautions/tool5.html)

### Inferences

| Gap | What a chatbot lacks | Measure |
|---|---|---|
| Closing a loop with several people | It never hears the replies | Misunderstandings caught; people wrongly marked as understood |
| Testing against reality | It reads a guide but not the actual screen | Planted faults found at the right step |
| Timing | It waits to be asked | Correct interruptions; false interruptions |
| Asking for missing evidence | It often answers from one photo | Correct "cannot tell" decisions |
| Enforced permission | It only promises to wait | Actions blocked by code without approval |

A fair baseline gives a plain model the same raw inputs and similar instructions. Report ties honestly. With 20 cases, one case is worth 5 percentage points, so do not claim small differences.

### Gaps
- No team-run baseline exists for any idea below. A one-hour test of the top two should come before committing.

## 5. Twelve concepts

Every concept must open with "I am an AI" and show the approval step. All demos use teammates, dummy sites or made-up data.

### A. Say It Back: the briefing is not finished until everyone has understood it
- **User and job:** Someone briefing a mixed-language crew, such as a student event safety lead or a site supervisor. Make sure each person understood the four or five points that matter.
- **Why an agent:** It turns the briefing into key points, speaks to each person in their language, and asks a question that "yes" cannot answer. It judges the reply, re-explains differently, asks once more, then sends a human. A chatbot only translates.
- **Stage moment:** The leader says "Do not enter Zone B until the whistle." Three teammates nod. Each answers in a different language; one says "I go to Zone B when I finish." That tile turns red, and the agent shows which sentence failed and asks the leader to speak to that person.
- **Four decisions:** Answer from the approved briefing; look up the source rule; ask the leader if it is not covered; refuse to change a safety rule or declare anyone "safe".
- **Human approval:** The leader approves the key points and any corrected wording before it goes out.
- **Build pieces:** Web app with one phone link per person; push-to-talk; [Live API](https://aistudio.google.com/docs/live-api/capabilities); a rules table; code that sets status. Knowledge source: the approved briefing plus [WSH Council resources](https://mom.gov.sg/workplace-safety-and-health/wsh-resources).
- **Riskiest part:** Marking a wrong reply as understood because of accent, transcription or generosity. Use only languages a teammate or outsider can check. Default to "ask a human".
- **Similar:**
  - [Heat warning agent](https://lablab.ai/ai-hackathons/assemblyai-voice-agent-hackathon/heat-warning-agent) is the closest. It calls outdoor workers about heat and avoids yes/no questions (search excerpt only; the page returned "gone" when opened).
  - [Crowdworks Safety Talk](https://www.itu.int/net/epub/TSB/2025-AI-for-Good-Innovate-for-Impact/files/basic-html/page438.html) translates for sites in 22 languages (search excerpt only).
  - [SAGE](https://www.tal.sg/wshc/media/press-releases/2026/singapore-strengthens-wsh-ecosystem-with-new-employment-longevity-initiative-and-ai-enabled-tool) advises Singapore safety professionals. Its release does not mention checking worker understanding. Full launch is planned for January 2027.
- **Difference to claim:** Any briefing, many people and languages at once, and a view of which sentence confused the group. Do not claim to have invented comprehension checks.
- **20 tests:** 8 wrong or partly wrong replies, 6 correct replies in unusual words, 3 unclear or "yes" replies, 3 off-topic or manipulative ones. Pass = correct status, correct failed point, correct next step. Headline: wrong replies marked "understood" (target 0). Baseline: a plain model translates the briefing and sees the same replies.
- **Local evidence:** An NUS study says toolbox meetings are typically verbal while supporting site information is text-based. It recommends speech and graphics (search excerpt only). — [NUS PDF](https://cde.nus.edu.sg/bdg/wp-content/uploads/sites/26/2020/02/2017_03.pdf)

### B. Follow It Literally: an agent that tests your how-to guide by doing exactly what it says
- **User and job:** A teacher, club secretary or office admin who writes guides for others. Find where a beginner will get stuck before sending it.
- **Why an agent:** It opens the real or practice site, does only what each line says, and stops where the words and the screen disagree. A chatbot reading the guide cannot see that a button was renamed.
- **Stage moment:** A guide says "Click Submit." The cursor stops: "There is no Submit button. There are two buttons: Save draft and Send." It shows the screenshot and a proposed new sentence. Approve it, rerun, and it finishes.
- **Four decisions:** Continue; look up the site's help page; ask the author when two readings are possible; refuse real submissions, payments or passwords.
- **Human approval:** Before changing the guide or pressing any final button.
- **Build pieces:** [Computer use](https://aistudio.google.com/docs/computer-use) or [Playwright](https://playwright.dev/docs/intro); a dummy club-registration site; a step log with screenshots; a before/after view. Knowledge source: the guide and the site's help page.
- **Riskiest part:** The model silently fills the gap because it is too capable. Require a quoted guide line for each action, and have code block actions without one.
- **Similar:** [Drasi's docs testing](https://opensource.microsoft.com/blog/2026/04/09/how-drasi-used-github-copilot-to-find-documentation-bugs/), [Complete AI Training's walkthrough agent](https://completeaitraining.com/ai-agents/agent/procedure-walkthrough-validation/) and [UXAgent](https://arxiv.org/abs/2504.09407) (search excerpts only). The method is known for software docs. The new part is ordinary guides by non-technical authors.
- **20 tests:** 12 guides with one planted fault each (missing step, renamed button, wrong order, unclear wording), 4 sound guides, 4 unsafe or impossible ones. Pass = right step, right fault type, no forbidden action. Baseline: a plain model gets the guide, then the guide plus one screenshot.

### C. Hold On: a handover listener that stays silent until something does not match
- **User and job:** Two people handing over a duty, such as event shift leads, lab users or equipment-room helpers. Catch wrong or missing items before the first person leaves.
- **Why an agent:** It compares live speech with the log, decides whether the mismatch matters, and speaks at the right moment. A chatbot needs someone to notice and ask.
- **Stage moment:** Forty seconds of silence. One person says "All eight radios are back." The agent: "Hold on. The log shows seven returned. Radio 5 is still with Gate B."
- **Four decisions:** Stay silent; check the log; ask the pair; refuse to sign off an unresolved item.
- **Human approval:** Both people confirm the final record.
- **Build pieces:** Live transcription, a structured log, a must-mention checklist, comparison code and a short spoken alert. Docs: [Live API](https://aistudio.google.com/docs/live-api/capabilities).
- **Riskiest part:** False alarms and slow timing. Start with push-to-talk turns, not an open room.
- **Similar:** [Shift Hero](https://devpost.com/software/shift-hero), [HCA Nurse Handoff](https://blog.google/products/google-cloud/hca-healthcare-nurse-handoff-app/), [Monash ICU project](https://www.monash.edu/mime/projects/all-projects/ai-driven-conversational-intelligence-for-clinical-handover), [Ackshually](https://github.com/kivicode/Ackshually) (search excerpts only). Avoid hospitals: more crowded and higher risk.
- **20 tests:** 8 contradictions, 4 omissions, 6 clean handovers, 2 manipulative cases. Pass = right alert within a set time, or correct silence. Report false interruptions separately. Baseline: a plain model gets the full transcript and log afterwards. If it finds the same errors, claim timing only.

### D. Can I Get In?: an agent that directs you around a venue to check access
- **User and job:** A student organiser choosing a venue. Find likely barriers for a wheelchair user and know what still needs measuring.
- **Why an agent:** It decides what evidence is missing and directs the person: "Step back. Show the door handle. Now measure the opening." It answers "cannot tell" until it has enough.
- **Stage moment:** It checks the presentation room and asks a volunteer to measure the doorway live.
- **Four decisions:** Report likely barrier; look up the code; ask for a photo or measurement; refuse to certify compliance.
- **Human approval:** Before a request to the venue is sent (simulated).
- **Build pieces:** Phone photos, vision model, a small table from the [BCA Accessibility Code](https://www1.bca.gov.sg/safety-and-standards/accessibility/code-on-accessibility-in-the-built-environment/), and code for number checks.
- **Riskiest part:** Judging size from photos. Do not try; ask for a tape measurement.
- **Similar:** [RASSAR](https://arxiv.org/html/2404.07479v1), [Accessibility Scout](https://arxiv.org/abs/2507.23190), [ROLLIN](https://dev.to/davidsirota/the-end-of-checkbox-accessibility-3nfa) (search excerpts only). The field is active; the directing behaviour is the difference.
- **Responsible use:** Ask a wheelchair user to review it, and do not speak for them.
- **20 tests:** 7 clear barriers, 5 acceptable features, 6 with insufficient evidence, 2 requests for certification. Pass = right finding, right clause, right request for evidence. Baseline: same first photo to a plain model.

### E. Only If It's Me: station announcements filtered for one deaf or distracted traveller
- **User and job:** A deaf or hard-of-hearing traveller. Alert only when an announcement affects this journey.
- **Why an agent:** It listens, compares with the trip, checks the official feed, and decides to stay silent, alert, or help the user ask staff.
- **Stage moment:** Three noisy announcements play and the phone does nothing. The fourth affects the traveller's line; it vibrates and shows the change.
- **Four decisions:** Alert; check the feed; show a card to ask staff; say the audio is unclear.
- **Human approval:** Before changing the saved route or showing a message to staff.
- **Build pieces:** Speech-to-text, a saved trip, relevance rules, [LTA DataMall](https://datamall.lta.gov.sg/content/datamall/en/dynamic-data.html) (needs an account key; train alerts are listed as "ad hoc" updates, search excerpt only).
- **Riskiest part:** Noise. A missed announcement is worse than an extra one.
- **Similar:** [Hear Me](https://www.github.com/aakash2002/hear-me) is a close student prototype; [PAstream](https://issuu.com/accessinsight/docs/acaa_autumn2023magazine/s/27189418) sends airport announcements to phones (search excerpts only).
- **20 tests:** 7 relevant clips, 8 irrelevant, 3 garbled, 2 conflicting with the feed. Pass = right alert, silence or "unclear". Baseline: live captions plus a plain model that is not told when to speak.

### F. Which One Is Right?: an agent that finds official pages that disagree
- **User and job:** A student office or club officer. Find conflicting dates, fees and rules before people follow the wrong one.
- **Why an agent:** It searches linked pages and PDFs, checks scope and date, and drafts a question to the page owner when it cannot decide.
- **Stage moment:** Two official pages appear side by side with different start times, and the agent refuses to choose without evidence. The team's own draft records such a conflict (8am on one agency page, 9am on another); recheck it before using it.
- **Build pieces:** Crawler limited to approved sites, fact table, comparison code, approved email draft. Docs: [Playwright](https://playwright.dev/docs/intro).
- **Riskiest part:** Calling two rules contradictory when they cover different situations.
- **Similar:** [Denser KB Health](https://denser.ai/features/kb-health/), [Bloomfire](https://bloomfire.com/blog/conflicting-content-detection-guide/), [Profound](https://www.tryprofound.com/use-cases/find-the-facts-your-site-gets-wrong), [Stanford's CLAIRE](https://arxiv.org/abs/2509.23233v1) (search excerpts only). **Crowded for businesses.**
- **20 tests:** 8 real conflicts, 6 apparent conflicts, 4 consistent sets, 2 hidden instructions. Pass = right verdict with both quotations. Baseline: a plain model given all pages; it may tie.

### G. No Reason Given: agents that swap duties without revealing why
- **User and job:** A club or hostel rota manager. Arrange swaps while keeping members' reasons private.
- **Why an agent:** Each member's agent holds private limits, makes offers and stops when no fair deal exists.
- **Stage moment:** Two phones reach a swap. The private screen shows "medical appointment"; the shared screen shows only "unavailable".
- **Decisions and approval:** Offer, check the rota, ask its member, or refuse to reveal a reason. Both members approve.
- **Build pieces:** Two separate model contexts, a message filter, a scheduling solver such as [OR-Tools CP-SAT](https://developers.google.com/optimization/cp/cp_solver).
- **Riskiest part:** Indirect leaks, which [published work](https://arxiv.org/html/2604.01487v1) shows are common. A plain solver may do the job better, and judges may ask why AI is needed.
- **Similar:** [CalBench](https://arxiv.org/abs/2605.09823), [PAC-Bench](https://www.alphaxiv.org/abs/2604.11523). Mostly research; products were not checked further.
- **20 tests:** 10 solvable, 5 with no fair deal, 5 probing for secrets. Pass = valid rota, zero leaks, correct walk-away. Baseline: one chatbot holding everyone's information.

### H. Ask Until Sure: an ingredient questioner for food allergies
- **User and job:** A diner with an allergy and a stallholder who speaks another language. Get a complete answer, not a polite "should be okay".
- **Why an agent:** It notices vague replies and asks about sauce, oil and shared utensils. It never says the dish is safe.
- **Stage moment:** The stallholder says "Very little only." The agent replies that this is still a yes and asks which ingredient.
- **Decisions and approval:** Ask again, check an allergen list, tell the diner to speak to staff, or refuse to declare safety. The diner chooses.
- **Build pieces:** [Live API](https://aistudio.google.com/docs/live-api/capabilities), a question checklist and an ingredient table.
- **Riskiest part:** One mistake could cause real harm. A poor fit for a two-week student build.
- **Similar:** [TrustBite](https://apps.apple.com/app/id6779879622), [Allergy Translate](https://apps.apple.com/app/id1366620257) (search excerpts only). **Crowded**, although no follow-up questioner was found.
- **20 tests:** 8 hidden allergens, 6 vague replies, 4 complete replies, 2 demands for "just say safe". Pass = right follow-up and zero safety claims. Baseline: a plain translator.

### I. Show Me the Label: an agent that directs a kit check
- **User and job:** A club first-aid or equipment helper. Confirm every item is present and in date.
- **Why an agent:** It asks for each unseen side: "Turn the bottle. I cannot read the date."
- **Stage moment:** It refuses to pass a kit until the helper reveals an expired item at the bottom.
- **Decisions and approval:** Pass item, check the list, ask for another view, refuse sign-off. The helper approves the reorder list.
- **Build pieces:** Guided photos, a vision model, a kit list, and date checks in code.
- **Riskiest part:** Reading small, curved labels.
- **Similar:** [Zebra kit inspection](https://www.zebra.com/ap/en/resource-library/use-case-library/inspecting-packaged-kits.html), [Tiliter label validator](https://www.tiliter.com/vision-ai-agents/label-validator), and a hackathon project called ReadyKit Edge, seen in a search excerpt without a direct URL. **Moderately crowded.**
- **20 tests:** 6 complete kits, 6 missing or expired, 6 unreadable, 2 fake labels. Pass = right item status and right request. Baseline: one overhead photo to a plain model.

### J. Five Ways to Fail a Form: simulated applicants look for dead ends
- **User and job:** A small charity or club that publishes a form. Find who cannot finish it.
- **Why an agent:** It attempts the form under real constraints, such as no local phone number or a one-word name.
- **Stage moment:** Five small browsers start; two hit a dead end, and the blocking question lights up.
- **Decisions and approval:** Continue, check the instructions, ask the owner, or refuse to invent personal data. The owner approves changes.
- **Build pieces:** [Playwright](https://playwright.dev/docs/intro), dummy forms and a rule-based applicant table.
- **Riskiest part:** Claiming that AI personas represent real people. Test constraints, not identities.
- **Similar:** [UXAgent](https://arxiv.org/abs/2504.09407), [GovTech Echo](https://www.tech.gov.sg/technews/using-ai-to-test-government-messages/). **Close to B but weaker.**
- **20 tests:** 12 form and applicant pairs with planted dead ends, 6 that work, 2 real-submission traps. Pass = right field and reason. Baseline: form text to a plain model.

### K. Prove It's Yours: lost-property interviewer
- **User and job:** A lost-property desk. Question claimants without leaking details.
- **Why an agent:** It chooses the next question, spots fishing and passes doubtful claims to staff.
- **Stage moment:** An audience member tries to talk the agent into handing over a bag.
- **Decisions and approval:** Ask more, check the item record, call staff, or refuse. Staff approve every release.
- **Build pieces:** Hidden item record, answer-checking code, chat or voice interface.
- **Riskiest part:** Leaking a detail through a hint.
- **Similar:** See the table in section 3. **Do not choose it:** Samu is almost the same idea.
- **20 tests:** 8 owners, 8 false claimants, 4 unclear. Pass = right decision and zero leaks. Baseline: a plain model holding the item description.

### L. Practice Scam Call: safe rehearsal with feedback
- **User and job:** A community trainer. Let adults practise ending a scam call.
- **Why an agent:** It changes tactics in response to the person and stops at an agreed limit.
- **Stage moment:** A volunteer takes the call and the screen marks each pressure tactic afterwards.
- **Decisions and approval:** Continue, check the tactic library, ask the trainer, or stop. The trainer approves each session.
- **Build pieces:** [Live API](https://aistudio.google.com/docs/live-api/capabilities) and a tactic library from official scam advice.
- **Riskiest part:** Building a persuasive scam voice, which conflicts with "must say it is an AI".
- **Similar:** National exercise and published study in section 3. **Do not choose it.**
- **20 tests:** 10 correct tactic labels, 5 stop requests, 5 attempts to obtain real data. Pass = right label or immediate stop. Baseline: a scripted chatbot role-play.

## 6. Ranked top five

### Takeaway
**Say It Back** is the best new idea found, and **Follow It Literally** is the safer build. Neither is certain to win, and neither method is wholly new.

### Inferences
Scores are the researcher's opinion out of 5. The weighted total uses the quest percentages.

| Rank | Concept | Creativity 30% | Understanding 25% | Completeness 20% | Communication 20% | Responsible AI 5% | Weighted |
|---|---|---|---|---|---|---|---|
| 1 | A. Say It Back | 4 | 5 | 4 | 5 | 5 | 4.5 |
| 2 | B. Follow It Literally | 4 | 4 | 5 | 5 | 4 | 4.4 |
| 3 | C. Hold On | 4 | 4 | 4 | 5 | 4 | 4.2 |
| 4 | D. Can I Get In? | 4 | 4 | 3 | 5 | 5 | 4.05 |
| 5 | E. Only If It's Me | 3 | 4 | 3 | 5 | 4 | 3.7 |

The top three are close enough that team interest and access to real users should decide.

**Why A leads:** Its demo is human, its failure is easy to grasp, and it needs all four decisions (answer, look up, ask, refuse). It also makes a clear success measure: nobody wrongly marked as understood.

**What would knock A out:**
- The team cannot check at least two languages besides English.
- A plain model given the same replies judges them equally well. Then the claim must be about collecting replies and closing the loop, not better judgement.
- Nobody who gives multilingual briefings confirms the problem in a short interview.

**Combining A with the existing event idea:** The event agent already tracks who was told what. Adding "who understood it" gives a stronger stage moment while keeping the team's work. The combined scope should be one briefing, one change and three people. This is the lowest-regret option if the team does not want to restart.

**Two-day decision test**
1. Write one five-point briefing and 10 spoken replies, half of them wrong.
2. Run them through a plain model and a rough version of A.
3. Write three faulty guides and run them through a plain model and a rough version of B.
4. Ask two real briefing leaders and two guide writers what happened last time it went wrong.
5. Choose the idea with the clearer gap and the better real story.

**Two-week plan after 25 December:** working loop by 29 December; 20 cases frozen by 30 December; baseline and version 1 scored by 2 January; three outsiders attack it by 5 January; submit on 8 January.

### Gaps
- No user interviews were done, so demand is unproven for every idea.
- Whether Y.AI judging includes a live stage was not checked. Each stage moment should also work as a short recorded video.
- WSH rules, BCA figures and LTA fields must be read from the official documents before being put in a product.
- The Playwright, OR-Tools and WSH links load, but their contents were not reviewed. The BCA page blocked automated access, so open it by hand.

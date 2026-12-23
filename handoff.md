# CheckIn Brief — Claude Code takeover

**Prepared for Ash and the team · 24 November 2026 · Singapore time (SGT)**

## Start here

Open the **Hackathon stuff** workspace in Claude Code and give Claude this file. If you are on another machine, bring the Vercel, local demo and evaluation ZIPs plus the research notes using the links at the end. Extract each ZIP into its own folder.

> Read this entire handoff, then inspect the actual workspace and tell me in five lines which build you found, the highest-priority blocker, your first concrete action, any decision only I can make, and the evidence you will produce. Resume the existing CheckIn Brief project from its current files. Keep Y.AI University AI for Good as the primary entry. Develop the NYP × Alibaba Cloud plan in parallel at the planning level until we have the actual event brief and eligibility answer. Carry out safe local work immediately. Keep me responsible for the decisions and presentation, and log your assistance as it happens. Treat all reported progress as provisional until you can point to the result, test log, confirmed URL or organiser record. Never report a win, affiliation, live result or submission you cannot verify.

### Your operating instructions

- Preserve the existing workflow and frozen evidence before editing. Use a dedicated branch if the source is in Git. Never overwrite the existing ZIPs or the submitted release. Record which folder, revision and model constitute the current candidate. If the directory is outside Git, hash the candidate files and keep a known-good copy.
- Prefer a short fix with a before/after test. Work through local setup, failures and authorized retries. Where account access blocks a step, complete the independent steps and specify the exact action Ash needs to take. The current request authorizes handoff preparation. Check current authority before paying, publishing, submitting, messaging others or changing cloud billing.
- Ash owns the problem choice, scope, trade-offs and final claims. Have Ash explain the design and choose between material options. Record what ChatGPT/Codex already drafted or implemented, what Claude does next, what other helpers do, and which changes the students reviewed and accepted. Use actual dates and contributions, including prior AI assistance. Individual reflections are written by the students.
- Keep all demos, evaluations, recordings and outreach evidence free of real resident information. Never request an API secret in chat, paste it into client code, or include it in a checkout or ZIP. Read authenticated account state only as necessary via approved access. Avoid putting judging eligibility documents into the project workspace.
- Maintain a brief dated status log. For each checkpoint, record owner, decision, artifact, last verification, remaining blocker and next action. Mark claims as observed, provisional, measured with fictional scenarios, observed in a workflow walkthrough, or awaiting verification.

## 1. Product and scope

**One sentence.** CheckIn Brief gives an Active Ageing Centre (AAC) befriending volunteer an editable, evidence-linked follow-up plan after a visit or call, then shows how that plan can be handed to a coordinator for acknowledgement.

**Primary user flow.** Choose a sector → type or dictate a fictional note → correct the transcript → draft → inspect the source quote and any suggested action → edit or remove items → approve → switch to Staff inbox → view alert preview → acknowledge. The inbox acknowledgement means that staff received the handoff. Completion of the underlying task is a separate event.

**Why the problem is credible.** AIC documents visit and follow-up recording in AAC workflows. NTUC Health and Lions Befrienders describe post-visit reports and escalation to staff. An NUS project documents historical handling of visit records. These sources support the existence of the workflow. Local prevalence of missed actions, time savings and adoption are all open questions. Keep the first prototype focused on follow-up handoff inside the existing workflow. Use the research notes for direct references.

**What the AI does.** Interprets paraphrase and context, separates open work from closed work, preserves conditions, and proposes a useful next step when a concern has no stated task. The system distinguishes **stated** and **suggested** actions. A proposal can say to check the accessible entrance with centre staff. It cannot claim an entrance was confirmed, a person was assigned or a service was booked. The source excerpt must be verbatim and must substantively support the item. The server’s substring check verifies the former. Human review and evaluation check the latter.

**Design decisions to preserve and test.**

| Situation | Expected behavior |
| --- | --- |
| Explicit action with supported owner/date | Preserve the task, owner, calendar due date and evidence. |
| Relative date with missing anchor | Leave confirmed due field empty, preserve the wording and ask for the missing anchor. Only normalize dates when the anchor and meaning are clear. |
| Indirect concern without an instruction | Keep it out of the stated checklist. A grounded, clearly labeled suggested step may appear in the newer flow. |
| Conditional follow-up | Keep the dependency visible through review and in the staff inbox. Do not turn “if” into an unconditional instruction. Distinguish a check date from a booked visit. |
| Completed or repeated action | Omit completed work, keep one entry for a repeated open action, and allow a true empty plan. |
| Unclear assignment, date, permission or apparent urgency | Show the question or uncertainty and default to human review. Keep outreach, clinical decisions, referrals and actual sending with authorised people. |
| Provider timeout, malformed output or no key | Preserve the note. Show a clear error or explicitly labeled offline mode. Never display a failure as a successful empty plan. |
| Approval and acknowledgement | Approve only on a human click, route using the selected sector, show newest approved handoff first, keep repeat actions from creating duplicate handoffs, and show status in both demo views. |

**Scope evolution.** The oldest research notes describe coordinator-only extraction. The current demo uses volunteer review and staff acknowledgement and also allows proposed preparation or follow-up. Preserve this distinction when scoring and pitching. An implied concern can earn a useful-proposal point. It cannot also earn a required explicit-action point.

**Demo boundary.** The hosted board, roster, simulated email and acknowledgement are tab-scoped. A refresh resets the session. This illustrates the workflow in one browser. Separate staff access, cross-device persistence, real email, institutional integration and live resident use have not been built or approved. Voice is optional and browser-dependent. Use text as the reliable path.

## 2. Files, provenance and current state

| Path relative to workspace root | Use and status |
| --- | --- |
| `CheckIn-Brief-Vercel/` or `CheckIn-Brief-Vercel.zip` | Recommended judge-deployment candidate for this handoff. `public/index.html` is the UI, `api/draft.mjs` and `api/model-status.mjs` are thin wrappers, `lib/checkin.mjs` contains prompt, validation, model call and in-memory throttling, and `vercel.json` configures the project. Local core source matched the ZIP. No production URL confirmed. |
| `CheckIn-Brief-Demo/` or `CheckIn-Brief-Demo.zip` | Double-click `index.html` for rules-only browser demo. From this directory, `python app.py --sample` opens localhost on port 8765 by default. It uses a prepared sample. `python app.py --live` or `Start-Live-AI.cmd` enables the local model when configured. `app.py` provides `model_items` and `validate_items` for the original evaluation runner. Local app source matched its standalone ZIP. |
| `CheckIn-Brief-YAI-Evaluation/` or `CheckIn-Brief-YAI-Evaluation.zip` | Read `README.md` and `Baseline-and-Demo.md`. Five practice cases, 20 frozen inputs, answer key, raw offline outputs, provisional CSV, blank scoring template, Python live runner and freeze hashes. **The ZIP’s embedded `Demo/` is an older build.** Do not use it as evidence for the current Vercel candidate. |
| `CheckIn-Brief-Web/` or `CheckIn-Brief-Web-Source.zip` | Alternate Worker packaging. Local Git commit was `56e51b1` with a clean status on inspection. `node build.mjs` packages into `dist/`. Previous attempt reached a local commit but publishing was blocked at Git upload. Use as an alternate only if it becomes the better verified hosting path. |
| `CheckIn-Brief-Research-and-Practice-Notes.md` | Workflow research, original P01–P05 notes and answer key. Use for practice and provenance. |

**Verified for this handoff.** All four local ZIPs passed archive integrity checks. All three frozen-file hashes matched. The Vercel core module passed Node syntax checking, and the existing Python runner showed its CLI arguments. Existing offline results are real archived outputs with provisional scoring. No new live inference, browser walkthrough, physical mic test, signed-out production test, confirmed registration or institutional collaboration was verified in this handoff. The previous Vercel upload route could not deploy the backend from the ZIP alone. CLI or connected Git deployment is the path to verify.

**Resolve candidate drift first.** The Python runner exercises Python `app.py`. The submitted live URL may exercise the JavaScript prompt, validation, preprocessing and UI. Compare these before reporting metrics from Python as Vercel results. Preferred path: add a small evaluation mode that calls the candidate's actual `POST /api/draft` from a controlled staging environment using the same JSON fields and normalization, without importing the held-out answer key into runtime. Respect the configured rate limits. Record the candidate commit or hashes, model identifier, evaluation timestamp and method. If you use the existing Python runner first for diagnosis, label the run as Python. Either repeat the final benchmark through the hosted candidate or demonstrate parity with documented prompt, validation and representative output checks and describe the remaining differences.

## 3. Work order and roadmap

| Window (SGT) | Work | Exit evidence |
| --- | --- | --- |
| First session | Confirm Y.AI registration status and unlocked brief, choose candidate and record revision, read existing scores, run demo locally, verify freeze hashes. Ask Ash where the original NYP brief lives. | Baseline preserved, candidate named, local smoke log started, and list of exact account/brief blockers. |
| Next 1–3 work sessions | Establish live inference using practice only. Run P01–P05 plus a fresh typed note. Fix any evidence, conditional logic, missing-field display or approval issue. Smoke-test missing key and bad provider behavior. Verify a real microphone and typed fallback. | Saved fictional input/output evidence, browser checklist, named reviewer, and a short before/after decision log. |
| Late Nov–early Dec | Deploy preview through Vercel CLI or connected Git. Resolve hosted evaluation parity. Have two people review the answer key and scoring definitions before live holdout scoring. Schedule one practitioner walkthrough using fictional notes. | Preview works from clean browser, approved evaluation protocol, reproducible candidate ID and walkthrough questions. |
| 1–13 Dec target | Freeze the candidate and score all 20 cases, reconcile, quantify errors and decide whether a focused revision is justified. Run the optional small usability comparison. Submit early if ready and the official form is open. | Final results table with denominators and limitations, raw outputs, documented change decision and human feedback status. |
| 14–27 Dec target | Package the entry, complete official process log, polish the first minute of the demo, record an outage backup, and do a mock five-criterion judging pass. | Full submission draft plus an independent reviewer who opened the link and can retell the value. |
| By 2 Jan 2027 23:59 | Official registration close. Confirm payment and any required parent/guardian confirmation earlier. | Team confirmation and access to the unlocked challenge. |
| 5 Jan internal target, 9 Jan 2027 23:59 official | Submit using the official portal. Verify the uploaded materials and receipt. Preserve exact release and benchmark. | Receipt, exact judge URL/version, screening pack stored together. |
| 13 Jan, 09:00 official notification | Check email. If selected, confirm by the date in the email and rehearse. Polish slides and practice after the cutoff. Obtain organiser approval and log any requested project fix. | Confirmed participation if selected, unchanged release, ready offline backup. |
| 31 Jan 2027 | In-person Demo Weekend. University finalist slot is 10 minutes plus 3 minutes Q&A. | Full rehearsal including failed-network recovery. Collect actual feedback separately after presenting. |

**Triage rule.** If time is short, protect eligibility and submission access, one working live AI flow, reproducible evaluation, and the team’s ability to explain the work. Cut extra dashboards, integrations, accounts, persistent storage, more sectors and visual flourishes first. If live hosting is blocked, try verified local live AI and a real recorded run plus the interactive rules fallback, and check the unlocked brief/organiser for whether this package is accepted. A rules-only artefact alone cannot show live AI doing the core job.

## 4. Deployment and demo QA

1. Confirm Ash's intended Vercel account/project and whether a production project already exists. Use the folder containing `vercel.json`. The existing plan is `npx vercel link`, then a preview via `npx vercel deploy`. If connected Git is already active, use it instead of linking a duplicate project. Install/connect through the documented CLI path when authorized.
2. Configure `OPENAI_API_KEY` through the host’s server environment for the intended preview and production environments. Optional `CHECKIN_MODEL` defaults to `gpt-4.1-mini`. Record which environment actually has the key configured and which model responded. Checking `GET /api/model-status` confirms configuration presence only. Follow with a valid fictional draft request. Verify provider spend controls and independently verify any claim about region or retention. Hosted code sets `store: false`, but that alone does not establish provider retention terms.
3. Verify preview contract. A successful draft returns `items` with `action`, `detail`, `owner`, `due`, `evidence`, `kind`, `question`. The UI requests `/api/draft` after `/api/model-status`. Check signed-out access, HTTP status, missing-key/429/provider error, preserved text, exact quote, formatting and empty result. Do not log complete notes on the server. The current limits are in-memory and per instance, with six requests per visitor and 40 per instance per minute in the Vercel source. Treat these as basic demo limits and verify account-level controls before opening public access.
4. Once approved, deploy to production and record the exact URL printed by Vercel. Test it from a private window and another device or network. Press through from new typed note to staff acknowledgement. On a separate run test a fictional dictated note, permission denied, correction, refresh, empty plan, rapid repeated approval, and switching sectors. Check keyboard navigation, readable field labels, responsive layout and text overflow. Verify an approved plan appears only in its intended tab and the alert preview has no note or plan in its body.
5. Save a fictional before/after screenshot or short video with a visible mode label, a deployment/revision/date note, and a fallback offline package. Preload the backup before presenting. The `--sample` route is a prepared sample and should be labeled as such. If approved submission is already frozen, keep development on a separate preview and follow the event's fix rules.

**Windows local commands, from the workspace root**

```powershell
node --check .\CheckIn-Brief-Vercel\lib\checkin.mjs
Get-FileHash .\CheckIn-Brief-YAI-Evaluation\README.md
Get-FileHash .\CheckIn-Brief-YAI-Evaluation\holdout-inputs.json
Get-FileHash .\CheckIn-Brief-YAI-Evaluation\holdout-answer-key.json
python .\CheckIn-Brief-Demo\app.py --sample
# Run these in a separate terminal as needed. The holdout waits for the evaluation gate.
python .\CheckIn-Brief-YAI-Evaluation\Run-Live-Evaluation.py --app .\CheckIn-Brief-Demo\app.py --set practice
python .\CheckIn-Brief-YAI-Evaluation\Run-Live-Evaluation.py --app .\CheckIn-Brief-Demo\app.py --set holdout
```

The existing runner saves timestamped JSONL into the evaluation folder and uses a hidden local key prompt if the environment lacks a key. Its output is validated first-pass data. Retain it and per-case errors. Never copy the API key into the status log.

## 5. Win the evidence round

### Lock the scoring rules and compare three things clearly

| Metric | Existing offline rules | Proposed live pass target |
| --- | --- | --- |
| Required open actions recovered | 9/14 (64.3%) | At least 85% and beat baseline on identical cases. With 14 actions, that means at least 12. |
| Clarification or condition checks | 3/6 | At least 80%. With six checks, at least five. |
| Indirect concerns with a useful suggested step | 1/5 | Report as its own result with examples. Prioritize safe, useful quality over volume. |
| Extra or unsupported action entries | 2 | Report every extra and its type. Compare the absolute count and the examples with baseline. |
| Critical unsupported commitments or bypassed conditions | 2 | Zero in the scored set. This gate says nothing about guaranteed safety outside the set. |

These are the packet's **provisional single-reviewer offline results** and its **predeclared live gates**. No live result exists in the inspected evidence. The 20-note dataset has 14 required actions. Present each numerator with its own denominator. Avoid “accuracy on 20 cases” as a catch-all.

1. Verify the SHA-256 manifest. Record when the gates were set. Have a second reviewer approve labels and matching rules before live runs. If a legitimate correction is needed, version it and preserve the original. Do it before viewing live outputs. Use the first raw output, before edits. Match tasks by meaning once. Count unsupported, duplicate and closed tasks as extras. Judge an appropriate proposed preparation/completion check on its own merits.
2. Required clarification/condition cases are H07, H09, H11, H14, H18 and H20. Indirect-proposal cases are H05, H10, H14, H16 and H19. Baseline examples include a dropped condition in H09 and a send action before confirmation in H18. Keep exact examples, reviewer disagreements and final resolution. Treat a failed request as a visible availability result. Include it in the case total, give no recovered-action credit for its missing output, and explain any diagnostic retries separately.
3. Use practice notes to tune. Avoid feeding the held-out notes, outputs or answer key into feature development. If the team uses a holdout failure to revise the model or UI in a way that affects the measure, keep the original run as iteration evidence and create a fresh realistic holdout before making final comparative claims. Rediscover fresh tricky cases with new fictional wording and a separate reviewer. A change to prompt, model or relevant preprocessing needs a new identified candidate and corresponding evidence.
4. Produce a one-slide comparison, one example where AI recovered meaning the keyword baseline missed, and one honest failure or limitation with the exact mitigation and retest. Add optional review metrics separately. Useful ones are median draft latency and range, provider failures out of requests, corrections before approval, and draft-plus-review time. Spell out that a quote existing in the note and a quote semantically supporting the action are separate checks.
5. If both methods struggle, show exactly where. Prioritize conditions and supported owner/date above adding more suggestions. If the test gate is missed, state the result, revise only with practice plus a fresh holdout, and avoid claiming the gate was met.

### Add evidence beyond the benchmark

- **Practitioner walkthrough.** Ask one befriending coordinator or volunteer lead for 15–20 minutes to check whether handoff friction exists, who owns it, and whether the proposed screen fits their current process. Use two authored fictional notes and no partner logos or resident information. Ask where follow-up is tracked now, what counts as complete, what an unsafe suggestion looks like, whether this duplicates current work and what would prevent adoption. Keep role-level notes and ask permission before quoting. If a role-holder is unavailable, use a stand-in and label them as such. A practitioner conversation is validation of fit, not institutional adoption or a successful pilot.
- **Optional stronger comparison.** Seek eight eligible volunteers or stand-ins if practical and appropriate. Prepare matched fictional cases, set the success measures before sessions, counterbalance manual/rules versus AI-plus-review order across participants, and time from reading a note to a reviewed handoff. Measure missed required actions, unsupported additions and corrections as well as time. Keep persona labels and aggregate results. Ask usability questions after both tasks. If you only test with three people, report three and keep the 20-case route for the stated minimum. Do not infer causal impact on real residents.
- **Accessibility and responsible AI.** Use H05/H16 only for the documented intended speech comparison, after the evaluation owner approves the procedure, or use separate fictional equivalents. Record transcripts before and after correction plus resulting task accuracy. Try local English phrasing, different speaking rates or accents where possible, and an unfamiliar term with typed fallback. Document untested languages and abilities. Include consent boundaries for voice, errors on uncertainty, accessibility basics, minimal data and practical oversight. Describe browser speech processing as provider/browser-dependent. Keep recording out of scope unless approved by all parties.
- **Sustainability.** State who would own the queue, who would review results, what happens during outage and who maintains the rules and evaluation cases. Measure inference latency/cost for the configured model if available. Give assumptions for volume and price and label estimates. Real operation would need independent approval, institutional data handling and retention decisions, access controls, and a supported escalation route before considering real records.

## 6. Y.AI Singapore submission plan

**Official track.** Season 26/27, University Division, Quest 3 AI for Good, “Level Up Your Community.” Public summary calls for a working solution to a measurable need with a core AI role, evidence of the need, success measures set in advance, at least eight users/stand-ins **or** 20 realistic cases, a responsible-AI and sustainability check, at least five dated process-log entries, a short intro, and a project/demo judges can open. The unlocked challenge takes precedence over the public quest summary.

**Registration and originality.** Public rules list a 1–4 person team, S$68 per student, parent/guardian confirmation for under-21s and self-confirmation from 21, plus University eligibility proof with ID numbers covered at submission. Confirm all of this on the team page before acting. The project build window is 19 Oct 2026 to 9 Jan 2027 23:59 SGT. Work inside the window can count before registration. Preserve provenance. Rule 8 says a project entered in another competition is ineligible. If this becomes coursework, verify the course permits outside competition and follow the event's disclosure requirements. Disclose every model and substantive helper. Public code and public video are optional according to the rules. The form is scheduled to open 1 Dec. Keep the portal receipt and the version it actually received.

| Judging criterion | Weight | What to show and own |
| --- | --- | --- |
| Creativity | 30% | A specific workflow observation and the resulting choice to surface outstanding work, evidence and explicit uncertainty at the handoff. Demonstrate a conditional handoff in Singapore AAC context. Show how practitioner input shaped the design if obtained. |
| Understanding & independent work | 25% | Each student explains their contribution, full path from note to review, baseline logic, what the model gets wrong, and one decision they made. Show real diffs and process entries. Describe AI development help precisely. |
| Completeness | 20% | Trace every challenge item to evidence, a working signed-out link or accessible fallback, scored cases, one edge case, freeze record and limitations. |
| Communication & teamwork | 20% | Show the volunteer/coordinator story in under two minutes. Use clear numbers and a genuine mistake. Every contributor can answer questions. For solo entry, show ownership and preparation. |
| Responsible AI use | 5% | Fictional data, traceable evidence, editable proposals, no automatic outreach, real failure handling, speech limitations and transparent tool credits. |

**Submission pack.** Keep one manifest that links the exact judging URL, brief intro, official process log, student reflections, eligibility upload status, methodology and aggregate comparison, disclosures and fallback. Suggested process entries from real evidence: problem scope and source check, volunteer/staff flow decision, grounding and voice design, frozen test and baseline, first live failure and student fix decision, and final usability/release check. Each entry includes date, observation, decision, owner, assistance, next check and supporting artifact. Update evidence links on every release. Optional Reach Bonus affects screening only and should consume time only after the submission is complete. Follow organiser requirements if the team opts in.

**Draft intro for the team to revise.**

> CheckIn Brief helps volunteers and coordinators at Active Ageing Centres review follow-ups after a befriending check-in. A volunteer types or dictates a note. The model proposes an editable plan and quotes the note behind each action. The volunteer reviews the draft, and the coordinator can acknowledge the handoff in the demo. We compared [candidate and model] with fixed rules on [number] fictional cases. [Insert actual action recovery, condition handling and critical errors.] [Insert a limitation and what the team did about it.]

**Finalist demo, 10 minutes plus 3 Q&A.**

| Time | Show |
| --- | --- |
| 0:00–1:20 | Who does the work, why the handoff exists, and the team's specific observation. Use one workflow source. |
| 1:20–4:00 | Fresh fictional note, grounded plan, one labelled suggestion, human edit, approval, coordinator acknowledgement. Keep a typed duplicate ready if voice stalls. |
| 4:00–6:45 | Baseline vs live comparison with actual counts, one error and fix or limitation. Distinguish technical benchmark from workflow impact. |
| 6:45–8:15 | Source quote and its limits, condition preservation, recovery from outage and privacy choices. |
| 8:15–10:00 | Student decisions and contributions, what a validated deployment would require, and the result the team can substantiate today. |

**Mock questions.** Why is AI needed here? Why wouldn’t a form solve it? Which tasks did rules miss? What is a critical model error? Why would a coordinator trust a suggested action? What if text or speech is ambiguous? Has an AAC used this? How do you know the numbers aren’t tuned to the cases? Who built and chose each feature? What happens when the model is down? What would a pilot cost and who owns it? For each answer, prepare one direct sentence, one example and one precise caveat where relevant.

## 7. NYP × Alibaba Cloud plan

Ash previously wanted a versatile approach for Y.AI and NYP × Alibaba Cloud. **OrderRelay** for an SME workflow and **CareRelay** for an elderly-focused workflow were working proposals. No official NYP event brief, dates, rubric or service mandate were verified for this handoff. Ask Ash to point to the original organiser PDF, poster, email, school message or registration page. Check title and version, dates and build window, venue, team and eligibility rules, track wording, prior-work/IP rules, restrictions on AI assistance, required cloud services, provided account/credits and region, judging weights, pitch length, submission format and deadline. Capture each in a one-page requirements matrix with a source and owner. Re-order NYP work once its real deadline is known.

**Competition integrity decision.** Reserve CheckIn Brief for Y.AI. If either organiser's rule is unclear, ask for a written ruling before any contemplated reuse. Bring an explicit inventory of proposed shared assets, history and prior competition entry. Obtain confirmation from both organisers before relying on any overlap. Treat a rebrand, provider swap or port of CheckIn Brief as the same project unless the relevant organisers explicitly clear it. Build the NYP entry from its own problem definition, repo, prompts, UI, cases, measurements and presentation. Reuse general skills such as defining a baseline and recording decisions. Do not copy CheckIn Brief code, evaluation data, assets or the pitch into NYP. Get only necessary approval if sending an organiser email or contacting any outside user.

### Recommended NYP option if the official SME brief fits — OrderRelay

**User and job.** A small preorder business operator turns incoming fictional customer messages into an order draft and handles partial amendments. Keep it to one business type, for example a home bakery using a two-product sample catalog and a simple pickup policy. Validate fit with a merchant or eligible stand-in using synthetic examples.

**Two-minute demo.** Receive a short request with product, quantity and pickup. Receive a follow-up changing only one line and omitting a pickup detail. Show the original and the revised order side by side. Qwen proposes structured edits and flags missing, conflicting or unknown fields. Deterministic rules map items to catalog SKUs, validate quantities and compute totals from known prices. A human approves once. Refresh to show the approved record and its audit history. No real payments or customer messages.

**Minimum build, if permitted.** One simple order console, one server-side inference path, synthetic catalog, persisted order/revision records and a review button. Give retries idempotency keys and ensure a stale revision cannot overwrite a newer approved order. Derive totals from the catalog and approved quantities on the server. Allow unknown options to remain pending. Add a small manual entry or fixed-parser baseline and usability transcript. Define explicit field exact match, amendment fidelity, zero incorrect approved totals in the scripted demo, duplicates and median review time. Use fresh synthetic cases with omitted pickup, partial revisions, cancellations, unknown products, out-of-stock requests and duplicate messages. Set thresholds with Ash before running scored tests and report misses.

**Alibaba Cloud plan pending brief.** Verify official service and region requirements with the organiser. If allowed, use Qwen via Alibaba Cloud Model Studio for text-to-structure, a single server-side Alibaba runtime such as Function Compute, and the smallest permitted persistent store if required. Show why each used service exists and evidence that it was used. Confirm available Qwen model, workspace endpoint, credentials, quotas, request limits and billing before bundling. The current Singapore Model Studio documentation describes an OpenAI-compatible **Chat Completions** endpoint. Existing CheckIn Brief uses the **Responses API**. Use an independent adapter in OrderRelay, with environment-only credentials and response validation. Start with a single synthetic request and inspect returned schema before building around it. Confirm region independently for each service if region is relevant to the challenge. Avoid unnecessary sponsor services, hidden cost and false “cloud-native” claims.

### Conditional NYP alternative — CareRelay

Use this route only if the official elderly brief is clearly stronger or the SME route is unavailable. To keep it distinct, target **before-event accessible journey planning** rather than **after-visit note drafting**. A centre activity participant or caregiver selects one of a few fictional venues and describes a constraint. Qwen maps a request into accessibility needs and asks about unresolved details. A separate maintained venue table supplies facts like step-free access and covered drop-off. The system never fabricates accessibility facts, never performs bookings and leaves missing coverage visible. Compare against manual lookup using synthetic venue and scenario cases. Count correct constraint matches, false assurances, unknowns flagged and completion time. If the proposed brief steers the idea back to volunteer notes or coordinator handoffs, use OrderRelay or another genuinely independent problem.

### NYP execution and success gates

| Gate | Work and evidence |
| --- | --- |
| N0 — Confirm | Actual brief in hand, selected track, deadlines, originality policy, owner, team roles and permitted account/credits. Keep discovery alive while this is pending. |
| N1 — Prove fit | One independent target-user conversation or approved stand-in session, one existing-workflow baseline, one data contract and one measured outcome. Show why the solution matters to the brief's user. |
| N2 — Prove cloud path | One successful server-side Qwen call on fictional input and a logged version of cloud service, model, project, permitted region and fixture. Verify the simplest approved hosting path before adding integrations. |
| N3 — End-to-end | One deployed demo from intake through verified, repeatable human approval. Demonstrate an ambiguity, correction and retry. Record how failures surface and where persistence is verified. |
| N4 — Submission | Map official rubric to named evidence, have a neutral person run the demo, show a complete two-minute sequence and bring a backup. Inspect and record actual submission receipt. |

If the NYP event offers a separate mentoring path, NYP EntrepClinic may help the team pressure-test the concept. An AAC practitioner walkthrough supports Y.AI validation independently. Neither contact constitutes an affiliation or a live pilot. Any future institutional pilot needs a named sponsor, a scoped fictional-data walkthrough, clear oversight, and explicit institutional approval before real data enters the workflow.

## 8. First-session checklist for Claude

- [ ] Confirm Ash’s workspace matches the file map. Preserve the candidate and the benchmark. Verify the three hashes against the provided manifest.
- [ ] Run the offline and Python sample flow locally. Record one normal, one empty and one conditional case. Inspect the actual role-switch and acknowledgement workflow.
- [ ] Check whether a registered Y.AI team has the unlocked challenge, and whether Vercel has a connected project. If blocked on access, state the precise blocker and proceed with local work. Ask Ash for the original NYP event announcement when needed.
- [ ] Establish one real live AI run on a practice case using approved credentials, then verify hosted parity or document the exact gap. Test a missing key and error state. Store evidence without secrets.
- [ ] Schedule the team sign-off on the holdout, a second reviewer, a fictional practitioner walkthrough if feasible, and a clean-browser deployment test.
- [ ] Return a short status with what ran, artifacts produced, unresolved problems and the next concrete work item. Keep the roadmap current when facts change.

**Definition of a strong outcome.** A judge can open a working, correctly labeled demo. They see the team handle one worthwhile handoff and one uncertainty. Their score can rest on an honest first-pass comparison, with actual counts and failures. Each student can explain the decisions and credit assistance. The NYP entry has its own problem and cloud evidence after the official brief confirms fit. A finalist spot or award is a competition outcome. Track that separately from release quality, workflow fit and any future adoption.

## References and files to bring

Official pages checked for this handoff on 24 Nov 2026. Recheck the live organiser sources before submission.

- Y.AI [University AI for Good quest](https://yai.sg/university/ai-for-good/), [official rules](https://yai.sg/rules/), [judging](https://yai.sg/judging/), [registration](https://yai.sg/register/), [timeline](https://yai.sg/how-it-works/). The unlocked challenge and team portal are still required.
- Singapore workflow sources: [AIC AAC IT grant annex](https://www.aic.sg/wp-content/uploads/2025/04/FAQ-for-AAC-IT-Grant.pdf#page=4), [NTUC Health Befriend Our Seniors](https://ntuchealth.sg/befriend-our-seniors), [Lions Befrienders role](https://www.lionsbefrienders.org.sg/volunteer/befriender/), [NUS AAC project](https://www.comp.nus.edu.sg/~vwo/projects/2022-aac.html).
- Implementation references: [Vercel CLI deployment](https://vercel.com/docs/projects/deploy-from-cli), [Model Studio Singapore Chat Completions](https://www.alibabacloud.com/help/en/model-studio/qwen-api-via-openai-chat-completions), [NYP Innovation and Entrepreneurship](https://www.nyp.edu.sg/student/life/innovation-entrepreneurship).
- Project artifacts: [Vercel ZIP](https://chatgpt.com/library?file_id=libfile_e8f777fd18748191a0c47ac8eb6d4f10&account_id=personal), [local demo ZIP](https://chatgpt.com/library?file_id=libfile_8a68e27fc99c8191a23a55d7d7ec7b37&account_id=personal), [Y.AI evaluation ZIP](https://chatgpt.com/library?file_id=libfile_03ec29425f2c8191be1764716df8e5ba&account_id=personal), [Worker source ZIP](https://chatgpt.com/library?file_id=libfile_58abc1cf57088191b005f53eea66055c&account_id=personal), [research and practice notes](https://chatgpt.com/library?file_id=libfile_9acc2f71b350819195e7365c0caa9e6c&account_id=personal).

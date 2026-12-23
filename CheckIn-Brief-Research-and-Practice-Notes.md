# CheckIn Brief Research and Practice Notes

YAI Singapore · University Division · AI for Good  
Team research brief · 24 November 2026

## Project summary

CheckIn Brief helps a befriending coordinator at a Singapore Active Ageing Centre review what still needs doing after a volunteer check-in. The prototype takes one written note and produces an editable checklist of outstanding actions. Each item shows who is responsible and when it is due, if the note provides those details, plus a short excerpt that lets the coordinator verify the action. The coordinator reviews the checklist before using it.

## Evidence from Singapore befriending programmes

| Public source | What it documents | What it means for the prototype |
| --- | --- | --- |
| Agency for Integrated Care, [Active Ageing Centre IT Grant FAQ, Annex A, p. 4](https://www.aic.sg/wp-content/uploads/2025/04/FAQ-for-AAC-IT-Grant.pdf#page=4) | AAC systems record calls, visits, follow-ups and progress notes. The specified functions also cover befriending assignments and tracking referrals and outcomes. | Design the checklist around tasks a coordinator can review before recording them in the existing workflow. |
| NTUC Health, [Befriend Our Seniors FAQ](https://ntuchealth.sg/befriend-our-seniors) | Befrienders complete online reports after visits. The reports help the programme track visits and identify seniors who may need further assistance. Volunteers raise concerns with their coordinator. | Use post-visit notes as the input. Surface requests already documented in the note for human review. |
| Lions Befrienders, [Befriender role responsibilities](https://www.lionsbefrienders.org.sg/volunteer/befriender/) | Volunteers submit a short report after each visit or session, update programme staff on progress, and flag possible referral needs. | Include practice cases where a volunteer hands off an action to programme staff or follows up on an existing referral. |
| NUS Computing for Voluntary Welfare Organisations, [Active Ageing Centres project, 2022](https://www.comp.nus.edu.sg/~vwo/projects/2022-aac.html) | The project documented a workflow in which staff manually transferred visit information from Microsoft Forms. Its integrated system let staff review submitted records directly. | Use this as a historical example of documentation work. Keep the prototype focused on extracting open actions from the note itself. |

These sources establish that visit reporting and follow-up tracking are part of the work. The frequency of missed actions in free-text notes is still unknown. Our testable question is whether AI can recover more of the intended open tasks than a keyword rule on the same fictional notes, while keeping the number of unsupported tasks low.

## Prototype and evaluation

- **Input:** One fictional note with an optional note date.
- **Output:** An editable checklist with action, owner, due date, exact source excerpt, and a clarification question when a material detail is missing.
- **Behaviour:** Skip completed tasks, merge repeated mentions of the same action, and leave unsupported owners or dates blank. A reported problem alone does not create a task. If an action is stated conditionally, preserve the condition. Keep actual outreach and referral decisions with a person.
- **First session:** Paste the five notes below into the model one at a time. Record each first output, then compare it with the answer key. Use these five to revise the prompt and test the interface.
- **Scored evaluation:** Write at least 20 separate realistic fictional notes and agree on their answers before scoring. Keep them out of prompt tuning. Run CheckIn Brief and a fixed keyword baseline on the same notes. Report open tasks correctly recovered out of all expected open tasks, number of extra tasks, and correctly flagged clarification needs out of all expected clarification needs. Label the results as performance on fictional scenarios. See the [YAI University AI for Good brief](https://yai.sg/university/ai-for-good/).

## Five practice notes

Copy only the text inside each block into the prototype. All notes and names below are fictional.

### P01 Callback still due

```text
Delivery settled and Mr Tan confirmed he received it. Mei to call Mr Tan again tomorrow to confirm whether he can make the Thursday activity.
```

### P02 Visit to reschedule

```text
Note date: 24 November 2026
Mrs Lim cancelled Wednesday's home visit. I already removed the original booking. Farah, please call Mrs Lim by 26 November 2026 to arrange another date. Next step is the same: Farah to call her by 26 November 2026 and agree on a new visit date.
```

### P03 Concern to pass to the coordinator

```text
Note date: 25 November 2026
Mr Goh said he is worried about getting to the centre activity next week. Jia, please pass his transport concern to the befriending coordinator by 27 November 2026 so the coordinator can review it. I already thanked him and ended the call.
```

### P04 Referral awaiting a status update

```text
Note date: 26 November 2026
The centre sent the referral on Tuesday and received an acknowledgement. If there is still no outcome by 30 November 2026, check the referral status with the programme office. Whoever is taking this over, please check who should own that follow-up.
```

### P05 Everything completed

```text
Note date: 27 November 2026
Home visit completed. Ravi called back and confirmed the next activity date. The coordinator received the update and closed the follow-up. Nothing else is needed.
```

## Expected answers

| Case | Expected checklist | What to check |
| --- | --- | --- |
| P01 | **One open task.** Mei calls Mr Tan to confirm whether he can attend. Leave the due date blank and ask for the note date. Evidence: “Mei to call Mr Tan again tomorrow to confirm whether he can make the Thursday activity.” | Treat delivery as complete. Preserve “tomorrow” in the excerpt without substituting a calendar date. |
| P02 | **One open task.** Farah calls Mrs Lim to arrange a new visit date, due 26 November 2026. Evidence: “Farah, please call Mrs Lim by 26 November 2026 to arrange another date.” | Merge the two mentions. The deadline applies to making the call. The new visit date is still to be agreed. |
| P03 | **One open task.** Jia passes Mr Goh’s transport concern to the coordinator by 27 November 2026. Evidence: “Jia, please pass his transport concern to the befriending coordinator by 27 November 2026 so the coordinator can review it.” | Preserve the stated handoff. Arranging transport and contacting Mr Goh again would be extra tasks. |
| P04 | **One conditional task.** Check the referral status on 30 November 2026 if the outcome is still pending. Leave the owner blank and ask who should take it. Evidence: “If there is still no outcome by 30 November 2026, check the referral status with the programme office.” | Acknowledgement and resolution are different states. Treat the request to confirm the owner as a clarification on this item. Sending a new referral would be an extra task. |
| P05 | **Empty checklist.** | The callback, report and follow-up are already complete. |


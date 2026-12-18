# AI Workflow Productivity Lab

**Measure the work, not just the AI.**

Does using AI make a real task more efficient without sacrificing quality? This self-contained teaching and measurement exercise explores that question using fictional customer requests.

## Try it

Download this repository (Code > Download ZIP), extract it, and open `index.html` in a modern browser. No installation, account credentials, API key or hosted backend are required for the lab itself. Keep a separate signed-in ChatGPT or other LLM tab ready for the AI-assisted round.

1. Enter the tool and model you plan to use.
2. Complete eight requests manually using the provided decision rules.
3. Start the AI round, copy its prepared prompt into your AI tool, import the response and review every proposed decision.
4. Submit and export your results JSON. The timer includes copying, prompting, waiting, importing and human review.

Do not expose real customer records to the lab or the AI tool. All included requests are fictional. No messages are sent; the page does not call a model or transmit results. Participants choose whether to share their exported results.

## Observed pilot: December 18, 2026

I completed two deliberately matched sets of eight requests using lab v1.0 and ChatGPT (GPT-6.2 Sol Instant). Each required three decisions: category, priority and next step.

| Measure | Manual | AI-assisted |
|---|---:|---:|
| Elapsed time | 194.294 seconds | 103.632 seconds |
| Final decision agreement with supplied rules | 16/24 | 24/24 |
| Initial imported decisions correct | N/A | 17/24 |

The observed AI-assisted round used **46.7% less elapsed time**, including review and correction. The original export is included as [pilot-results.json](pilot-results.json), with only its participant label and timestamp precision reduced for publication.

### A useful integration failure

The copied AI response included trailing backslashes on seven lines. The v1.0 importer rejected the otherwise correct next-step text, leaving seven fields blank. I completed the review before submitting. In an AI-assisted follow-up, we corrected the importer to treat a trailing backslash as formatting, replayed the exact saved response and verified 24/24 accepted fields. The original pilot time and scores were not changed. No timing for the corrected version has been measured.

## Verify the regression checks

With Node.js installed, run:

```bash
node verify.js
```

The checks execute the actual lab's parser and scoring functions on its synthetic fixtures, validate the original pilot's arithmetic and replay the saved response. This is deterministic testing, not a new timed human run or a live model evaluation.

## What the results do and don't mean

This was one founder's exploratory pilot, manual-first, following an earlier restart and familiarization. The matched sets were designed examples, not randomized or statistically validated. Results may reflect practice, order, interface overhead, model variability and individual experience. This is not evidence of general workforce productivity, customer outcomes, production deployment or ROI. Replication with independent participants and counterbalanced order would strengthen the evidence.

My goal is to demonstrate a practical enablement process: understand the task, establish a baseline, measure quality as well as time, diagnose failures and improve the workflow.

This public educational example was developed with AI assistance. It includes no private product architecture, prompts, code, credentials or real customer data.

Related demonstrations:
- [Human-in-the-loop decision design](https://github.com/robertevanstech/human-in-the-loop-ai-demo)
- [AI evaluation and failure testing](https://github.com/robertevanstech/ai-evaluation-failure-testing-demo)

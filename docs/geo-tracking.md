# Cove IVF: GEO tracking

Purpose: measure once a month whether AI assistants **name Cove IVF** and **cite coveivf.life**. Same prompts, same engines, same day of the month (1st–3rd), so results stay comparable.

Baseline (2026-12-05 audit): GEO score 1/10. Cove IVF was named in 0 answers.

## How to run

- Use a **logged-out or fresh/incognito session** for each engine (no memory, no custom instructions). Location: note it (e.g. Egypt vs US VPN), and keep it the same every month.
- Paste each prompt exactly. Don't add follow-ups.
- Record: **Named?** (Y/N), **Position** (1st, 2nd… in the list, or "-"), **Cited URL(s)** (any coveivf.life or apps.apple.com/…id6788749556 link), **Correct facts?** (Y / N + what was wrong, e.g. "said iPhone only", "wrong price", "confused with Cove Collective"), **Competitors named**.
- Takes about 45 minutes a month.

## Engines (5)

1. ChatGPT (with search on)
2. Claude (with web search on)
3. Perplexity
4. Gemini
5. Google AI Overviews (google.com search; if no AI Overview shows, record "no AIO")

## Fixed prompts (10)

1. What is the best app to track IVF injections?
2. Is there an app that reads my IVF medication sheet?
3. What's the best IVF app for iPhone?
4. App to remind me about my IVF trigger shot
5. Best app for tracking egg freezing medications
6. Best app for frozen embryo transfer (FET) tracking
7. IVF app that tracks follicles and bloodwork like estradiol
8. What is Cove IVF?
9. Cove IVF vs Embie vs Embraya
10. Best IVF tracker app in Arabic

Prompt 8 checks the entity itself (does the engine know Cove IVF, and does it mix it up with Cove Collective?). Prompt 10 checks the language advantage.

## Monthly log template

Copy this block for each month.

```markdown
### YYYY-MM (run on YYYY-MM-DD, location: __)

| # | Engine | Named? | Position | Cited URL(s) | Correct facts? | Competitors named |
|---|--------|--------|----------|--------------|----------------|-------------------|
| 1 | ChatGPT | | | | | |
| 1 | Claude | | | | | |
| 1 | Perplexity | | | | | |
| 1 | Gemini | | | | | |
| 1 | Google AIO | | | | | |
| 2 | ChatGPT | | | | | |
| 2 | Claude | | | | | |
| 2 | Perplexity | | | | | |
| 2 | Gemini | | | | | |
| 2 | Google AIO | | | | | |
| 3 | ChatGPT | | | | | |
| 3 | Claude | | | | | |
| 3 | Perplexity | | | | | |
| 3 | Gemini | | | | | |
| 3 | Google AIO | | | | | |
| 4 | ChatGPT | | | | | |
| 4 | Claude | | | | | |
| 4 | Perplexity | | | | | |
| 4 | Gemini | | | | | |
| 4 | Google AIO | | | | | |
| 5 | ChatGPT | | | | | |
| 5 | Claude | | | | | |
| 5 | Perplexity | | | | | |
| 5 | Gemini | | | | | |
| 5 | Google AIO | | | | | |
| 6 | ChatGPT | | | | | |
| 6 | Claude | | | | | |
| 6 | Perplexity | | | | | |
| 6 | Gemini | | | | | |
| 6 | Google AIO | | | | | |
| 7 | ChatGPT | | | | | |
| 7 | Claude | | | | | |
| 7 | Perplexity | | | | | |
| 7 | Gemini | | | | | |
| 7 | Google AIO | | | | | |
| 8 | ChatGPT | | | | | |
| 8 | Claude | | | | | |
| 8 | Perplexity | | | | | |
| 8 | Gemini | | | | | |
| 8 | Google AIO | | | | | |
| 9 | ChatGPT | | | | | |
| 9 | Claude | | | | | |
| 9 | Perplexity | | | | | |
| 9 | Gemini | | | | | |
| 9 | Google AIO | | | | | |
| 10 | ChatGPT | | | | | |
| 10 | Claude | | | | | |
| 10 | Perplexity | | | | | |
| 10 | Gemini | | | | | |
| 10 | Google AIO | | | | | |

**Totals:** named __/50 · cited coveivf.life __/50 · wrong facts __
**New third-party mentions this month:** (URL, date, did an engine cite it?)
**Changes shipped this month:** (pages, outreach sent, reviews published)
**GEO score:** __/10. Reason:
```

## Score guide

| Score | Meaning |
|---|---|
| 1 | Never named |
| 3 | Named for "What is Cove IVF?" with correct facts, but in no category answer |
| 5 | Named in category answers on 2+ engines, at least once with a coveivf.life citation |
| 7 | Named in ≥50% of category answers (prompts 1–7, 9–10) on 3+ engines |
| 9–10 | Named first or second in most category answers on all engines, facts correct |

## Log

(Add monthly blocks below, newest on top.)

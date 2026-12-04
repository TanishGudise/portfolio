# Portfolio site spec

Status: approved by Tanish on 2026-12-03, as written in the build prompt (see [PROMPTS.md](PROMPTS.md)). The prompt's answers served as the interview.

## Goal

A one-page personal portfolio for Tanish Gudise, hosted on GitHub Pages at https://tanishgudise.github.io/portfolio/.

## About

- Tanish Gudise, CS senior at Carnegie Mellon with an additional major in Business Administration (AI concentration), graduating May 2027.
- One-line intro: "I find where AI systems fail silently or get measured wrong, and build checks that can't be gamed."

## Audience and takeaway

- Audience: recruiters and engineers at AI infrastructure and research startups.
- What visitors should remember: Tanish finds real bugs in real AI systems and fixes them upstream.

## Contact

- Email: tgudise@andrew.cmu.edu
- LinkedIn: linkedin.com/in/tanish-gudise
- GitHub: github.com/TanishGudise
- No phone number, no address.

## Look

- Clean and minimal: white background, near-black text, one accent color (vermilion `#ff4a1c`).
- Headings in Space Grotesk, body text in Inter.
- A simple SVG illustration for each project.

## Projects

Each project card shows an SVG illustration, what it was, why it mattered, and what was used.

1. **Rewardproof** (70-445 final project). Audits the graders in AI training environments for loopholes an AI could exploit. One AI is told to cheat; a person confirms what's real. Scanned 10 public environments and found 11 confirmed loopholes in 4 of them for $7.39 total; one maintainer confirmed and is shipping a fix. Used: Python, Docker, Claude, Stripe, Vercel. Link: rewardproof.vercel.app. Rule: no other team's exploit is described in detail.
2. **GPU kernel correctness harness** (personal, open source). Checks GPU kernels against a float64 reference, poisons memory with NaNs, and replays runs for determinism. Found and fixed silent wrong-result bugs in FlashInfer and SGLang, and a stale read in the Hazy Research megakernel (26 of 1,000 generations wrong → 0). Used: CUDA, Python, PyTorch.
3. **vLLM disaggregated serving** (open source, PR #66970). Cut KV-cache handoff between prefill and decode workers from 72.3 ms to 5.5 ms (13x). Used: Python, CUDA, vLLM.
4. **AI infrastructure internship, Airbnb** (summer 2026, return offer). General terms only: added tracing across an LLM agent's inference pipeline and built an evaluation harness for agent outputs. Rule: no internal names, data, or numbers.

## Build

- Plain HTML, CSS and a little JavaScript: `index.html`, `style.css`, `script.js`. No frameworks, no build step.
- Sections: intro, About, Projects, Contact.
- Works well on a phone.
- Beginner-friendly comments in the code.
- Footer: "Built with Claude Code."
- `PROMPTS.md` holds the build prompt, one line on what came back, and any follow-up prompts.

## Deploy

- Public GitHub repo `TanishGudise/portfolio`, pushed with the gh CLI.
- GitHub Pages served from `main`, root folder.
- Done when https://tanishgudise.github.io/portfolio/ returns HTTP 200.

## Wording notes (applied while building)

- The fixes for FlashInfer, SGLang and vLLM are open pull requests (not yet merged as of 2026-12-03), so the site says "sent fixes upstream" and "open PR" rather than "merged".
- The megakernel stale read was reported upstream as an issue with a patch; the 26 → 0 of 1,000 numbers are with that patch applied.

# Prompts

The prompts used to build this site with Claude Code, in order.

## 1. Build prompt (2026-12-03)

```text
Build and publish my personal portfolio website on GitHub Pages in one pass. I'm short on time, so I'm giving you all my interview answers up front: treat them as the interview, write SPEC.md from them, and proceed without waiting for approval (I approve the spec as described here).

ABOUT ME
- Tanish Gudise, CS senior at Carnegie Mellon with an additional major in Business Administration (AI concentration), graduating May 2027.
- One-line intro: "I find where AI systems fail silently or get measured wrong, and build checks that can't be gamed."
- Audience: recruiters and engineers at AI infrastructure and research startups.
- What I want visitors to remember: I find real bugs in real AI systems and fix them upstream.
- Contact: tgudise@andrew.cmu.edu, linkedin.com/in/tanish-gudise, github.com/TanishGudise. No phone, no address.
- Look: clean and minimal, white background, near-black text, one accent color (vermilion #ff4a1c), Space Grotesk headings and Inter body text, simple SVG illustrations for each project.

PROJECTS (4)
1. Rewardproof (70-445 final project). Audits the graders in AI training environments for loopholes an AI could exploit. One AI is told to cheat; a person confirms what's real. Scanned 10 public environments and found 11 confirmed loopholes in 4 of them for $7.39 total; one maintainer confirmed and is shipping a fix. Used: Python, Docker, Claude, Stripe, Vercel. Link: rewardproof.vercel.app. Do NOT describe any other team's exploit in detail.
2. GPU kernel correctness harness (personal, open source). Checks GPU kernels against a float64 reference, poisons memory with NaNs, and replays runs for determinism. Found and fixed silent wrong-result bugs in FlashInfer and SGLang, and a stale read in the Hazy Research megakernel (26 of 1,000 generations wrong → 0). Used: CUDA, Python, PyTorch.
3. vLLM disaggregated serving (open source, PR #66970). Cut KV-cache handoff between prefill and decode workers from 72.3 ms to 5.5 ms (13x). Used: Python, CUDA, vLLM.
4. AI infrastructure internship, Airbnb (summer 2026, return offer). Describe only in general terms: added tracing across an LLM agent's inference pipeline and built an evaluation harness for agent outputs. No internal names, data, or numbers.

BUILD
- Plain HTML, CSS and a little JavaScript: index.html, style.css, script.js. No frameworks, no build step. Sections: intro, About, Projects (cards with an SVG illustration, what it was, why it mattered, what I used), Contact. Good on a phone. Beginner-friendly comments in the code.
- Write SPEC.md (the spec above, as approved).
- Write PROMPTS.md containing this exact prompt and one line on what came back, plus any follow-up prompts I give you.
- Footer: "Built with Claude Code."

DEPLOY
- Use the gh CLI: create a public repo named portfolio under my account, push everything, enable GitHub Pages from main / root, then wait and confirm the site returns 200.
- Report the live URL (https://tanishgudise.github.io/portfolio/) and the repo URL. If any step needs me, tell me exactly what to click.
```

**What came back:** a one-page site (index.html, style.css, script.js) with intro, About, four project cards with SVG illustrations, and Contact, plus SPEC.md and this file, pushed to a public repo and published on GitHub Pages.

---
date: 2026-12-18
title: The Skill Test
slug: skill-test
tags: [agents, skills, evals, self-improvement]
what_it_does: "Turns a recurring prompt or agent skill into a simple pass/fail test using three real past inputs, including one you had to correct, then runs it, shows where it falls short, and proposes one focused fix at a time so edits and model updates stop breaking your workflow quietly."
prompt: "Turn this skill into a pass/fail test using 3 real past inputs, including one I had to fix. Run it, show what failed, and propose one fix at a time."
setup: "Paste it into ChatGPT, Claude, Gemini, Grok, GitHub Copilot, or any agent alongside the skill or recurring prompt you want to check. If your agent can see your past chats or runs, let it pull three real inputs, including one where you had to correct the output; otherwise paste three real examples yourself. GitHub Copilot users can also save and rerun these checks natively with GitHub Copilot Evals."
check_it: "Before making any edit, the agent should show you the three inputs and the exact pass/fail checks it plans to grade against, and every check should be specific enough that you can tell at a glance whether an answer passes. After you approve one fix, rerun the same three cases to confirm the failure is gone without breaking the other two."
source: "GitHub Blog, How to use evals to make GitHub Copilot more effective, Dec 16, 2026 (step-by-step workflow for turning a recurring skill and two or three real inputs, including one you had to correct, into stimuli and pass/fail graders, fixing one failure at a time, and comparing models), https://blog.github.com/ai-and-ml/github-copilot/how-to-use-evals-to-make-github-copilot-more-effective/"
x_post_url: "https://x.com/StoneWaveLife/status/2134135171750191594"
---

---
date: 2026-12-04
title: The Plan Markup
slug: plan-markup
tags: [agents, planning, ops efficiency]
what_it_does: Has your AI lay out a short numbered plan with its assumptions flagged before it starts a bigger task, then wait while you correct any step by number, so a wrong guess gets fixed in one line instead of after the whole result is built.
prompt: |
  Before you start, show me a short numbered plan with your assumptions marked. Wait for my notes on any step, then work from the revised plan.
setup: "Paste it at the start of any bigger task in ChatGPT, Claude, Gemini, Grok, or a coding agent, or add it to your standing instructions (Custom Instructions, a Claude Project, a Gemini Gem, or a rules file such as CLAUDE.md or AGENTS.md) so it applies every time. Reply with notes like 'step 3: use last quarter's numbers' or just 'go'. Coding agents can also use Plannotator, an open-source tool that opens the agent's plan in your browser so you can mark it up and send the notes back."
check_it: The first reply should be a numbered plan with assumptions clearly labeled and no finished work yet. After you send notes, the next reply should reflect each change you asked for before it moves on.
source: 'backnotprop/plannotator, an open-source review surface for annotating agent plans and sending feedback back to the agent, https://github.com/backnotprop/plannotator ; YourAIProject GitHub Trending Archive, week 49 2026 (plannotator #1, +1.2K stars, snapshot Dec 3, 2026), https://youraiproject.com/github-trending-history/2026/49'
x_post_url: "https://x.com/i/status/2128872469171728846"
---

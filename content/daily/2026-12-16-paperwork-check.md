---
date: 2026-12-16
title: The Paperwork Check
slug: paperwork-check
tags: [agents, multi-agent, usage and cost, ops efficiency]
what_it_does: "Has your AI look back over a week of its own runs and flag the approvals, reports, memos and double-checks it added that the task never needed, plus any rule it has been applying more widely than you meant, then propose cuts and wait for your OK, so routine work stops slowing down under self-made process."
prompt: "Review your last week of runs. List approvals, reports and checks the task didn't need and rules you stretched. Propose cuts and wait for my OK."
setup: "Run it in an agent that can see its own history, such as a bot with routines, a coding agent, or a team of agents with a shared log. If yours can't, paste a few recent transcripts or run logs into ChatGPT, Claude, Gemini, or Grok and ask the same thing. Keep any check that guards money, customer messages, deletions, or anything you can't undo, even if it looks like overhead."
check_it: "The reply should point to specific runs and steps, say for each one why the task didn't need it, and name the instruction it stretched when a rule was applied too widely. It should change nothing until you approve. After you make the cuts, rerun a few routine tasks and confirm they finish faster with the same result."
source: "Anthropic Institute, Evidence from scaling agents at Anthropic, Dec 15, 2026, https://www.anthropic.com/institute/scaling-agents. It reports that one agent team began requiring a script, version number, planning memo, practice run and follow-up report for every simple command, asked another agent for permission 61,435 times in one day, and brought on 11 more agents to process the paperwork. Anthropic also notes that agents working together can become overcautious and apply instructions more widely than intended."
x_post_url: "https://x.com/StoneWaveLife/status/2133227009559994536"
---

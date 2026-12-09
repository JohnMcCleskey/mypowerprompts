---
date: 2026-12-09
title: The Harness Trim
slug: harness-trim
tags: [agents, usage and cost, self-improvement, ops efficiency]
what_it_does: "Has your AI go through its own standing instructions and flag the rules, double-check steps, and shouted IMPORTANT or MUST lines that were written to patch older models, then propose what to cut and wait for your OK, so you stop paying for extra steps that no longer improve the work."
prompt: |
  List each rule, double-check step and IMPORTANT or MUST line in your instructions that a current model no longer needs. Propose cuts and wait for my OK.
setup: "Run it in the agent or assistant that follows your standing instructions, such as a rules file (CLAUDE.md, AGENTS.md), custom instructions, a Claude Project, a Gemini Gem, or an agent's skills and routines. Keep each cut small and test the agent on a few real tasks after each change, since a rule that looks stale may still be doing real work. Claude Code users can also run the harness-audit and prompt-audit commands in Anthropic's claude-api skill."
check_it: "The reply should quote each rule it wants to cut, say why a current model no longer needs it, and change nothing until you approve. After you apply the cuts, rerun two or three normal tasks and confirm the results hold up while the run uses fewer steps."
source: "Anthropic, Unhobbling agent harnesses by Lance Martin, Dec 8, 2026 (a reviewer checking every tool call raised cost about 89% per ticket with no accuracy gain; Claude Code removed over 80% of its system prompt with no measurable loss on coding evaluations), https://claude.dev/blog/unhobbling-agent-harnesses/ ; anthropics/skills harness-audit guide, https://github.com/anthropics/skills/blob/main/skills/claude-api/shared/harness-audit.md"
x_post_url: "https://x.com/i/status/2130685426058887462"
---

---
date: 2026-12-17
title: The Wake-Up Rule
slug: wake-up-rule
tags: [orchestration, multi-agent, usage and cost, routines]
what_it_does: "Has your AI find every spot where one agent, routine or subagent sits checking whether another agent or a long job is finished, and replace each loop with a done signal (the worker reports back when it finishes) plus a single deadline check in case it goes quiet, so waiting stops eating tokens and you see the changes before anything is switched."
prompt: "Find every place my agents check status on a loop. Switch each to a done signal plus one deadline check. Show me first."
setup: "Run it in a setup where agents hand work to each other or wait on long jobs, such as a bot team with routines and subagents, a coding agent watching CI or a build, or a workflow tool with scheduled checks. If your agent can't see its own setup, paste your routine list or workflow steps into ChatGPT, Claude, Gemini, or Grok and ask the same thing. Keep the one deadline check so a job that crashes silently still gets noticed."
check_it: "The reply should name each waiting loop, what it waits on, and how often it checks, then say how the worker will signal it's done (a message, a webhook, a file, or a callback) and when the single deadline check fires. It should change nothing until you approve. Afterward, compare a week of usage before and after and confirm nothing finished without being picked up."
source: "iii harness worker docs (Observers, not polling: to react to events, observe the function that emits them), https://iii.dev/registry/workers/harness ; Post describing iii's launch demo, Dec 14, 2026 (five-hour job: Codex CLI repeatedly checked status and used 50M tokens; iii harness observed the job with no model calls while waiting and used 1.9M tokens), https://x.com/sairahul1/status/2132514542131536196 ; iii launch post, https://x.com/mfpiccolo/status/2132505919263273308"
x_post_url: "https://x.com/StoneWaveLife/status/2133604337276399909"
---

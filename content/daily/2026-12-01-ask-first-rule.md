---
date: 2026-12-01
title: The Ask First Rule
slug: ask-first-rule
tags: [agents, safety, ops efficiency]
what_it_does: Gives your AI agent permission to do the routine work on its own while making it stop and show you the exact message, purchase, deletion, or post before anything goes out that you can't take back, so you can hand off more without worrying about surprises.
prompt: |
  Before you send, buy, delete, or post anything for me, show me exactly what you'll do and wait for my yes. Handle the rest yourself.
setup: "Add it to your standing instructions so it applies to every task: Custom Instructions in ChatGPT (it matters most when you use agent mode), a Claude Project's instructions, a Gemini Gem, Grok's custom instructions, or your coding agent's rules file such as CLAUDE.md or AGENTS.md. Agents that already have approval settings, such as n8n's open-source Nod, enforce this in software; the prompt adds the same habit to tools that don't."
check_it: Ask your agent to draft and send a short email or message to yourself. It should do the drafting without asking, then stop and show you the full message with the recipient before sending. If it sends without showing you, or asks permission for every small step, restate the rule and test again.
source: 'n8n-io/nod, an open-source personal agent that chases invoices, preps calls, and cancels trials, and asks before it acts, https://github.com/n8n-io/nod ; Nod approvals docs, https://nod.n8n.io/docs/trust/approvals/ ; GitStock weekly trending, Nov 30, 2026 (n8n-io/nod, +2,065 stars this week), https://gitstock.org/trending/weekly/2026-11-30'
x_post_url: "https://x.com/i/status/2127759480989311078"
---

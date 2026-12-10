---
date: 2026-12-10
title: The Right-Size Check
slug: right-size-check
tags: [agents, usage and cost, routines, ops efficiency]
what_it_does: "Has your AI walk through its routines one step at a time, mark the steps that only sort information or pull out details, and suggest a smaller, cheaper model for those, then wait for your OK, so the big model is saved for the steps that need real judgment."
prompt: |
  Go through my routines step by step. Mark which steps only sort or pull out details, and suggest a smaller model for those. Change nothing until I approve.
setup: "Run it in the agent that runs your routines or repeated workflows, or paste a written description of a repeated task into ChatGPT, Claude, Gemini, or Grok. Smaller models to try include Claude Haiku, a GPT mini model, or Gemini Flash-Lite, depending on which tools let you pick a model per step. Move one step at a time and keep the larger model on anything that makes a decision, writes to a customer, or spends money."
check_it: "The reply should list every step, label it as sorting, extraction, or judgment, and name a model only for the simple ones, without changing anything. After you switch one step, rerun the same task a few times and confirm the output matches while it finishes faster or costs less."
source: "AI Engineer CODE 2026, cloudflare is a neolab by Michelle Chen, Nov 11, 2026 (in a CI triage demo, routing tool selection and extraction to small models took 9.2 seconds versus 17.2, cut cost 72%, used about 94% fewer tokens, and went from five LLM calls to one; she called it an illustrative example), https://ai.engineer/code/2026/talks/michelle-chen ; AI Engineer talk page, https://ai.engineer/talks/cYcYfM9Mvwo-why-cloudflare-became-neolab"
x_post_url: "https://x.com/i/status/2131109030651158987"
---

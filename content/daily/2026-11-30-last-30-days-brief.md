---
date: 2026-11-30
title: The Last 30 Days Brief
slug: last-30-days-brief
tags: [research, decisions, competitive intel]
what_it_does: Before you buy a tool, take a sales call, or respond to a competitor, your AI gathers what real people said about the topic over the past month on Reddit, X, YouTube, and the news, with dated links, then tells you what changed, what to do next, and which sources it could not reach.
prompt: |
  Find what people said about [topic] in the last 30 days on Reddit, X, YouTube, and news. Give dated links, what changed, what to do, and what you couldn't check.
setup: Use an assistant with web search turned on (ChatGPT search, Claude with web search, Gemini, or Grok) and replace [topic] with a product, company, person, or question. Each assistant reaches different sources natively, so the last part of the prompt makes it say plainly what it could not search; Grok is strongest on X posts, Gemini on YouTube. Coding agents such as Claude Code, Codex, Cursor, or Gemini CLI can install the open-source last30days skill (github.com/mvanhorn/last30days-skill) to search these sources in parallel.
check_it: Every finding should carry a date inside the last 30 days and a link you can open. If a source shows nothing, it should say it could not check it rather than fill the gap with older or general knowledge. Open two or three links before acting on the advice.
source: 'mvanhorn/last30days-skill, an agent skill that researches a topic across Reddit, X, YouTube, HN, Polymarket, and the web, https://github.com/mvanhorn/last30days-skill ; GitStock weekly trending, Nov 30, 2026 (77,898 stars, +4,898 this week), https://gitstock.org/trending/weekly/2026-11-30'
x_post_url: "https://x.com/i/status/2127432268872327263"
---

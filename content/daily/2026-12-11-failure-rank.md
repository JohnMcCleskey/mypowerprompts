---
date: 2026-12-11
title: The Failure Rank
slug: failure-rank
tags: [agents, self-improvement, feedback loops, ops efficiency]
what_it_does: "Has your AI go through its past mistakes, note what went wrong first in each one, group the similar ones into patterns, and rank those patterns by how often they happen times how much they cost, so you fix the few problems that matter most instead of patching the latest complaint one at a time."
prompt: "Review my AI's mistakes and note what went wrong first in each. Group similar ones, rank groups by frequency times cost, and suggest fixes for the top three. Change nothing until I approve."
setup: "Paste in notes, transcripts, or run logs from recent sessions where an agent got something wrong, using ChatGPT, Claude, Gemini, Grok, or the agent itself if it can read its own history. Include mistakes nobody complained about, such as a confident wrong answer, not only the ones that drew complaints. For cost, a simple scale works: 1 if the user rephrased and it recovered, 3 if it went to a person, 10 if a wrong answer was accepted, and 30 if it took a wrong action such as sending an email or moving money. For each top pattern, ask where it starts, since the fix may belong in a tool or a check rather than in the instructions."
check_it: "The reply should give one line per mistake naming the first thing that went wrong rather than the final symptom, show the groups with how often each appeared and its cost, and rank them by the two multiplied. It should suggest a fix for the top three and change nothing until you approve."
source: "Daniel Usvyat, Stop Fixing Agent Transcripts. Rank Failure Patterns Instead, Dec 11, 2026 (label the earliest point of failure, not the final wrong output; group failures into patterns and rank them by frequency times cost; suggested cost weights 1, 3, 10 and 30). https://squared.usqrd.com/p/stop-fixing-agent-transcripts-rank"
x_post_url: "https://x.com/StoneWaveLife/status/2132905162083598474"
---

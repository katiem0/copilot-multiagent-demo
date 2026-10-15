---
name: orchestrate-waitlist-feature
description: Run the end-to-end waitlist delivery workflow with explicit handoffs and verification.
agent: Delivery Orchestrator
tools: ['agent', 'read', 'search', 'execute']
---

Deliver the capacity-aware waitlist feature described in
[demo/waitlist-ticket.md](../../demo/waitlist-ticket.md).

Use the orchestrated delivery skill. Keep a compact shared context ledger,
delegate implementation rather than editing product files directly, run the
independent post-implementation reviews in parallel, allow at most one repair
loop, and finish with tests, lint, and build.

In the final response, show the orchestration trace, context updates, tool
evidence, release decision, and remaining risk.

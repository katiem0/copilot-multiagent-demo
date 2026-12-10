# Multi-agent orchestration foundations

This hands-on demo uses **Gatherly**, a small community event registration app,
to make Copilot customization and orchestration patterns concrete.

The app is intentionally familiar: browse local events, reserve seats, and get
a confirmation. One registration flow is also a realistic release candidate
with decisions spanning accessibility, privacy, testing, and maintainability.
That makes it useful for showing why focused agents can outperform one large,
unstructured prompt.

## What you will learn

- **Instructions** define durable repository rules.
- **Prompts** package repeatable tasks and output contracts.
- **Skills** provide discoverable, step-by-step domain playbooks.
- **Custom agents** combine a role, tools, and a focused perspective.
- **Orchestration** coordinates agents through bounded tasks and explicit
  handoffs.

> Instructions define the rules. Prompts define the task. Skills define the
> process. Custom agents define the perspective. Orchestration defines the
> teamwork.

## Run Gatherly

Requirements: Node.js 22 or later and VS Code with GitHub Copilot.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To verify the repository:

```bash
npm test
npm run lint
npm run build
```

### Run Python in the VS Code terminal (optional)

Gatherly and its demos use Node.js; Python isn't required. To run a separate
Python script on macOS, open **Terminal → New Terminal** in VS Code and check:

```bash
python3 --version
```

If that prints a version, you're ready. If Python 3 is missing, run
`brew install python` if you use Homebrew, or use the
[Python.org macOS installer](https://www.python.org/downloads/macos/).
Open a fresh terminal after installation and check the version again.

```bash
python3 -c 'print("Python works")'
python3 path/to/script.py
```

Replace `path/to/script.py` with your script's path. The VS Code Python
extension is optional when running `python3` directly in the terminal.

## Try it yourself

After the presentation, use the
[participant guide](demo/participant-guide.md) to run each workflow yourself.

| Stage | What changes | Pattern |
|---|---|---|
| 1. Baseline | A simple review with only repository context | Single agent |
| 2. Layered customization | Add a prompt, instructions, and a skill | Context layering |
| 3. Specialist review | Delegate accessibility, privacy, and test reviews | Parallel fan-out / fan-in |
| 4. Feature delivery | Research, implement, and verify a small UI change | Sequential coordinator / worker |

## Try the end-to-end workflow

The **Delivery Orchestrator** combines the foundation patterns into one
end-to-end delivery system. It coordinates discovery, delegated
implementation, parallel evaluation, one bounded repair loop, and final
verification for a capacity-aware waitlist feature.

- [Participant guide](demo/participant-guide.md)
- [Waitlist feature ticket](demo/waitlist-ticket.md)
- [Handoff contracts](demo/handoff-contracts.md)

Run the full workflow in a new Copilot chat:

```text
/orchestrate-waitlist-feature
```

## Compare models on Gatherly code

Use one disposable Gatherly checkout in one VS Code window. Start a fresh
chat for each model and save the first model's edits before running the
second against the same starting code. For a small refactor, simplify the
spot options in
[RegistrationForm.tsx](src/components/RegistrationForm.tsx) without changing
behavior. For diagnosis, use the same
[registration form test](src/components/RegistrationForm.test.tsx) for both
models: expect `updatesOptIn: false` when the checkbox is untouched, then
find and fix why it fails. Keep the changed expectation between diagnosis
runs, but put it back before the team review. Neither exercise needs another repo.

```bash
npm test -- src/components/RegistrationForm.test.tsx --silent
```

## Compare models by reviewer role

**Assign jobs first, then choose models.** Use the same registration review
and read-only roles in both runs. The `model-selection-demo` branch gives each
reviewer a model preference; the baseline at `699ba47` leaves the reviewers
unpinned.

| Role | Configured model | Why |
|---|---|---|
| [Test Reviewer](.github/agents/test-reviewer.agent.md) | Claude Haiku 5.5 | Map assertions to requirements in a bounded review. |
| [Accessibility Reviewer](.github/agents/accessibility-reviewer.agent.md) | GPT-5.3-Codex | Trace interaction, semantics, and focus across the form. |
| [Privacy Reviewer](.github/agents/privacy-reviewer.agent.md) | GPT-6.2 Astra | Trace how the form handles consent and where registration data goes. |
| [Release Coordinator](.github/agents/release-coordinator.agent.md) | Select GPT-6.2 Astra manually | Reconcile findings and make one release decision. |

**Run the review:** Open this branch in the VS Code Local harness. Start a
fresh chat, select **Release Coordinator** and **GPT-6.2 Astra**, then paste
the prompt below. Watch for the three reviewer tasks in the Chat activity.

> Review demo/registration-ticket.md against src/components/RegistrationForm.tsx
> and src/components/RegistrationForm.test.tsx. Read src/App.tsx only if needed
> for modal behavior.
>
> Delegate one read-only review each to the Accessibility, Privacy, and Test
> Reviewers, in parallel if possible. Don't use other workers, edit files, run
> terminal commands, or submit the form.
>
> Combine the findings into a release decision with evidence, blockers, the
> next action, and anything unverified.

**Show what ran and what came back:** Open the run details to verify each
worker's model and confirm they only read or searched. Then point to the
coordinator's decision and check one finding against the
[registration ticket](demo/registration-ticket.md) and source. The agent
file shows a preference, not what ran. If the model isn't visible, say
**configured, not confirmed**.

**Compare fairly:** Keep the live demo to one review. For a comparison,
rehearse the baseline in a separate checkout of `699ba47` with the same prompt,
coordinator model, harness, and tools. Verify the worker models and label that
evidence **rehearsal**. Compare verified findings, time to a decision, and
total usage including workers and retries. Don't count worker usage twice or
estimate missing usage; write **unavailable**. Without a verified baseline,
describe the live result without claiming savings or improved quality.

### Pinned models: effort, context, and speed

**CONCEPT:** Choosing a model does not choose every execution setting. These
are separate from Auto's routing tier and Fusion's orchestration effort.
Pinning a favorite in the picker only changes its position; an agent's
`model:` sets a preference. Neither alone fixes effort, context, or speed.

Open the model picker, select the model, then open its **>** configuration
submenu. Use **Chat: Manage Language Models** to inspect context capabilities;
use the chat's context-window control to inspect actual usage. Availability
depends on the model, provider, harness, plan, and policy. Check each model:
VS Code remembers effort and context settings, including across new chats.

| Control | Options to explain, when offered | When to choose |
|---|---|---|
| Thinking effort | Default/adaptive; lower (`low`); balanced (`medium`); deeper (`high`); highest (`xhigh` / `max`, model-dependent) | Start at the recommended default. Lower only when checks show quality holds; raise when a bug is hard to reproduce or evidence points to several possible causes. |
| Context capacity | Default window; extended **1M tokens** on supported Copilot models | Keep default for these few-file tasks. Extend only when necessary relevant material will not fit; first remove unrelated history or compact. Capacity is not current usage and does not load the repository. |
| Speed/service mode | Default; a faster option only if this client/model exposes it | Use a faster mode for latency-sensitive work when its displayed cost is justified. It is not the same as lowering effort or choosing a lighter model. Do not promise a universal Fast switch. |

#### Apply the controls to this team's models

The [Copilot capability table](https://docs.github.com/en/copilot/reference/ai-models/supported-models#models-with-extended-capabilities)
lists **configurable reasoning and extended 1M context for all three models**
(checked 10 December 2026). It does not enumerate every picker label or speed
mode. Provider API capabilities below are background, not proof of Copilot UI
availability or defaults.

| Model / role | Effort guidance | Context and speed guidance |
|---|---|---|
| Claude Haiku 5.5 / tests | Provider documents `low`, `medium`, `high`, `xhigh`, `max`, with API default `medium`. Start at VS Code's recommended default; try lower only if coverage findings stay complete. | Default context for this bounded packet. A lightweight model is already a speed-oriented choice; check rather than assume a separate speed mode. |
| GPT-5.3-Codex / accessibility | Provider documents `low`, `medium`, `high`, `xhigh`. Start at the client default; consider higher effort for difficult focus or interaction reasoning. | Default context for the form and relevant modal code. Inspect any speed option; do not infer one from the model name. |
| GPT-6.2 Astra / privacy and coordination | Use the client default initially; raise a supported level for ambiguous data flow or conflicting findings. Copy the actual supported levels from the menu; do not assume `none` is valid. | Default context for this review; extend for genuinely necessary broader evidence. OpenAI documents Fast/Ultrafast API service options, but these are not confirmed Copilot controls or Copilot prices. |

**Poll-aligned walkthroughs (keep the core comparison unchanged):**

- **Poll 1A:** Explain Auto/Fusion, then contrast their settings with one
  pinned-model submenu. **1B:** Match model profiles to tasks, then explain
  why these tasks use default context and effort. **1C:** Keep one model fixed,
  show its supported effort levels, then point to context and any speed mode.
- **Poll 2A:** Separate a speed setting from measured time to verified
  completion. **2B:** Inspect displayed usage/cost and explain that extra
  reasoning or more supplied context can cost more. **2C:** Verify the result
  against criteria before recommending a different setting.
- **Poll 3A:** Use one worker's task and run details to distinguish role from
  model. **3B:** Show what the Test Reviewer returned and why the lighter
  model may be enough for that check. **3C:** Compare intended and actual
  worker models and settings; mark unexposed values **unavailable**.

**Before timing:** Record exact model ID/provider, harness, effort, context
capacity and starting usage, speed mode, and whether each value is observed or
unavailable. Start fresh with identical supplied files and history. Keep
effort, context, and speed comparable where supported; record model-specific
defaults or unavoidable differences. Restore any demonstration-only changes
before the measured runs. A settings experiment is a separate run, not part
of a pure model comparison.

The agent files intentionally pin only models. Do not assume the coordinator's
picker settings propagate to workers. Verify worker settings independently;
only add a supported `reasoning-effort` value after checking the chosen
harness's completions and actual execution.

Sources:
[VS Code model controls](https://code.visualstudio.com/docs/agent-customization/language-models#_configure-thinking-effort-and-context-size),
[context and reasoning](https://code.visualstudio.com/docs/agents/concepts/language-models),
[Haiku effort](https://platform.claude.com/docs/en/build-with-claude/effort),
[Codex model](https://developers.openai.com/api/docs/models/gpt-5.3-codex),
[Astra model](https://developers.openai.com/api/docs/models/gpt-6.2-astra),
[agent configuration](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference).

## Repository map

```text
.github/
  agents/         Focused workers and coordinators
  prompts/        Reusable slash-command workflows
  skills/         Playbooks plus an invocation-disabled advanced example
  copilot-instructions.md
demo/
  participant-guide.md Self-guided exercises for participants
  handoff-contracts.md Agent-to-agent context contract examples
  registration-ticket.md Acceptance criteria for the registration flow
  waitlist-ticket.md   Acceptance criteria for the waitlist workflow
src/
  components/     Event cards and the registration feature
  data/           Synthetic event data
```

The invocation-disabled
[`release-evidence-example`](.github/skills/release-evidence-example/SKILL.md)
skill shows how a larger skill can bundle a deterministic script, detailed
references, and a reusable report template. It is reference material and is
not part of the live demo workflow.

## Safe demo practices

- All people, events, and email addresses in this repository are synthetic.
- Review agent output before applying changes.
- Give workers narrow goals, allowed actions, and expected return formats.
- Keep implementation and verification separate when independent review matters.
- Use tests and builds as objective stop conditions.

## Current product setup

The orchestration demos use the VS Code **Local** agent harness and its
`runSubagent` tool. In Chat, select **Local**, choose **Agent**, and ensure
**Run Subagent** is enabled under **Configure Tools**. Agent names are
case-sensitive.

References:

- [Custom agents in VS Code](https://code.visualstudio.com/docs/agent-customization/custom-agents)
- [Subagents in VS Code](https://code.visualstudio.com/docs/agents/run/subagents)
- [Prompt files in VS Code](https://code.visualstudio.com/docs/agent-customization/prompt-files)
- [Agent Skills in VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills)

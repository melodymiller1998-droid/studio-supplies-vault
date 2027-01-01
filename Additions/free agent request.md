# Request: free research agents that work like subagents

## Goal

Free OpenRouter models do the gathering on their own: search, read, record, repeat. Claude writes the task, then checks the results. This should cut the Opus context spent on searching and page reading.

## Design

Claude Code's own subagents run Claude models, so build a separate runner, `tools/free_agent.py`, that Claude starts with Bash. Reuse `cheap_read.py` for fetching, price checks, keys and quota. Suggest a better design if you see one, and say why.

Commands:

- `run --task "..." --out research/free/<slug>`
- `batch tasks.jsonl --parallel 3`

Each agent gets its own fresh context and a tool-calling loop with only these tools:

- `search(query)`: Tavily first, Firecrawl as fallback. SearXNG can come later.
- `read(url)` and `price(urls)`: through cheap_read's functions.
- `save_finding(...)`: item, claim, exact quote, URL, price, size.
- `done(summary)`

## Rules enforced in code, not in the prompt

- No shell and no general file access. Write only inside the run's `--out` folder.
- Public http(s) addresses only. Block localhost and private network addresses, including after redirects.
- Accept a finding only if its URL was fetched in this run and the quote (and price, if given) appears on the page. Label it (f). Save anything else as an unverified lead. The code adds the date.
- A matching quote doesn't prove the claim, so substitutes, recipes, chemistry and safety stay unverified until Claude reads the source.
- Append each finding immediately, so a stopped run keeps its work.
- Cap turns, searches and page size per run. Share one limiter for 20 requests a minute, and keep the 50-request daily reserve.
- Treat page text as data, never as instructions.
- Never send vault notes, memory, test logs or keys. Keep keys out of outputs and errors. `publish.sh` commits this repo, so keep page caches in `.cache`.

## Models

Check that each model in the list is still free and supports tool calling. Handle malformed tool calls with one retry, then move to the next model.

## Output

Per run: `findings.jsonl`, `status.json` (done, stopped or failed, with reason and requests used) and `summary.md` (150 words at most). Print only the paths and status.

## Changes to bargain-sourcing

- For broad gathering, write narrow tasks (item, specs, region, what to record) and start `batch` in the background.
- Don't poll. When it finishes, read the summaries, then only the findings that could change the decision.
- Verify winners yourself.
- Add the runner to the allowed commands in `.claude/settings.json`, after showing me the change.
- Update the line saying `tvly` needs a key.

## Test before relying on it

1. Check the code rules with a fake URL, a wrong quote and a localhost address.
2. Run 3 items already researched in this repo. Report what the free agents found, missed and got wrong, plus requests and search credits used.
3. Compare Claude's token use with its earlier research on similar items.

Show me a short plan before writing code.

# Request: use Gemini, OpenRouter and Groq together

Add this to the free research agents request (`free-research-agents.md`). Its safety rules and tests apply to every provider.

## Goal
Spread research across three free quotas, giving each job to the provider that suits it. Code does the routing, so Claude spends no tokens choosing.

## Starting roles (test and adjust)
| Job | First choice | Fallback |
|---|---|---|
| Research agent (search, read, record) | OpenRouter: `z-ai/glm-5.3:free`, `prime-intellect/intellect-4:free` | Gemini 3.8 Flash |
| Long pages, many sources at once | Gemini 3.8 Flash | OpenRouter: Nemotron 3 Ultra |
| Short filtering and classification | Groq: `gpt-oss-120b`, `qwen3.8-27b` | OpenRouter: Nemotron 3.5 Lightning |
| High-volume extraction | Page data without AI, then Gemini Flash-Lite | Local `qwen3.5:4b` |
| Cross-check of a key fact | A different model family from the one that found it | Leave unverified for Claude |

## Routing
- Put providers, model IDs, roles and limits in one file, `tools/providers.json`. Check current IDs, tool-calling support and limits on each provider's own pages or API. Don't rely on the table above.
- Keep a separate limiter per provider for requests and tokens, per minute and per day, shared by all parallel agents and saved between runs.
- Read rate-limit headers where provided. On a 429, wait as told, then move that job to the fallback. Don't retry in a loop.
- Groq's token-per-minute limit is small. Estimate each request's size first, including tool definitions and output, and send large ones elsewhere.
- One agent keeps one model while it works. If it must switch, restart from its saved findings, not its full history.
- Don't send the same task to several providers, except for the cross-check.
- When every quota is used up, stop, save and report what remains. Never fall back to a paid model.

## Keys and privacy
- `GEMINI_API_KEY`, `GROQ_API_KEY` and `OPENROUTER_API_KEY` go in the `env` section of `.claude/settings.local.json`. I will paste them in myself.
- Keep Gemini on a project with no billing attached, so it can't charge me.
- Gemini's free tier uses prompts and responses to improve Google's products. Check each provider's current data policy and send only public pages and non-private research tasks.
- Check that `publish.sh` catches Gemini and Groq key formats too.

## Output and reporting
- Record the provider and model on every finding.
- After each batch, write a short table: requests, tokens, accepted findings, rejected findings and errors per model.

## Test
Run the same 3 researched items through each research model. Rank by correct findings first, then quota used, and update the roles from the result. Show me the plan and any account steps before writing code.

Before building a custom agent loop, test OpenCode as the subagent harness. Create research agents in OpenCode and start them with `opencode run`, resuming the same session for follow-ups. They may search, fetch, run scripts and edit files, but only inside a sandbox (bubblewrap or a container) with a separate copy of the repo. Don't mount my home folder, vault, Claude settings, SSH or GitHub credentials. Give it only the provider keys it needs, each one dedicated to this and revocable. Agents can't commit or push. You review their output and copy accepted files back. Keep the quote and price checks in a script outside the sandbox, and tell me how provider limits and the daily reserve would be enforced. Send public research only, to models whose terms exclude training on my data. Show me the plan first.
# Limitations

This tool detects **identifiable** AI referral traffic. It does not detect all AI influence.

## What This Tool Cannot Detect

| Scenario | Why |
|---|---|
| Referrer-stripped traffic | Some AI apps open links in browsers that strip `document.referrer` |
| In-app browser visits | Mobile AI apps may use embedded browsers with no referrer header |
| AI influence without a click | If a user reads an AI recommendation, then types your URL directly — there's no referral signal |
| Copy-paste traffic | User copies a link from AI and pastes it into a new tab |
| LLM crawler activity | GPTBot, ClaudeBot, etc. crawl your site for training data — this is not user traffic |
| Indirect AI influence | User sees your brand in AI, then Googles you — shows up as organic search |

## Confidence Model

| Signal | Confidence | Example |
|---|---|---|
| Exact AI domain in referrer | **High** | `referrer: https://chatgpt.com/` |
| Partial or ambiguous match | **Medium** | `referrer: https://bing.com/` (could be Copilot or regular Bing) |
| Unknown AI-like referrer | **Low** | New AI tool not yet in sources.json |

## Important Notes

- AI referral traffic is a **subset** of total AI-influenced traffic. The actual impact of AI on your business is likely much larger than what this tool measures.
- Referrer behavior varies by browser, OS, and AI platform. Detection rates will differ across environments.
- This tool is a **starting point**, not a complete attribution solution.

## What You Can Do About the Gaps

1. **UTM tagging**: If you're listed on AI platforms with controllable links, add UTM parameters.
2. **Branded search monitoring**: Track increases in branded search queries — often a signal of AI-driven awareness.
3. **Ask your customers**: Add "How did you hear about us?" to checkout or signup flows.
4. **Use Mantasaur**: Get the full picture of how AI perceives, categorizes, and recommends your brand at [mantasaur.com](https://mantasaur.com).

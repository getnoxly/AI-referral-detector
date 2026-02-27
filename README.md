# 🦖 Mantasaur AI Referral Detector

**Traditional analytics are blind to AI traffic. This fixes that.**

When ChatGPT or Perplexity recommends your product, Google Analytics labels it as `Direct` or generic `Referral`. This lightweight, open-source script identifies exactly which AI sent the visitor — and whether they landed for research or a direct product recommendation.

No cookies. No fingerprinting. No dependencies. Just referrer detection that works.

---

## Why This Exists

AI-driven traffic to US retail sites [grew **4,700% YoY** as of July 2025](https://business.adobe.com/blog/generative-ai-powered-shopping-rises-with-traffic-to-retail-sites). ChatGPT processes roughly [**50 million shopping queries per day**](https://www.linkedin.com/pulse/chatgpt-now-processing-50-million-shopping-queries-daily-goflow360-ihdkc/). Yet most analytics tools can't tell you if a single visit came from AI.

If you can't measure it, you can't optimize for it.

---

## Quick Start

Add this to your `<head>`:

```html
<script
  src="https://cdn.jsdelivr.net/gh/mantasaur/ai-referral-detector/detector.js"
  data-project="MY_STORE"
  data-endpoint="https://your-api.com/ingest">
</script>
```

That's it. The script will:

1. Read `document.referrer`
2. Match it against known AI domains (ChatGPT, Perplexity, Gemini, Claude, Copilot, DeepSeek, Grok, Meta AI)
3. Classify intent (`research` vs `product_discovery`)
4. Send a structured event to your endpoint

---

## Detected Sources

| Source | Domains | Confidence |
|---|---|---|
| ChatGPT | `chatgpt.com`, `chat.openai.com` | High |
| Perplexity | `perplexity.ai` | High |
| Gemini | `gemini.google.com` | High |
| Claude | `claude.ai` | High |
| DeepSeek | `deepseek.com`, `chat.deepseek.com` | High |
| Meta AI | `meta.ai` | High |
| Bing / Copilot | `bing.com`, `copilot.microsoft.com` | Medium |
| Grok | `grok.com`, `x.com/i/grok` | Medium |
| You.com | `you.com` | Medium |

Add your own sources by editing `sources.json`.

---

## Event Payload

Every detected AI referral produces a structured payload:

```json
{
  "project_id": "MY_STORE",
  "source": "chatgpt",
  "intent": "product_discovery",
  "confidence": "high",
  "url": "https://yoursite.com/products/widget",
  "referrer": "https://chatgpt.com/",
  "version": "1.1",
  "timestamp": "2026-02-26T14:30:00.000Z"
}
```

---

## Server Example

A minimal Express server is included to get started:

```bash
npm install express
node server-example.js
```

This gives you:
- `POST /ingest` — receives events from the detector
- `GET /dashboard` — returns a JSON summary of AI referrals by source

Replace with your own database or pipe into your existing analytics stack.

---

## Debug Mode

Add `?mantasaur_debug=true` to any page URL to see detections in the browser console.

---

## File Structure

```
ai-referral-detector/
├── detector.js          # Drop-in client-side script
├── sources.json         # AI source definitions (editable)
├── server-example.js    # Minimal ingest server
├── limitations.md       # What this tool can and cannot detect
├── LICENSE              # MIT
└── README.md
```

---

## Limitations

This tool detects **identifiable** AI referral traffic only. It cannot detect referrer-stripped visits, in-app browsers, copy-paste traffic, or indirect AI influence (user sees your brand in AI, then Googles you).

AI referral traffic is a **subset** of total AI-influenced traffic. The actual impact is likely much larger.

See [limitations.md](./limitations.md) for the full breakdown.

---

## Extending

- **Add new AI sources**: Edit `sources.json` and add domains
- **Connect to GA4**: Fire a custom event using `window.__mantasaur_ai_referral`
- **Build dashboards**: Pipe the `/ingest` endpoint into your BI tool
- **Shopify**: Add the script via theme.liquid `<head>` tag

---

## Use Cases

- **E-commerce stores** measuring AI-driven shopping traffic
- **SaaS companies** tracking AI-referred signups
- **SEO teams** benchmarking AI vs organic referral volume
- **Publishers** tracking ChatGPT citation traffic

---

## Privacy

- No cookies
- No fingerprinting
- No personal data collection
- You control where the data goes
- Fully transparent, auditable logic

---

## Contributing

PRs welcome. Especially:
- New AI source domains
- Detection improvements
- Integration examples (GA4, Segment, Shopify, WordPress)

---

## Roadmap

- [ ] Community-maintained AI source list with auto-updates
- [ ] CLI tool for testing referral detection locally
- [ ] Public anonymized AI referral dataset
- [ ] WordPress plugin
- [ ] Shopify app integration

---

## Maintained By

Built and maintained by [Mantasaur](https://mantasaur.com) — the AI Visibility & Recommendation Intelligence platform for e-commerce and SaaS.

This tool answers **"did AI send me traffic?"**
Mantasaur answers **"why isn't AI sending me MORE traffic?"**

→ [Get your free AI Visibility Score](https://mantasaur.com)

---

## License

MIT — use it however you want.

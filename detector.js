/**
 * Mantasaur AI Referral Detector v1.1
 * Identifies traffic from AI assistants (ChatGPT, Perplexity, Gemini, Claude, etc.)
 *
 * Traditional analytics label AI referrals as "Direct" or generic "Referral".
 * This script decodes the actual source and classifies intent.
 *
 * @author Mantasaur Team
 * @license MIT
 * @see https://github.com/mantasaur/ai-referral-detector
 */

(function () {
  const script = document.currentScript;
  const PROJECT_ID = script?.getAttribute("data-project") || "anonymous";
  const ENDPOINT = script?.getAttribute("data-endpoint");
  const SOURCES_URL =
    script?.getAttribute("data-sources") || "./sources.json";

  const referrer = document.referrer;
  if (!referrer) return;

  async function loadSources() {
    try {
      const response = await fetch(SOURCES_URL);
      return await response.json();
    } catch (err) {
      // Fallback to basic detection if sources.json fails to load
      return [
        {
          name: "chatgpt",
          domains: ["chatgpt.com", "chat.openai.com"],
          confidence: "high",
        },
        {
          name: "perplexity",
          domains: ["perplexity.ai"],
          confidence: "high",
        },
      ];
    }
  }

  function classify(ref, sources) {
    for (const source of sources) {
      if (source.domains.some((domain) => ref.includes(domain))) {
        return {
          source: source.name,
          confidence: source.confidence || "high",
          intent:
            window.location.pathname === "/"
              ? "research"
              : "product_discovery",
        };
      }
    }
    return null;
  }

  async function init() {
    const sources = await loadSources();
    const result = classify(referrer, sources);

    if (!result) return;

    const payload = {
      project_id: PROJECT_ID,
      source: result.source,
      intent: result.intent,
      confidence: result.confidence,
      url: window.location.href,
      referrer: referrer,
      version: "1.1",
      timestamp: new Date().toISOString(),
    };

    // Send to your endpoint
    if (ENDPOINT) {
      if (navigator.sendBeacon) {
        navigator.sendBeacon(ENDPOINT, JSON.stringify(payload));
      } else {
        fetch(ENDPOINT, {
          method: "POST",
          body: JSON.stringify(payload),
          keepalive: true,
        });
      }
    }

    // Expose to window for external access
    window.__mantasaur_ai_referral = payload;

    // Debug mode
    if (window.location.search.includes("mantasaur_debug=true")) {
      console.log("%c🦖 Mantasaur AI Detection", "font-size:14px;font-weight:bold;", payload);
    }
  }

  init();
})();

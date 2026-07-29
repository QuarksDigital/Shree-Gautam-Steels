/**
 * Renders a JSON-LD graph into the document.
 *
 * Uses a plain <script type="application/ld+json"> so the markup is present in
 * the server-rendered HTML — crawlers that do not execute JavaScript (Bingbot's
 * fallback pass, GPTBot, ClaudeBot, PerplexityBot, Applebot, social unfurlers)
 * still read it. The `<` escape prevents any `</script>` in the data from
 * closing the tag early.
 */
export default function JsonLd({
  data,
  id,
}: {
  data: Record<string, unknown>;
  id?: string;
}) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

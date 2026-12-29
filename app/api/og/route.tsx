import { ImageResponse } from "next/og";
import { MAX_OG_PROMPT_CHARS } from "@/lib/input-limits";
import { enforceRateLimit } from "@/lib/server-rate-limit";

export async function GET(request: Request) {
  const limited = await enforceRateLimit("ogImage", request.headers);
  if (limited) return limited;

  const { searchParams } = new URL(request.url);
  const rawPrompt = searchParams.get("prompt");
  const prompt =
    rawPrompt && rawPrompt.length > MAX_OG_PROMPT_CHARS
      ? rawPrompt.slice(0, MAX_OG_PROMPT_CHARS - 3) + "..."
      : rawPrompt;

  // Cyanotype blueprint sheet: grid paper, white ink, safety-orange rule.
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "64px 80px",
          color: "#ECF5FF",
          backgroundColor: "#0E3666",
          backgroundImage:
            "linear-gradient(rgba(168,214,255,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(168,214,255,0.16) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>
          Sketch2App
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.1,
            maxWidth: 1000,
          }}
        >
          {prompt || "Sketch it. Ship it."}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{ display: "flex", width: 160, height: 6, background: "#FF8C50" }}
          />
          <div style={{ display: "flex", fontSize: 28, color: "#A6C8EC" }}>
            Sketch to working React app
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        "Cache-Control":
          "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
      },
    },
  );
}

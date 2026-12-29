// Offline stand-in for the LLM providers: a tiny OpenAI-compatible server.
// Run `pnpm mock-llm`, then start the app with LLM_BASE_URL=http://localhost:3999
// to click through the whole flow (sketch upload, streaming, versions) with
// no API keys. Never used in production.
import http from "node:http";

const PORT = Number(process.env.MOCK_LLM_PORT ?? 3999);
let edits = 0;

function appFile(title: string, accent: string) {
  return [
    "Here is your app.",
    "",
    "```tsx{path=src/App.tsx}",
    'import { useState } from "react";',
    "",
    "export default function App() {",
    "  const [count, setCount] = useState(0);",
    "  return (",
    '    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-50 p-8">',
    `      <h1 className="text-4xl font-bold text-slate-900">${title}</h1>`,
    '      <p className="text-6xl font-mono" data-testid="count">{count}</p>',
    '      <div className="flex gap-3">',
    `        <button className="rounded-lg ${accent} px-4 py-2 text-white" onClick={() => setCount((c) => c + 1)}>Add one</button>`,
    '        <button className="rounded-lg border px-4 py-2" onClick={() => setCount(0)}>Reset</button>',
    "      </div>",
    "    </main>",
    "  );",
    "}",
    "```",
  ].join("\n");
}

function reply(messages: { role: string; content: unknown }[]): string {
  const last = messages.at(-1);
  const text = JSON.stringify(last?.content ?? "");
  if (text.includes("image_url")) {
    return "A tally counter app. Large title 'Tally' at the top, a big number in the middle, and two buttons below: 'Add one' (filled, primary) and 'Reset' (outlined).";
  }
  if (messages[0]?.content?.toString().includes("3-5 word title")) {
    return "Tally Counter App";
  }
  const isFollowUp = messages.filter((m) => m.role === "assistant").length > 0;
  if (isFollowUp) edits++;
  return isFollowUp
    ? appFile(`Tally v${edits + 1}`, "bg-emerald-600")
    : appFile("Tally", "bg-blue-600");
}

http
  .createServer((req, res) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", async () => {
      if (!req.url?.endsWith("/chat/completions")) {
        res.writeHead(404).end();
        return;
      }
      const params = JSON.parse(body || "{}");
      const content = reply(params.messages ?? []);
      const base = {
        id: "mock",
        created: Math.floor(Date.now() / 1000),
        model: params.model ?? "mock",
      };
      if (!params.stream) {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(
          JSON.stringify({
            ...base,
            object: "chat.completion",
            choices: [
              {
                index: 0,
                finish_reason: "stop",
                message: { role: "assistant", content },
              },
            ],
          }),
        );
        return;
      }
      res.writeHead(200, { "content-type": "text/event-stream" });
      const send = (delta: object, finish: string | null = null) =>
        res.write(
          `data: ${JSON.stringify({
            ...base,
            object: "chat.completion.chunk",
            choices: [{ index: 0, delta, finish_reason: finish }],
          })}\n\n`,
        );
      send({ role: "assistant", content: "" });
      for (let i = 0; i < content.length; i += 40) {
        send({ content: content.slice(i, i + 40) });
        await new Promise((r) => setTimeout(r, 15));
      }
      send({}, "stop");
      res.end("data: [DONE]\n\n");
    });
  })
  .listen(PORT, () => console.log(`mock LLM on http://localhost:${PORT}`));

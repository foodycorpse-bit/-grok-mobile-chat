export const runtime = "nodejs";

export async function POST(request) {
  try {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) {
      return Response.json({ error: "The server is missing its XAI_API_KEY environment variable." }, { status: 500 });
    }

    const body = await request.json();
    const messages = body?.messages;
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 100) {
      return Response.json({ error: "Send between 1 and 100 chat messages." }, { status: 400 });
    }

    const safeMessages = messages.map((message) => {
      if (!["user", "assistant"].includes(message?.role) || typeof message?.content !== "string") {
        throw new Error("Invalid message format.");
      }
      return { role: message.role, content: message.content.slice(0, 20000) };
    });

    const upstream = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.XAI_MODEL || "grok-4.7",
        messages: safeMessages,
        stream: false
      }),
      cache: "no-store"
    });

    const raw = await upstream.text();
    let data = {};
    try { data = raw ? JSON.parse(raw) : {}; } catch { data = {}; }

    if (!upstream.ok) {
      const detail = data?.error?.message || data?.error || data?.message || raw || "No error details returned.";
      return Response.json({
        error: `xAI returned HTTP ${upstream.status}: ${String(detail).slice(0, 700)}`
      }, { status: upstream.status });
    }

    const reply = data?.choices?.[0]?.message?.content;
    if (typeof reply !== "string") {
      return Response.json({ error: "The xAI API returned an unexpected response format." }, { status: 502 });
    }
    return Response.json({ reply });
  } catch (error) {
    return Response.json({ error: error.message || "Unable to process the request." }, { status: 500 });
  }
}

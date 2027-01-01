"use client";

import { useState } from "react";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(event) {
    event.preventDefault();
    const text = input.trim();
    if (!text || busy) return;

    const nextMessages = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setBusy(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "The request failed.");
      setMessages([...nextMessages, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand-mark">✳</div>
        <div>
          <h1>Grok Chat</h1>
          <p>Powered by xAI API</p>
        </div>
        <button className="clear" onClick={() => { setMessages([]); setError(""); }} disabled={busy}>Clear</button>
      </header>

      <section className="conversation" aria-live="polite">
        {messages.length === 0 && (
          <div className="welcome">
            <div className="welcome-icon">✳</div>
            <h2>What’s on your mind?</h2>
            <p>Ask a question to start chatting with Grok.</p>
          </div>
        )}
        {messages.map((message, index) => (
          <article className={`message ${message.role}`} key={index}>
            <span className="role">{message.role === "user" ? "You" : "Grok"}</span>
            <p>{message.content}</p>
          </article>
        ))}
        {busy && <div className="typing">Grok is thinking…</div>}
        <div />
      </section>

      {error && <p className="error">{error}</p>}
      <form className="composer" onSubmit={sendMessage}>
        <textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }
          }}
          placeholder="Message Grok…"
          rows={1}
          disabled={busy}
        />
        <button type="submit" disabled={busy || !input.trim()} aria-label="Send message">↑</button>
      </form>
      <footer>Responses use your xAI API account and may incur charges.</footer>
    </main>
  );
}
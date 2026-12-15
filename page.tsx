"use client";

import { FormEvent, useState } from "react";
type ChatMessage = { role: "user" | "assistant"; text: string };
const starterQuestions = [
  "Please introduce this candidate.",
  "What are the candidate's strongest skills?",
  "Explain one project in simple terms.",
  "What entry-level roles could suit this candidate?"
];

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", text: "Hello! I’m this candidate’s AI resume assistant. Ask me about education, skills, projects, internships or target roles." }
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    const nextMessages = [...messages, { role: "user" as const, text: trimmed }];
    setMessages(nextMessages); setInput(""); setBusy(true); setError("");
    try {
      const response = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: nextMessages.slice(-7).map((item) => ({ role: item.role, text: item.text }))
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "The assistant could not respond. Please try again.");
      setMessages((current) => [...current, { role: "assistant", text: data.answer }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); void sendMessage(input);
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand-mark">AI</div>
        <div><p className="eyebrow">GRADUATE PORTFOLIO PROJECT</p><strong>My AI Resume Assistant</strong></div>
        <span className="live-pill">Public profile</span>
      </header>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">A RESUME THAT CAN ANSWER QUESTIONS</p>
          <h1>Meet <span>the candidate</span>.</h1>
          <p className="intro">Explore this candidate’s education, skills and projects. Ask the AI assistant questions and get answers grounded in the profile information.</p>
          <div className="hero-tags"><span>Graduate profile</span><span>Gemini AI</span><span>Public link</span></div>
        </div>
        <aside className="profile-card">
          <div className="avatar">YN</div><h2>Your Name</h2><p>Recent Graduate · Aspiring Professional</p>
          <div className="profile-note">Personalise this profile by editing <code>public/resume.md</code> in GitHub.</div>
        </aside>
      </section>
      <section className="chat-section">
        <div className="section-heading">
          <div><p className="eyebrow">INTERACTIVE RESUME</p><h2>Ask me about this candidate</h2><p>Answers are based on the resume profile provided.</p></div>
          <button className="reset-button" onClick={() => { setMessages([{ role: "assistant", text: "Hello! I’m this candidate’s AI resume assistant. Ask me about education, skills, projects, internships or target roles." }]); setError(""); }}>Reset chat</button>
        </div>
        <div className="chat-card">
          <div className="suggestions">{starterQuestions.map((question) => <button key={question} onClick={() => void sendMessage(question)} disabled={busy}>{question}</button>)}</div>
          <div className="message-list" aria-live="polite">
            {messages.map((message, index) => <div className={`message-row ${message.role}`} key={index}>
              <div className="message-avatar">{message.role === "assistant" ? "AI" : "You"}</div><div className="bubble">{message.text}</div>
            </div>)}
            {busy && <div className="message-row assistant"><div className="message-avatar">AI</div><div className="bubble typing">Thinking…</div></div>}
          </div>
          {error && <p className="error-message">{error}</p>}
          <form className="composer" onSubmit={handleSubmit}>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about education, skills, projects…" maxLength={1200} aria-label="Your question" />
            <button type="submit" disabled={busy || !input.trim()}>{busy ? "Sending…" : "Send"}</button>
          </form>
          <p className="privacy-note">This is a public demo. Do not enter confidential, financial, identity or other sensitive information.</p>
        </div>
      </section>
      <footer><span>Built with GitHub · Gemini · Vercel</span><span>Candidate profile is maintained by its owner.</span></footer>
    </main>
  );
}

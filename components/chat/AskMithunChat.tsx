"use client";

import { FormEvent, useState } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type ChatResponse = {
  answer?: string;
  error?: string;
};

const suggestedQuestions = [
  "What projects best show Mithun's software engineering skills?",
  "Summarize Mithun's AI healthcare research.",
  "What makes Mithun a strong fit for a startup?",
];

export function AskMithunChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hp, setHp] = useState(""); // honeypot — non-semantic name to dodge autofill

  async function askQuestion(question: string) {
    const message = question.trim();
    if (!message || isLoading) return;

    const recentHistory = messages.slice(-8);
    setMessages((current) => [...current, { role: "user", content: message }]);
    setInput("");
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history: recentHistory, hp }),
      });
      const data = (await response.json()) as ChatResponse;

      if (!response.ok || !data.answer) {
        throw new Error(data.error || "Ask Mithun could not answer right now.");
      }

      setMessages((current) => [
        ...current,
        { role: "assistant", content: data.answer as string },
      ]);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Ask Mithun could not answer right now.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void askQuestion(input);
  }

  return (
    <section aria-labelledby="chat-heading" className="shell pt-10 pb-16 md:pt-16 md:pb-[120px]">
      <div className="grid gap-x-6 gap-y-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-4">
          <h2 className="label" id="chat-heading">
            Start with a prompt
          </h2>
          <ul aria-label="Suggested questions" className="mt-3 border-t border-rule-strong">
            {suggestedQuestions.map((question) => (
              <li className="border-b border-rule" key={question}>
                <button
                  className="flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left text-[0.9375rem] leading-snug font-medium transition-colors hover:text-accent disabled:opacity-60"
                  disabled={isLoading}
                  onClick={() => void askQuestion(question)}
                  type="button"
                >
                  {question}
                  <span aria-hidden="true" className="font-mono text-accent">
                    →
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[0.875rem] leading-normal text-muted">
            Answers are grounded in the content published on this site. The guide may make
            mistakes; verify important details against the portfolio pages.
          </p>
        </div>

        <div className="tint-lavender overflow-hidden lg:col-span-8">
          <div
            aria-live="polite"
            aria-relevant="additions text"
            className="min-h-72 space-y-3 p-4 md:min-h-80 md:p-6"
          >
            {messages.length === 0 ? (
              <div className="flex min-h-60 items-center justify-center text-center md:min-h-64">
                <div className="max-w-sm">
                  <p className="font-serif text-[1.75rem] leading-tight italic">Ask a focused question.</p>
                  <p className="mt-2 text-[0.9375rem] leading-normal text-ink-soft">
                    I&apos;ll answer using only the verified portfolio content available here.
                  </p>
                </div>
              </div>
            ) : (
              messages.map((message, index) => (
                <div
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  key={`${message.role}-${index}`}
                >
                  <div
                    className={`max-w-[88%] rounded-[10px] px-4 py-3 text-[0.9375rem] leading-normal whitespace-pre-wrap sm:max-w-[78%] ${
                      message.role === "user"
                        ? "bg-[var(--btn-bg)] text-[var(--btn-fg)]"
                        : "bg-plot text-ink"
                    }`}
                  >
                    <span className="sr-only">{message.role === "user" ? "You: " : "Guide: "}</span>
                    {message.content}
                  </div>
                </div>
              ))
            )}

            {isLoading ? <p className="label">Ask Mithun is thinking...</p> : null}

            {error ? (
              <p
                className="rounded-[8px] border border-danger bg-plot px-4 py-3 text-[0.9375rem] leading-normal text-ink"
                role="alert"
              >
                {error}
              </p>
            ) : null}
          </div>

          <form className="relative border-t border-rule p-4 md:p-6" onSubmit={handleSubmit}>
            <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
              <label htmlFor="ask-mithun-hp">Leave this field empty</label>
              <input
                autoComplete="off"
                data-1p-ignore
                data-lpignore="true"
                id="ask-mithun-hp"
                name="hp"
                onChange={(event) => setHp(event.target.value)}
                tabIndex={-1}
                type="text"
                value={hp}
              />
            </div>
            <label className="label" htmlFor="ask-mithun-message">
              Ask Mithun a question
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end">
              <textarea
                className="field min-h-24 flex-1 resize-none sm:min-h-14"
                disabled={isLoading}
                id="ask-mithun-message"
                maxLength={1000}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about research, projects, or experience..."
                rows={2}
                value={input}
              />
              <button className="btn btn-primary" disabled={isLoading || !input.trim()} type="submit">
                {isLoading ? "Sending..." : "Send question"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

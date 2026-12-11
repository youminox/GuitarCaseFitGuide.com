"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_WELCOME =
  "Hi! Tell me your guitar or bass model (or its total length, lower bout width, and body depth) and I'll check whether a case is a Manufacturer-Confirmed Fit or a Dimensional Match.";

const INITIAL_SUGGESTIONS = [
  "Will a Fender Jazzmaster fit in a Stratocaster molded case?",
  "How do I measure lower bout & depth on my acoustic guitar?",
  "Best TSA hardshell vs MONO Vertigo bag for a Gibson Les Paul?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("gcfg-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("gcfg_visitor_id");
      if (!vid) {
        vid = `gcfg-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("gcfg_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url:
            typeof window !== "undefined"
              ? window.location.href
              : "https://guitarcasefitguide.com/",
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.session_id) setSessionId(data.session_id);
      if (Array.isArray(data?.suggested_options) && data.suggested_options.length > 0) {
        setSuggestions(data.suggested_options);
      }
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data?.reply ||
            data?.error ||
            "Try entering your guitar model or exact dimensions in the Guitar Case Fit Finder at the top of the page.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection hiccup—please try again in a moment or check your measurements in our Guitar Case Fit Finder at the top of the page.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div
          className="mb-3 flex h-[480px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#cbd5e1] bg-white shadow-2xl"
          role="dialog"
          aria-label="Guitar Case Fit AI Assistant"
        >
          <div className="flex items-center justify-between bg-[#0b1118] px-4 py-3 text-white">
            <div>
              <p className="font-display text-sm font-bold">Guitar Case Fit AI</p>
              <p className="text-[11px] text-[#34d399]">
                Confirmed Fit vs Dimensional Check · Online
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg px-2 py-1 text-xs text-slate-300 hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div
            className="flex-1 space-y-3 overflow-y-auto bg-[#f8f7f4] p-3.5 text-xs leading-relaxed"
            data-lenis-prevent
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 whitespace-pre-line ${
                    m.role === "user"
                      ? "bg-[#d97706] text-white"
                      : "border border-[#dcd8cf] bg-white text-[#111c26] shadow-xs"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="text-[11px] font-medium text-[#64748b]">
                Checking case cavity dimensions...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#e2e8f0] bg-white px-3 py-2">
              {suggestions.slice(0, 2).map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="rounded-full border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-1 text-[10px] font-semibold text-[#111c26] hover:border-[#d97706] hover:text-[#b45309]"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex gap-2 border-t border-[#e2e8f0] bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Guitar model or dimensions (e.g. Les Paul, 41 in)..."
              className="flex-1 rounded-xl border border-[#cbd5e1] bg-[#f8fafc] px-3 py-2 text-xs text-[#111c26] outline-none focus:border-[#d97706]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#0b1118] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#d97706] disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        data-magnetic
        className="flex items-center gap-2 rounded-full bg-[#0b1118] px-4 py-3 font-display text-xs font-bold text-white shadow-xl ring-2 ring-[#f59e0b]/55 transition-transform hover:scale-105"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#10b981]" />
        <span>{open ? "Close Fit Chat" : "Ask Case Fit AI"}</span>
      </button>
    </div>
  );
}

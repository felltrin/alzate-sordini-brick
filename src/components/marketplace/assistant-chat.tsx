"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type FormEvent,
} from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import {
  ArrowUp,
  MessageCircle,
  RotateCcw,
  Sparkles,
  Square,
  X,
} from "lucide-react";

const SUGGESTIONS = [
  "Best deals under $500",
  "Explain condition and foil",
  "How do I buy a card?",
];

function messageText(message: {
  parts: Array<{ type: string; text?: string }>;
}) {
  return message.parts
    .filter((part) => part.type === "text")
    .map((part) => part.text ?? "")
    .join("");
}

export function AssistantChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [transport] = useState(
    () => new DefaultChatTransport({ api: "/api/chat" }),
  );

  const {
    messages,
    sendMessage,
    setMessages,
    status,
    stop,
    error,
    clearError,
  } = useChat({
    transport,
  });

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);

  const isBusy = status === "submitted" || status === "streaming";
  const canSend = status === "ready" || status === "error";
  const lastMessage = messages.at(-1);
  const showTyping =
    status === "submitted" ||
    (status === "streaming" &&
      lastMessage?.role === "assistant" &&
      !messageText(lastMessage));

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const node = scrollRef.current;
    if (!node || !open) return;
    node.scrollTop = node.scrollHeight;
  }, [messages, status, open, error]);

  function closeChat() {
    setOpen(false);
    fabRef.current?.focus();
  }

  async function submitMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || !canSend) return;

    if (error) clearError();
    await sendMessage({ text: trimmed });
    setInput("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submitMessage(input);
  }

  async function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey) return;
    if (event.nativeEvent.isComposing || event.keyCode === 229) return;

    event.preventDefault();
    await submitMessage(input);
  }

  async function startNewChat() {
    if (isBusy) await stop();
    if (error) clearError();
    setMessages([]);
    setInput("");
    inputRef.current?.focus();
  }

  return (
    <>
      {open ? (
        <section
          id="assistant-chat-panel"
          aria-labelledby="assistant-chat-title"
          className="assistant-enter bg-panel/95 text-foreground fixed right-4 bottom-24 left-4 z-50 flex h-[min(560px,calc(100dvh-8rem))] flex-col overflow-hidden rounded-[26px] border border-white/[0.08] shadow-[0_36px_90px_-28px_rgba(0,0,0,0.95),0_12px_30px_-14px_rgba(0,0,0,0.85)] ring-1 ring-black/40 backdrop-blur-2xl sm:right-6 sm:left-auto sm:w-[380px]"
          onKeyDown={(event) => {
            if (event.key === "Escape") closeChat();
          }}
        >
          <header className="border-border flex items-center justify-between gap-3 border-b px-4 py-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <span className="bg-primary/15 text-primary-bright grid size-9 shrink-0 place-items-center rounded-xl">
                <Sparkles className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2
                  id="assistant-chat-title"
                  className="text-foreground truncate text-sm font-semibold tracking-[-0.01em]"
                >
                  Market assistant
                </h2>
                <p className="text-muted-foreground mt-0.5 inline-flex items-center gap-1.5 text-[11px]">
                  <span
                    aria-hidden="true"
                    className="bg-positive size-1.5 rounded-full"
                  />
                  Online · Demo listings
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={startNewChat}
                disabled={messages.length === 0 && !error && !isBusy}
                aria-label="Start a new chat"
                title="New chat"
                className="focus-ring text-muted-foreground hover:bg-secondary hover:text-foreground disabled:text-muted-foreground/40 disabled:hover:text-muted-foreground/40 grid size-9 place-items-center rounded-xl transition disabled:hover:bg-transparent"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={closeChat}
                aria-label="Close assistant chat"
                className="focus-ring text-muted-foreground hover:bg-secondary hover:text-foreground grid size-9 place-items-center rounded-xl transition"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          <div
            ref={scrollRef}
            role="log"
            aria-live="polite"
            aria-label="Chat messages"
            className="thin-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4"
          >
            {messages.length === 0 ? (
              <div className="flex h-full flex-col justify-center gap-5">
                <div className="flex gap-2.5">
                  <span className="bg-primary/15 text-primary-bright grid size-7 shrink-0 place-items-center rounded-lg">
                    <Sparkles className="size-3.5" aria-hidden="true" />
                  </span>
                  <p className="text-foreground rounded-2xl rounded-tl-md border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5 text-[13px] leading-relaxed">
                    Hi, I&apos;m your market assistant. Ask me about listings or
                    how buying works in this demo.
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-2 text-[11px] font-semibold tracking-[0.16em] uppercase">
                    Try asking
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {SUGGESTIONS.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        disabled={!canSend}
                        onClick={() => submitMessage(suggestion)}
                        className="focus-ring text-muted-foreground hover:text-foreground h-8 rounded-lg border border-white/[0.07] bg-white/[0.02] px-2.5 text-[11.5px] font-medium transition hover:border-white/15 disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="flex gap-2.5">
                  <span className="bg-primary/15 text-primary-bright mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg">
                    <Sparkles className="size-3.5" aria-hidden="true" />
                  </span>
                  <p className="text-foreground max-w-[85%] rounded-2xl rounded-tl-md border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-wrap">
                    Hi, I&apos;m your market assistant. Ask me about listings or
                    how buying works in this demo.
                  </p>
                </div>

                {messages.map((message) => {
                  const text = messageText(message);
                  if (!text) return null;

                  if (message.role === "user") {
                    return (
                      <p
                        key={message.id}
                        className="bg-primary text-primary-foreground ml-auto max-w-[85%] rounded-2xl rounded-br-md px-3.5 py-2.5 text-[13px] leading-relaxed break-words whitespace-pre-wrap"
                      >
                        {text}
                      </p>
                    );
                  }

                  return (
                    <div key={message.id} className="flex gap-2.5">
                      <span className="bg-primary/15 text-primary-bright mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg">
                        <Sparkles className="size-3.5" aria-hidden="true" />
                      </span>
                      <p className="text-foreground max-w-[85%] rounded-2xl rounded-tl-md border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5 text-[13px] leading-relaxed break-words whitespace-pre-wrap">
                        {text}
                      </p>
                    </div>
                  );
                })}

                {showTyping ? (
                  <div
                    className="flex gap-2.5"
                    aria-label="Assistant is typing"
                  >
                    <span className="bg-primary/15 text-primary-bright mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg">
                      <Sparkles className="size-3.5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex h-[42px] items-center gap-1.5 rounded-2xl rounded-tl-md border border-white/[0.06] bg-white/[0.03] px-3.5">
                      <span
                        aria-hidden="true"
                        className="bg-muted-foreground/70 size-1.5 animate-bounce rounded-full [animation-delay:-0.3s] motion-reduce:animate-none"
                      />
                      <span
                        aria-hidden="true"
                        className="bg-muted-foreground/70 size-1.5 animate-bounce rounded-full [animation-delay:-0.15s] motion-reduce:animate-none"
                      />
                      <span
                        aria-hidden="true"
                        className="bg-muted-foreground/70 size-1.5 animate-bounce rounded-full motion-reduce:animate-none"
                      />
                    </span>
                  </div>
                ) : null}

                {error ? (
                  <div
                    role="alert"
                    className="border-destructive/25 bg-destructive/10 text-foreground ml-9 max-w-[85%] rounded-2xl rounded-tl-md border px-3.5 py-2.5 text-[12.5px] leading-relaxed"
                  >
                    The assistant couldn&apos;t reply just now. Please try
                    sending your message again.
                  </div>
                ) : null}
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="border-border border-t p-3">
            <div className="border-border bg-background/60 focus-within:border-primary/50 focus-within:ring-primary/20 flex items-end gap-2 rounded-2xl border p-1.5 pl-3 transition focus-within:ring-2">
              <label htmlFor="assistant-chat-input" className="sr-only">
                Ask the market assistant
              </label>
              <textarea
                id="assistant-chat-input"
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about cards, prices, condition…"
                autoComplete="off"
                className="text-foreground placeholder:text-muted-foreground max-h-24 min-h-9 flex-1 resize-none bg-transparent py-1.5 text-[13px] leading-6 outline-none"
              />
              {isBusy ? (
                <button
                  type="button"
                  onClick={() => stop()}
                  aria-label="Stop response"
                  className="focus-ring bg-secondary text-foreground hover:bg-accent grid size-9 shrink-0 place-items-center rounded-xl transition"
                >
                  <Square
                    className="size-3.5 fill-current"
                    aria-hidden="true"
                  />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send message"
                  className="focus-ring bg-primary text-primary-foreground hover:bg-primary-hover disabled:bg-secondary disabled:text-muted-foreground/50 grid size-9 shrink-0 place-items-center rounded-xl transition disabled:cursor-not-allowed"
                >
                  <ArrowUp className="size-4" aria-hidden="true" />
                </button>
              )}
            </div>
            <p className="text-muted-foreground mt-2 text-center text-[10.5px]">
              AI assistant for this demo — verify prices before trading.
            </p>
          </form>
        </section>
      ) : null}

      <button
        ref={fabRef}
        type="button"
        onClick={() => (open ? closeChat() : setOpen(true))}
        aria-label={open ? "Close assistant chat" : "Open assistant chat"}
        aria-expanded={open}
        aria-controls="assistant-chat-panel"
        className="focus-ring bg-primary text-primary-foreground hover:bg-primary-hover fixed right-4 bottom-4 z-50 grid size-14 place-items-center rounded-full shadow-[0_18px_40px_-12px_rgba(47,139,255,0.9),0_6px_18px_-6px_rgba(0,0,0,0.8)] ring-1 ring-white/15 transition active:scale-95 sm:right-6 sm:bottom-6"
      >
        {open ? (
          <X className="size-5" aria-hidden="true" />
        ) : (
          <MessageCircle className="size-6" aria-hidden="true" />
        )}
      </button>
    </>
  );
}

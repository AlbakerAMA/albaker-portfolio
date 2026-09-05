"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Bot,
  User,
  RotateCcw,
  Loader2,
} from "lucide-react";

interface Message {
  role: "assistant" | "user";
  content: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    role: "assistant",
    content:
      "👋 Welcome! I'm Albaker's AI Assistant. Ask me anything about his background, his 16 verified projects, engineering capabilities, or how to work together!",
  },
];

const SUGGESTIONS = [
  "Tell me about Albaker's background",
  "What are his flagship projects?",
  "What is his engineering tech stack?",
  "How can I contact or hire him?",
];

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load chat history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("albaker_portfolio_chat");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
        }
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  // Save chat history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("albaker_portfolio_chat", JSON.stringify(messages));
    } catch {
      // Ignore storage errors
    }
  }, [messages]);

  // Scroll to bottom when messages update
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isLoading]);

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || inputValue).trim();
    if (!query || isLoading) return;

    const userMessage: Message = { role: "user", content: query };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputValue("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.reply) {
          setMessages([...newMessages, { role: "assistant", content: data.reply }]);
        } else {
          setMessages([
            ...newMessages,
            {
              role: "assistant",
              content:
                "I apologize, but I couldn't generate a response right now. Please feel free to email Albaker directly at aali23@alastudents.org!",
            },
          ]);
        }
      } else {
        setMessages([
          ...newMessages,
          {
            role: "assistant",
            content:
              "Sorry, I encountered a temporary network issue. Please reach out to Albaker via WhatsApp (+20 100 475 9730) or email!",
          },
        ]);
      }
    } catch {
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content:
            "Connection error. Please try again or reach out through the contact form below!",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages(INITIAL_MESSAGES);
    try {
      localStorage.removeItem("albaker_portfolio_chat");
    } catch {}
  };

  return (
    <>
      {/* Floating Trigger Button (Bottom-Left) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
        className="fixed bottom-6 left-6 z-[9990] flex items-center gap-2.5 px-4 py-3 rounded-full bg-sec text-white border border-white/20 shadow-2xl hover:scale-105 hover:border-thr transition-all duration-300 group cursor-pointer"
      >
        <div className="relative">
          <Bot className="w-5 h-5 text-thr group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-thr rounded-full animate-ping opacity-75" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-thr rounded-full" />
        </div>
        <span className="text-xs font-medium tracking-wide hidden sm:inline-block">
          AI Assistant
        </span>
      </button>

      {/* Chat Drawer / Modal */}
      {isOpen && (
        <div className="fixed bottom-20 left-4 sm:left-6 z-[9995] w-[calc(100vw-2rem)] sm:w-[420px] h-[540px] max-h-[80vh] flex flex-col bg-[#0A0F0D]/95 border border-white/15 rounded-3xl backdrop-blur-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300 text-white">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-full overflow-hidden border border-thr/40 shrink-0 shadow-md bg-sec">
                <Image
                  src="/images/albaker-profile.jpg"
                  alt="Albaker AI"
                  fill
                  sizes="36px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-righteous text-white">Albaker AI</h4>
                  <span className="inline-flex items-center gap-1 text-[10px] text-thr bg-thr/10 px-2 py-0.5 rounded-full border border-thr/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-thr animate-pulse" />
                    Online
                  </span>
                </div>
                <p className="text-[11px] text-white/50 font-light">RAG-Powered Knowledge</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="p-2 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close chat"
                aria-label="Close chat"
                className="p-2 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 text-xs sm:text-sm">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-2.5 ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.role === "assistant" && (
                  <div className="w-7 h-7 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-thr shrink-0 mt-1">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-thr text-black font-medium rounded-br-none shadow-md"
                      : "bg-white/10 text-white/90 border border-white/10 rounded-bl-none font-light"
                  }`}
                >
                  {msg.content}
                </div>
                {msg.role === "user" && (
                  <div className="w-7 h-7 rounded-full bg-thr/20 border border-thr/40 flex items-center justify-center text-thr shrink-0 mt-1">
                    <User className="w-3.5 h-3.5 text-thr" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2.5 justify-start">
                <div className="w-7 h-7 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-thr shrink-0 mt-1">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="bg-white/10 border border-white/10 px-4 py-3 rounded-2xl rounded-bl-none flex items-center gap-2 text-white/60 text-xs">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-thr" />
                  <span>Analyzing portfolio knowledge...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions Chips */}
          {messages.length <= 2 && !isLoading && (
            <div className="px-4 pb-2 flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleSend(item)}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 hover:bg-thr/20 hover:border-thr/40 text-white/70 hover:text-white border border-white/10 transition-all cursor-pointer text-left"
                >
                  {item}
                </button>
              ))}
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 border-t border-white/10 bg-white/[0.02] flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about Albaker..."
              disabled={isLoading}
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-xs sm:text-sm text-white placeholder-white/30 focus:outline-none focus:border-thr transition-all"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              aria-label="Send message"
              className="w-9 h-9 rounded-full bg-thr text-black flex items-center justify-center hover:scale-105 transition-all disabled:opacity-40 disabled:hover:scale-100 cursor-pointer shrink-0 shadow-md shadow-thr/20"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

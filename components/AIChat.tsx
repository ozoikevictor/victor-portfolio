"use client";

import { useEffect, useRef, useState } from "react";
import { FaUserTie } from "react-icons/fa";
import { FiMessageCircle, FiSend, FiTrash2, FiX } from "react-icons/fi";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const intro =
  "Hello, I am Victor's portfolio assistant. I can help you understand Victor's skills, project experience, services, availability, and the best way to contact him.";

const suggestions = [
  "What can Victor build for my business?",
  "Tell me about Victor's skills",
  "How can I contact Victor?",
];

export default function AIChat() {
  const chatRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: intro },
  ]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (chatRef.current && !chatRef.current.contains(target)) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  const clearChat = () => {
    setMessages([{ role: "assistant", content: intro }]);
  };

  const sendMessage = async (customMessage?: string) => {
    const text = (customMessage || message).trim();
    if (!text || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: messages.slice(-8),
        }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.reply ||
            "I could not prepare a useful answer. Please try asking in another way.",
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I could not connect to the assistant service right now. You can still contact Victor directly at ozoikevictor@gmail.com.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open Victor portfolio assistant"
          className="fixed bottom-6 right-6 bg-cyan-500 hover:bg-cyan-600 text-white p-4 rounded-full shadow-xl z-50"
        >
          <FiMessageCircle size={28} />
        </button>
      )}

      {open && (
        <div
          ref={chatRef}
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 sm:w-[430px] h-[620px] max-h-[calc(100vh-2rem)] bg-slate-950 rounded-2xl shadow-2xl border border-cyan-500/20 flex flex-col z-50 overflow-hidden"
        >
          <div className="flex justify-between items-center px-5 py-4 bg-gray-900 border-b border-gray-800">
            <div className="flex gap-3 items-center">
              <div className="relative bg-cyan-500 w-12 h-12 rounded-2xl flex items-center justify-center">
                <FaUserTie className="text-white" />
                <span className="absolute -right-1 -bottom-1 h-4 w-4 rounded-full border-2 border-gray-900 bg-green-400" />
              </div>

              <div>
                <h2 className="text-white font-bold">Victor Portfolio Assistant</h2>
                <p className="text-green-400 text-xs">
                  Online portfolio guide
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={clearChat} aria-label="Clear chat">
                <FiTrash2 className="text-gray-300 hover:text-white" />
              </button>

              <button onClick={() => setOpen(false)} aria-label="Close chat">
                <FiX className="text-white" />
              </button>
            </div>
          </div>

          <div className="bg-slate-900/80 px-5 py-4 border-b border-gray-800">
            <p className="text-sm font-semibold text-white">
              Ask anything about Victor&apos;s work.
            </p>
            <p className="text-xs text-gray-400 leading-5 mt-1">
              I can explain services, project fit, technical skills, and how to
              start a conversation with Victor.
            </p>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((msg, index) => (
              <div
                key={`${msg.role}-${index}`}
                className={
                  msg.role === "user" ? "flex justify-end" : "flex justify-start"
                }
              >
                <div
                  className={`px-4 py-3 rounded-2xl max-w-[84%] text-sm leading-6 shadow-sm ${
                    msg.role === "user"
                      ? "bg-cyan-500 text-white rounded-br-md"
                      : "bg-gray-800 text-gray-100 rounded-bl-md"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {messages.length === 1 && (
              <div className="space-y-2">
                <p className="text-xs text-gray-500">Quick questions</p>
                {suggestions.map((item) => (
                  <button
                    key={item}
                    onClick={() => sendMessage(item)}
                    className="block w-full text-left rounded-xl border border-cyan-500/20 bg-slate-900 px-4 py-3 text-sm text-cyan-200 hover:border-cyan-400 hover:bg-slate-800 transition"
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-800 text-gray-300 px-4 py-3 rounded-2xl rounded-bl-md text-sm">
                  Preparing a helpful answer...
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-gray-800 bg-slate-950">
            <div className="flex gap-3">
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") sendMessage();
                }}
                placeholder="Ask about Victor's services..."
                className="flex-1 min-w-0 bg-gray-800 text-white px-4 py-3 rounded-xl outline-none placeholder:text-gray-500"
              />

              <button
                onClick={() => sendMessage()}
                disabled={loading || !message.trim()}
                aria-label="Send message"
                className="bg-cyan-500 hover:bg-cyan-600 disabled:opacity-50 text-white px-4 rounded-xl"
              >
                <FiSend />
              </button>
            </div>
            <p className="mt-3 text-[11px] text-gray-500">
              Click anywhere outside this chat to close it.
            </p>
          </div>
        </div>
      )}
    </>
  );
}

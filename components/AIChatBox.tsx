"use client";

import { useState } from "react";
import { chatWithAI } from "@/lib/api";

type Message = {
  role: "user" | "ai";
  text: string;
};

type AIChatBoxProps = {
  onClose: () => void;
};

export default function AIChatBox({ onClose }: AIChatBoxProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await chatWithAI(userMsg.text);

      const aiMsg: Message = {
        role: "ai",
        text: res.reply,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "❌ AI failed. Try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: "fixed",
      bottom: 80,
      right: 20,
      width: 300,
      background: "#111",
      color: "#fff",
      padding: 10,
      borderRadius: 10,
    }}>
      <button onClick={onClose}>❌</button>

      <div style={{ height: 200, overflowY: "auto", marginBottom: 10 }}>
        {messages.map((m, i) => (
          <div key={i}>
            <b>{m.role === "user" ? "You" : "AI"}:</b> {m.text}
          </div>
        ))}
        {loading && <div>AI thinking...</div>}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask AI..."
        style={{ width: "100%" }}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

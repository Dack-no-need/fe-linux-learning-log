"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type Message = { role: "ai" | "me"; text: string; time: string };

function getTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

const thinkingTexts = ["☕ 言い方探してる…", "👀 中国語確認中…", "📖 辞書めくってる…", "🌱 ちょっと待ってね…"];

export default function Chat() {
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [memories, setMemories] = useState<string[]>([]);
  const [title, setTitle] = useState("今日の会話");
  const [tone, setTone] = useState("friendly");
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [thinkingText, setThinkingText] = useState(thinkingTexts[0]);

  useEffect(() => {
    setMessages(JSON.parse(localStorage.getItem("for-u-messages") || "null") || [
      { role: "ai", text: "やっほ〜👀\n今日はどうだった？", time: "" },
    ]);
    setMemories(JSON.parse(localStorage.getItem("for-u-memories") || "null") || ["HSK5を目指している", "量詞が少し苦手"]);
    setTitle(localStorage.getItem("for-u-title") || "今日の会話");
    setTone(localStorage.getItem("for-u-tone") || "friendly");
  }, []);

  useEffect(() => { if (messages.length) localStorage.setItem("for-u-messages", JSON.stringify(messages)); }, [messages]);
  useEffect(() => { if (memories.length) localStorage.setItem("for-u-memories", JSON.stringify(memories)); }, [memories]);
  useEffect(() => { localStorage.setItem("for-u-title", title); }, [title]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, thinking]);

  function makeReply(shouldRemember: boolean, memoryText: string) {
    if (shouldRemember) return `覚えたよ🌱\n\n「${memoryText}」\n\n小悠のメモに入れておくね。`;

    if (tone === "strict") return `通じるけど、直すならここ。\n\n自然なら：\n今天工作好累啊。\n\n「很忙」は忙しさ、「好累」は疲労感。`;
    if (tone === "teacher") return `意味は伝わるよ📚\n\nポイント：\n「工作」は名詞・動詞どちらもあるけど、出勤した話なら「上班」が自然。\n\n例：我今天上班了，好累啊。`;

    return [
      `おつかれ〜🥲\n\n意味は伝わるよ！\n\nもっと自然なら：\n我今天上班了，好累啊。`,
      `今日も生き延びてえらい😌\n\n「很忙」より\n「好累」の方が疲れ感が出るよ〜`,
      `中国語ちゃんと読めた👀\n\n今日は何が一番疲れた？`,
    ][Math.floor(Math.random() * 3)];
  }

  function handleTalk() {
    if (!input.trim() || thinking) return;

    const userText = input.trim();
    const shouldRemember = userText.includes("覚えて") || userText.includes("记住");
    const memoryText = userText.replace("覚えて", "").replace("记住", "").trim();

    if (title === "今日の会話") setTitle(userText.slice(0, 12) + "…");

    setInput("");
    setThinkingText(thinkingTexts[Math.floor(Math.random() * thinkingTexts.length)]);
    setMessages((prev) => [...prev, { role: "me", text: userText, time: getTime() }]);

    if (shouldRemember && memoryText) setMemories((prev) => [...prev, memoryText]);

    setThinking(true);

    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "ai", text: makeReply(shouldRemember, memoryText), time: getTime() }]);
      setThinking(false);
    }, 2000);
  }

  return (
    <main className="min-h-screen bg-[#f7efdf] p-4 pb-28 text-[#3b2f2a]">
      <div className="mx-auto max-w-md">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">🥹 小悠</h1>
            <p className="text-sm text-[#8a7668]">{title}</p>
          </div>
          <div className="flex gap-3 text-sm">
            <Link href="/memory">メモ</Link>
            <Link href="/settings">設定</Link>
          </div>
        </div>

        <div className="space-y-4">
          {messages.map((message, index) => (
            <div key={index} className={message.role === "me" ? "ml-auto max-w-[75%]" : "mr-auto max-w-[75%]"}>
              <div className={message.role === "me" ? "rounded-3xl bg-[#9c6b43] px-4 py-3 text-white shadow-sm" : "rounded-3xl bg-[#fffaf0] px-4 py-3 shadow-sm"}>
                <p className="whitespace-pre-line">{message.text}</p>
              </div>
              {message.time && <p className={message.role === "me" ? "mt-1 text-right text-xs text-[#9c6b43]/70" : "mt-1 text-left text-xs text-[#8a7668]"}>{message.role === "me" ? `既読 ${message.time}` : message.time}</p>}
            </div>
          ))}

          {thinking && <div className="mr-auto max-w-[75%] rounded-3xl bg-[#fffaf0] px-4 py-3 text-[#8a7668] shadow-sm">{thinkingText}</div>}
          <div ref={bottomRef} />
        </div>
      </div>

      <div className="fixed bottom-0 left-0 w-full bg-[#f7efdf] p-4">
        <div className="mx-auto flex max-w-md gap-2">
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="中国語を書いてみる..." className="flex-1 rounded-full bg-white px-4 py-3 outline-none shadow-sm" />
          <button onClick={handleTalk} disabled={thinking} className="rounded-full bg-[#9c6b43] px-5 py-3 text-white disabled:opacity-50">{thinking ? "☕" : "送信"}</button>
        </div>
      </div>
    </main>
  );
}
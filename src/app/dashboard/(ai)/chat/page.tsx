"use client";

import { useEffect, useRef, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import introPrompt from "@/data/intro-prompt";

interface Message {
  role: "user" | "model";
  parts: [{ text: string }];
  hidden?: boolean; // untuk menyembunyikan pesan dari UI
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Tambahkan introPrompt ke messages, tapi disembunyikan dari UI
  useEffect(() => {
    const fetchInstagramPrompt = async () => {
      const res = await fetch("/api/instagram-data");
      const data = await res.json();
      const prompt = `Data Instagram per ${new Date().toLocaleString()}:\n\`\`\`json\n${JSON.stringify(
        data,
        null,
        2
      )}\n\`\`\``;

      const socialMediaMessage: Message = {
        role: "user",
        parts: [{ text: prompt }],
        hidden: true, // kalau mau disembunyikan
      };

      setMessages([socialMediaMessage]);
    };

    const initialMessage: Message = {
      role: "user",
      parts: [{ text: introPrompt }],
      hidden: true,
    };
    setMessages([initialMessage]);
    fetchInstagramPrompt();
  }, []);

  // Scroll ke bawah saat pesan bertambah
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (inputText: string) => {
    if (!inputText.trim() || isLoading) return;

    const userMessage: Message = {
      role: "user",
      parts: [{ text: inputText }],
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await response.json();

      const botMessage: Message = {
        role: "model",
        parts: [{ text: data.text || "Error: no response" }],
      };

      setMessages((prev) => [...prev, botMessage]);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          parts: [{ text: "Gagal memproses permintaan." }],
        },
      ]);
    }

    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full max-h-[90vh]">
      <ScrollArea className="flex-1 overflow-y-auto p-4 overflow-x-hidden">
        {messages
          .filter((msg) => !msg.hidden)
          .map((message, index) => (
            <div
              key={index}
              className={cn(
                "mb-10 p-3 rounded-lg max-w-[80%] break-words whitespace-pre-wrap overflow-x-auto",
                message.role === "user"
                  ? "ml-auto bg-primary text-primary-foreground"
                  : "mr-auto bg-muted text-muted-foreground w-full"
              )}
            >
              <div className="prose max-w-full">
                {message.role === "model" ? (
                  <div className="w-fit break-words whitespace-pre-wrap prose prose-sm md:prose-base">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {message.parts[0].text}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <div className="max-w-full break-words whitespace-pre-wrap">
                    {message.parts[0].text}
                  </div>
                )}
              </div>
            </div>
          ))}
        {isLoading && (
          <div className="mr-auto mb-10 p-3 rounded-lg bg-gray-200 text-gray-500 w-fit">
            Mengetik...
          </div>
        )}
        <div ref={bottomRef} />
      </ScrollArea>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(input);
        }}
        className="flex items-center gap-2 border-t p-4"
      >
        <Textarea
          placeholder="Ketik pesan..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 resize-none max-h-32"
          disabled={isLoading}
        />
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Loading..." : "Kirim"}
        </Button>
      </form>
    </div>
  );
}

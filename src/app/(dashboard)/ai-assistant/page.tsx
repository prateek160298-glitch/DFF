"use client";
import { useState, useRef, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Send, Bot, Sparkles, FileText, Clock, RefreshCw,
  ThumbsUp, ThumbsDown, Copy, Mic, Paperclip, ChevronRight
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  sources?: string[];
}

const suggestions = [
  "When does my FSSAI license expire?",
  "Show all agreements expiring next month",
  "What GST returns are pending?",
  "Summarize the Acme Corp vendor agreement",
  "What is the security deposit in office lease?",
  "Show all documents uploaded last week",
  "Which compliance filings are overdue?",
  "List all employee NDAs signed this year",
];

const mockResponses: Record<string, { content: string; sources?: string[] }> = {
  default: {
    content: "I've analyzed your business documents. Based on your vault, I found relevant information. Here's what I can tell you:\n\n**Key Findings:**\n• Your vault contains 1,284 documents across 14 categories\n• 3 compliance filings are overdue\n• 4 documents are expiring within 30 days\n\nWould you like me to dive deeper into any specific area?",
    sources: [],
  },
  fssai: {
    content: "Based on your uploaded documents, here's what I found:\n\n**FSSAI License Details:**\n• **License Number:** 12319011000302\n• **License Type:** Central FSSAI\n• **Issued Date:** January 1, 2024\n• **Expiry Date:** December 31, 2025\n• **Days Remaining:** 199 days\n\n⚠️ **Recommendation:** Your FSSAI license expires in ~6 months. I recommend initiating the renewal process at least 90 days before expiry to avoid disruption.\n\nShould I set up a reminder for September 30, 2025?",
    sources: ["FSSAI License 2025.pdf"],
  },
  gst: {
    content: "Here are your pending GST obligations:\n\n**Overdue:**\n• None currently overdue ✅\n\n**Upcoming Due Dates:**\n| Return | Period | Due Date | Days Left |\n|--------|--------|----------|-----------|\n| GSTR-1 | July 2025 | July 11 | 10 days |\n| GSTR-3B | July 2025 | July 20 | 19 days |\n\n**Recent Filings:**\n• GSTR-1 June 2025 — Filed ✅\n• GSTR-3B June 2025 — Filed ✅\n\nAll your GST filings are up to date! 🎉",
    sources: ["GSTR-3B June 2025.pdf", "GST Certificate.pdf"],
  },
  agreement: {
    content: "I've analyzed your **Vendor Agreement with Acme Corp**. Here's a summary:\n\n**Key Parties:**\n• **Party 1:** TechCorp Pvt. Ltd. (Your company)\n• **Party 2:** Acme Corp Solutions Ltd.\n\n**Key Terms:**\n• **Contract Value:** ₹24,00,000/year\n• **Duration:** 2 years (June 1, 2025 – May 31, 2027)\n• **Renewal:** Auto-renewal with 60 days notice\n• **Security Deposit:** ₹2,00,000 (refundable)\n• **Payment Terms:** Net 30 days\n\n**Important Clauses:**\n• ⚠️ Non-compete clause for 12 months post-termination\n• 🔒 Exclusivity clause in your vertical\n• 📋 IP rights remain with your company\n\n**Risk Flags:**\n• Liability cap is ₹50,000 (lower than contract value)\n• No SLA penalties defined\n\nWould you like me to flag this for legal review?",
    sources: ["Vendor Agreement - Acme Corp.pdf"],
  },
};

function getResponse(query: string): { content: string; sources?: string[] } {
  const q = query.toLowerCase();
  if (q.includes("fssai") || q.includes("license") || q.includes("expire")) return mockResponses.fssai;
  if (q.includes("gst") || q.includes("return") || q.includes("pending")) return mockResponses.gst;
  if (q.includes("agreement") || q.includes("acme") || q.includes("vendor")) return mockResponses.agreement;
  return mockResponses.default;
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hello! I'm your **BusinessVault AI Assistant**. I have access to all your business documents, compliance records, and agreements.\n\nI can help you:\n• **Search** documents using natural language\n• **Summarize** contracts and agreements\n• **Track** compliance deadlines\n• **Answer** questions from your documents\n• **Identify** expiring licenses and renewals\n\nWhat would you like to know?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const query = text || input;
    if (!query.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: query,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    await new Promise(r => setTimeout(r, 1200));

    const response = getResponse(query);
    const assistantMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: response.content,
      timestamp: new Date(),
      sources: response.sources,
    };

    setMessages(prev => [...prev, assistantMsg]);
    setIsLoading(false);
  };

  const formatContent = (content: string) => {
    return content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br />')
      .replace(/^• /gm, '• ');
  };

  return (
    <DashboardLayout title="AI Assistant">
      <div className="flex h-[calc(100vh-8rem)] gap-6">
        {/* Sidebar */}
        <div className="w-64 flex-shrink-0 hidden xl:flex flex-col gap-4">
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">Quick Questions</span>
            </div>
            <div className="space-y-1.5">
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(s)}
                  className="w-full text-left text-xs text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 py-1.5 px-2.5 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors flex items-center gap-2 group"
                >
                  <ChevronRight className="w-3 h-3 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>{s}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-4 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Bot className="w-4 h-4" />
              <span className="text-sm font-semibold">AI Capabilities</span>
            </div>
            <ul className="text-xs space-y-1.5 text-white/80">
              <li>• Document Q&A</li>
              <li>• Contract Analysis</li>
              <li>• Compliance Tracking</li>
              <li>• Risk Identification</li>
              <li>• Date Extraction</li>
              <li>• Natural Language Search</li>
            </ul>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white text-sm">BusinessVault AI</p>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                <p className="text-xs text-gray-500">Online · Analyzing 1,284 documents</p>
              </div>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <Badge variant="default" className="text-xs">GPT-4 Powered</Badge>
              <Button variant="ghost" size="icon"><RefreshCw className="w-4 h-4" /></Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                {msg.role === "assistant" ? (
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                ) : (
                  <Avatar name="Rahul Sharma" size="sm" />
                )}

                <div className={`max-w-[75%] ${msg.role === "user" ? "items-end" : "items-start"} flex flex-col gap-1`}>
                  <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-indigo-600 text-white rounded-tr-sm"
                      : "bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-tl-sm"
                  }`}>
                    <div
                      dangerouslySetInnerHTML={{ __html: formatContent(msg.content) }}
                    />
                  </div>

                  {msg.sources && msg.sources.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {msg.sources.map(source => (
                        <div key={source} className="flex items-center gap-1 px-2 py-1 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-xs text-blue-600 dark:text-blue-400">
                          <FileText className="w-3 h-3" />
                          {source}
                        </div>
                      ))}
                    </div>
                  )}

                  {msg.role === "assistant" && (
                    <div className="flex items-center gap-1 mt-1">
                      <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors">
                        <ThumbsUp className="w-3 h-3 text-gray-400" />
                      </button>
                      <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors">
                        <ThumbsDown className="w-3 h-3 text-gray-400" />
                      </button>
                      <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors">
                        <Copy className="w-3 h-3 text-gray-400" />
                      </button>
                      <span className="text-xs text-gray-400 ml-1">
                        {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl rounded-tl-sm px-4 py-3">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggestions */}
          {messages.length <= 1 && (
            <div className="px-6 pb-3">
              <div className="flex flex-wrap gap-2">
                {suggestions.slice(0, 4).map((s, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(s)}
                    className="text-xs px-3 py-1.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-gray-600 dark:text-gray-400 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-800">
            <div className="flex items-end gap-3">
              <div className="flex-1 relative">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage();
                    }
                  }}
                  placeholder="Ask anything about your documents..."
                  rows={1}
                  className="w-full resize-none rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 px-4 py-2.5 pr-24 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  style={{ minHeight: "44px", maxHeight: "120px" }}
                />
                <div className="absolute right-2 bottom-2 flex items-center gap-1">
                  <button className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg text-gray-400 transition-colors">
                    <Paperclip className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg text-gray-400 transition-colors">
                    <Mic className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <Button onClick={() => sendMessage()} disabled={!input.trim() || isLoading} className="h-11 px-4">
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">
              AI can make mistakes. Always verify important information from source documents.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

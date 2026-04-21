"use client";

import { useState } from "react";
import { Message, sendMessage } from "@/lib/api";

export default function Chat() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Prevent empty messages
        if (!input.trim()) return;

        try {
            setIsLoading(true);

            // Add user message to messages
            const userMessage: Message = { role: "user", content: input };
            setMessages((prev) => [...prev, userMessage]);

            // Call sendMessage from api.ts
            const reply = await sendMessage(input, messages);

            // Add AI reply to messages
            const aiMessage: Message = { role: "assistant", content: reply };
            setMessages((prev) => [...prev, aiMessage]);

            // Clear input
            setInput("");
        } catch (error) {
            console.error("Failed to send message:", error);
            alert("Failed to send message. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-screen max-w-4xl mx-auto p-4">
            {/* Scrollable message display area */}
            <div className="flex-1 overflow-y-auto mb-4 space-y-4">
                {messages.map((message, index) => (
                    <div
                        key={index}
                        className={`flex ${
                            message.role === "user" ? "justify-end" : "justify-start"
                        }`}
                    >
                        <div
                            className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-lg ${
                                message.role === "user"
                                    ? "bg-blue-500 text-white"
                                    : "bg-gray-200 text-gray-900"
                            }`}
                        >
                            {message.content}
                        </div>
                    </div>
                ))}
            </div>

            {/* Input area at the bottom */}
            <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your message..."
                    disabled={isLoading}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                />
                <button
                    type="submit"
                    disabled={isLoading}
                    className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {isLoading ? "Sending..." : "Send"}
                </button>
            </form>
        </div>
    );
}

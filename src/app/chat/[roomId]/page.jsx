"use client";

import { socket } from "@/lib/socket";
import { useEffect, useState } from "react";
import { SendHorizonal } from "lucide-react";
import { useParams, useSearchParams } from "next/navigation";

export default function ChatPage() {
    const { roomId } = useParams();
    const searchParams = useSearchParams();

    const [message, setMessage] = useState("");
    const [chat, setChat] = useState([]);

    // const currentUserId = "user1";
    const currentUserId = searchParams.get("userId") || "user1";

    useEffect(() => {
        if (!roomId) return;

        // join room
        socket.emit("join_room", roomId);

        // listen for messages from the server & msg from server will be added to chat array
        socket.on("receive_message", (data) => {
            setChat((prev) => [...prev, data]);
        });

        return () => {
            socket.off("receive_message");
        };
    }, [roomId]);

    const sendMessage = () => {
        if (!message.trim()) return;

        const data = {
            message,
            roomId,
            author: currentUserId,
            time: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
            }),
            status: "sent",
        };

        // i send message and it shows in chat immediately without waiting for the server response
        setChat((prev) => [...prev, data]);

        socket.emit("send_message", data);

        setMessage("");
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
            <div className="w-full max-w-2xl h-[90vh] bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl flex flex-col overflow-hidden">

                {/* Header */}
                <div className="bg-white/10 border-b border-white/10 px-6 py-4 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-lg">
                        C
                    </div>

                    <div>
                        <h2 className="text-white text-xl font-semibold">
                            Chat App
                        </h2>
                        <p className="text-slate-300 text-sm">
                            Real-time messaging
                        </p>
                    </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4">
                    {chat.length === 0 ? (
                        <div className="h-full flex items-center justify-center text-slate-400">
                            No messages yet 👋
                        </div>
                    ) : (
                        chat.map((c, i) => (
                            <div
                                key={i}
                                className={`flex ${c.author === currentUserId ? "justify-end" : "justify-start"}`}
                            >
                                <div className={`max-w-[75%] ${c.author === currentUserId ? "bg-emerald-500" : "bg-slate-600"} text-white px-4 py-3 rounded-2xl rounded-br-md shadow-lg`}>
                                    <p className="text-sm whitespace-pre-wrap">
                                        {c.message}
                                    </p>

                                    <p className="text-[10px] text-emerald-100 text-right mt-1 flex items-center justify-end gap-1">
                                        {c.time}

                                        {c.author === currentUserId && (
                                            <span className="text-xs">
                                                {c.status === "sent" && "✓"}
                                                {c.status === "delivered" && "✓✓"}
                                                {c.status === "seen" && (
                                                    <span className="text-blue-400">✓✓</span>
                                                )}
                                            </span>
                                        )}
                                    </p>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Input */}
                <div className="p-4 border-t border-white/10 bg-white/5">
                    <div className="flex items-center gap-3">
                        <input
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) =>
                                e.key === "Enter" && sendMessage()
                            }
                            placeholder="Type your message..."
                            className="flex-1 bg-white/10 text-white placeholder:text-slate-400 border border-white/10 rounded-full px-5 py-3 outline-none focus:ring-2 focus:ring-emerald-400"
                        />

                        <button
                            onClick={sendMessage}
                            className="bg-emerald-500 hover:bg-emerald-600 transition-all duration-200 text-white p-3 rounded-full shadow-lg"
                        >
                            <SendHorizonal size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}


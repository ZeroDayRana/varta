"use client";

import { socket } from "@/lib/socket";
import { useEffect, useRef, useState } from "react";
import { SendHorizonal } from "lucide-react";
import { useParams } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { useMessages } from "@/context/MessageContext";
import { useChats } from "@/context/ChatContext";

export default function ChatPage() {
    const { user } = useUser();
    const { pvtChats } = useChats();
    const { messages, setMessages, getMessages } = useMessages();
    const { roomId } = useParams();

    const [message, setMessage] = useState("");

    const typeRef = useRef();

    const chat = pvtChats?.find(c => c._id === roomId);

    const otherUser = chat?.participants?.find(
        p => p._id !== user?._id
    );
    console.log("pvtChats:", pvtChats);
    console.log("Other user:", otherUser);

    useEffect(() => {
        if (!roomId || !user?._id) return;

        socket.emit("join_room", roomId);

        const handleNewMessage = (data) => {
            setMessages(prev => {
                const tempIndex = prev.findIndex(msg => msg.tempId === data.tempId);
                if (tempIndex !== -1) {
                    const updated = [...prev];
                    updated[tempIndex] = data;
                    return updated;
                }
                return [...prev, data];
            });

            // mark as read if message is from other user
            if (data.sender !== user?._id) {
                socket.emit("mark_messages_seen", {
                    conversationId: roomId,
                    userId: user?._id,
                });
            }
        };

        socket.on("receive_message", handleNewMessage);

        return () => {
            socket.off("receive_message", handleNewMessage);
        };
    }, [roomId, user?._id]);

    useEffect(() => {
        const handleMessageSeen = (seenMessages) => {

            const seenIds = seenMessages.map(msg => msg._id);

            setMessages(prev => prev.map(msg => seenIds.includes(msg._id)
                ? { ...msg, status: "read" }
                : msg
            )
            )
        };

        socket.on("messages_seen", handleMessageSeen);

        return () => socket.off("messages_seen", handleMessageSeen);
    }, []);

    useEffect(() => {
        if (!roomId || !user?._id) return;
        console.log("User available", user);
        getMessages(roomId);
    }, [roomId, user?._id]);

    const sendMessage = () => {
        const tempId = Date.now().toString();

        if (!message.trim()) return;

        let messageType = "text";
        let content = message.trim();

        const data = {
            tempId,
            roomId,
            content,
            sender: user?._id,
            messageType,
            sendtime: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
            }),
            status: "sent"
        };

        setMessages((prev) => [...prev, data]);
        socket.emit("send_message", data);
        setMessage("");
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
            <div className="w-full max-w-2xl h-[90vh] bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl flex flex-col overflow-hidden">

                <div className="bg-white/10 border-b border-white/10 px-6 py-4 flex items-center gap-3">
                    {/* Avatar FIXED */}
                    <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-lg">
                        {console.log("OtherUser in header:", otherUser)}
                        {otherUser?.name?.[0]?.toUpperCase()}
                    </div>

                    <span className="text-white text-xl font-semibold">{otherUser?.name}</span>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4">
                    {messages.length === 0 ? (
                        <div className="h-full flex items-center justify-center text-slate-400">
                            No messages yet 👋
                        </div>
                    ) : (
                        messages.map((m, i) => (
                            <div
                                key={i}
                                className={`flex ${m.sender === user?._id ? "justify-end" : "justify-start"}`}
                            >
                                <div className={`max-w-[75%] ${m.sender === user?._id ? "bg-emerald-800" : "bg-slate-600"} text-white px-4 py-3 rounded-2xl rounded-br-md shadow-lg`}>
                                    <p className="text-sm whitespace-pre-wrap">
                                        {m.content}
                                    </p>

                                    <p className="text-[10px] text-emerald-100 text-right mt-1 flex items-center justify-end gap-1">
                                        {m.sendtime}

                                        {m.sender === user?._id && (
                                            <span className="text-xs">
                                                {m.status === "sent" && "✓"}
                                                {m.status === "delivered" && "✓✓"}
                                                {m.status === "read" && (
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
                            ref={typeRef}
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


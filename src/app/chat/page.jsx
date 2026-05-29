"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { chats } from "@/data/user.mockdata";

export default function ChatList() {
    const router = useRouter();

    const [search, setSearch] = useState("");

    const currentUserId = "user1";

    const openChat = (otherUserId) => {
        const roomId =
            currentUserId < otherUserId
                ? `${currentUserId}-${otherUserId}`
                : `${otherUserId}-${currentUserId}`;

        router.push(`/chat/${roomId}`);
    };

    const filteredChats = chats.filter((chat) =>
        chat.name.toLowerCase().includes(search.toLowerCase())
    );

    {/* Separate Chats */ }
    const groupChats = filteredChats.filter(
        (chat) => chat.type === "group"
    );

    const privateChats = filteredChats.filter(
        (chat) => chat.type === "private"
    );

    return (
        <div className="min-h-screen bg-linear-to-br from-indigo-100 via-purple-50 to-pink-100 flex justify-center px-4 py-10">
            <div className="w-full max-w-2xl">

                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-4xl font-bold text-gray-800">
                        Chats
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Connect with your friends
                    </p>
                </div>

                {/* Search Bar */}
                <div className="relative mb-5">
                    <Search
                        size={18}
                        className="absolute left-4 top-1/2 z-1 -translate-y-1/2 text-gray-800 pointer-events-none"
                    />

                    <input
                        type="text"
                        placeholder="Search chats..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 rounded-2xl text-gray-800 bg-white/70 backdrop-blur-lg border border-white/40 shadow-md outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* GROUPS */}
                    <div className="lg:col-span-1">

                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold text-indigo-700">
                                Groups
                            </h2>

                            <span className="text-sm text-gray-500">
                                {groupChats.length}
                            </span>
                        </div>

                        {groupChats.length > 0 ? (
                            <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible pb-2">

                                {groupChats.map((chat) => (
                                    <div
                                        key={chat.id}
                                        onClick={() => openChat(chat.id)}
                                        className="w-65 lg:w-full shrink-0 cursor-pointer bg-linear-to-br from-indigo-500 to-purple-600 rounded-3xl p-5 shadow-lg hover:scale-[1.02] transition-all duration-300"
                                    >
                                        <div className="flex items-center gap-4">

                                            {/* Avatar */}
                                            <img
                                                src={chat.avatar}
                                                alt={chat.name}
                                                className="w-16 h-16 rounded-2xl border-4 border-white object-cover shadow-md"
                                            />

                                            {/* Info */}
                                            <div className="flex-1 min-w-0">

                                                <div className="flex items-start justify-between gap-2">
                                                    <h3 className="text-white font-bold text-lg truncate">
                                                        {chat.name}
                                                    </h3>

                                                    {chat.unread > 0 && (
                                                        <div className="min-w-6 h-6 px-2 rounded-full bg-white text-indigo-600 text-xs flex items-center justify-center font-bold">
                                                            {chat.unread}
                                                        </div>
                                                    )}
                                                </div>

                                                <p className="text-indigo-100 text-sm truncate mt-1">
                                                    {chat.lastMessage}
                                                </p>

                                                <div className="flex items-center justify-between mt-3">
                                                    <span className="text-xs text-indigo-200">
                                                        {chat.time}
                                                    </span>

                                                    <span className="text-[10px] bg-white/20 text-white px-2 py-1 rounded-full">
                                                        GROUP
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white/60 rounded-2xl p-6 text-center text-gray-500 shadow">
                                No groups found
                            </div>
                        )}
                    </div>

                    {/* PRIVATE CHATS */}
                    <div className="lg:col-span-1">

                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold text-gray-800">
                                Messages
                            </h2>

                            <span className="text-sm text-gray-500">
                                {privateChats.length}
                            </span>
                        </div>

                        {privateChats.length > 0 ? (
                            <div className="space-y-4">
                                {privateChats.map((chat) => (
                                    <div
                                        key={chat.id}
                                        onClick={() => openChat(chat.id)}
                                        className="group cursor-pointer bg-white/70 backdrop-blur-lg border border-white/40 rounded-3xl p-4 shadow-md hover:shadow-2xl hover:scale-[1.01] transition-all duration-300"
                                    >
                                        <div className="flex items-center gap-4">

                                            {/* Avatar */}
                                            <div className="relative">
                                                <img
                                                    src={chat.avatar}
                                                    alt={chat.name}
                                                    className="w-14 h-14 rounded-full object-cover"
                                                />

                                                <span
                                                    className={`absolute bottom-1 right-1 w-3.5 h-3.5 border-2 border-white rounded-full ${chat.online
                                                            ? "bg-green-500"
                                                            : "bg-gray-400"
                                                        }`}
                                                ></span>
                                            </div>

                                            {/* Info */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between items-center">
                                                    <h2 className="font-semibold text-gray-800 text-lg truncate">
                                                        {chat.name}
                                                    </h2>

                                                    <span className="text-xs text-gray-500">
                                                        {chat.time}
                                                    </span>
                                                </div>

                                                <p className="text-sm text-gray-500 truncate mt-1">
                                                    {chat.lastMessage}
                                                </p>
                                            </div>

                                            {/* Unread */}
                                            {chat.unread > 0 && (
                                                <div className="min-w-6 h-6 px-2 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-medium">
                                                    {chat.unread}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white/60 rounded-2xl p-6 text-center text-gray-500 shadow">
                                No chats found
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}



"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Trash } from "lucide-react";
import { useUser } from "@/context/UserContext";
import { useChats } from "@/context/ChatContext";

export default function ChatList() {
    const router = useRouter();
    const { user, otherUsers, userMessage, selectedUser, setSelectedUser } = useUser();
    const { pvtChats, chatMessage, createChat, deleteChat } = useChats();

    const [search, setSearch] = useState("");

    console.log("selected User:", selectedUser);
    console.log("user", user);
    console.log("otherUsers", otherUsers);

    const openChat = (chat) => {
        router.push(`/chats/${chat?._id}`)
    };

    const pvtChatCreate = async () => {
        if (!selectedUser) return;

        const chatExists = pvtChats?.some(c =>
            c?.participants?.some(p => p._id === selectedUser?._id)
        );

        if (chatExists) {
            alert("Chat already exists");
            return;
        }

        const chat = await createChat({
            roomtype: "private",
            senderId: user._id,
            recipientId: selectedUser._id,
            participants: [user._id, selectedUser._id]
        });

        console.log("chat:", chat);
        openChat(chat);
    }

    const filteredChats = pvtChats.filter((chat) => {
        const searchTerm = search.toLowerCase();

        const participantMatch = chat.participants?.some(
            (participant) =>
                participant?.name?.toLowerCase().includes(searchTerm)
        );

        const messageMatch = chat?.lastMessage?.toLowerCase().includes(searchTerm);

        return participantMatch || messageMatch;
    });

    const groupChats = filteredChats.filter(
        (chat) => chat.roomtype === "group"
    );

    const privateChats = filteredChats.filter(
        (chat) => chat.roomtype === "private"
    );

    return (
        <div className="min-h-dvh bg-linear-to-br from-indigo-100 via-purple-50 to-pink-100 flex justify-center px-3 sm:px-5 py-4 sm:py-8">

            <div className="w-full max-w-7xl flex flex-col lg:grid lg:grid-cols-[300px_1fr] gap-5">

                {/* ================= LEFT SIDEBAR (USERS) ================= */}
                <div className="flex-1 min-w-0 bg-white/60 rounded-2xl p-4 sm:p-6 lg:h-[80dvh] shadow-lg">

                    <h2 className="text-indigo-700 font-bold text-lg mb-3">
                        Users
                    </h2>

                    {/* Scrollable Users */}
                    <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                        {otherUsers.map((u) => (
                            <div
                                key={u._id}
                                onClick={() => setSelectedUser(selectedUser?._id === u._id ? null : u)}
                                className={`w-full p-3 mb-2 rounded-xl cursor-pointer flex items-center gap-3 border transition-colors duration-300
                                ${selectedUser?._id === u._id
                                        ? "bg-green-100"
                                        : "bg-indigo-100 hover:bg-gray-300"
                                    }
                            `}
                            >
                                {/* Avatar FIXED */}
                                <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold">
                                    {u.name?.[0]?.toUpperCase()}
                                </div>

                                <span className="text-black font-semibold">{u.name}</span>
                            </div>
                        ))}
                    </div>

                    {/* CREATE PRIVATE CHAT BUTTON */}
                    <button
                        disabled={!selectedUser}
                        onClick={pvtChatCreate}
                        className="flex justify-center items-center gap-2 w-full mt-3 py-3 text-sm sm:text-base bg-indigo-600 text-white rounded-xl disabled:opacity-50 transition-all duration-150 ease-in-out active:scale-95"
                    >
                        <span className="text-2xl">+</span> Create Private Chat
                    </button>

                </div>

                {/* ================= RIGHT SIDE (CHATS) ================= */}
                <div className="flex-1 bg-white/60 rounded-2xl p-4 sm:p-6 h-auto lg:h-[80dvh] shadow-lg">

                    {/* SEARCH */}
                    <div className="relative mb-5">
                        <Search
                            size={18}
                            className="absolute z-1 left-4 top-1/2 -translate-y-1/2 text-gray-800 pointer-events-none"
                        />

                        <input
                            type="text"
                            placeholder="Search chats..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 text-sm sm:text-base rounded-2xl text-gray-800 bg-white/70 backdrop-blur-lg border border-white/40 shadow-md outline-none focus:ring-2 focus:ring-indigo-400"
                        />
                    </div>

                    {/* MESSAGES */}
                    {chatMessage && (
                        <div className="text-lg text-gray-700 mb-3">
                            {chatMessage.text}
                        </div>
                    )}

                    {/* ================= GROUPS ================= */}
                    <div className="mb-6">

                        <div className="flex items-center justify-between mb-3">
                            <h2 className="text-lg sm:text-xl font-bold text-indigo-700">
                                Groups
                            </h2>
                            <span>{groupChats.length}</span>
                        </div>

                        {groupChats.length > 0 ? (
                            groupChats.map((chat) => (
                                <div
                                    key={chat._id}
                                    onClick={() => openChat(chat)}
                                    className="cursor-pointer bg-indigo-500 text-white p-4 rounded-xl mb-3"
                                >
                                    {chat.groupName}
                                </div>
                            ))
                        ) : (
                            <div className="bg-white/60 p-4 rounded-xl text-center text-gray-500 border border-gray-300">
                                No groups found
                            </div>
                        )}
                    </div>

                    {/* ================= PRIVATE CHATS ================= */}
                    <div>

                        <div className="flex justify-between mb-3">
                            <h2 className="text-xl font-bold text-indigo-700">
                                Messages
                            </h2>
                            <span>{privateChats.length}</span>
                        </div>

                        {privateChats.length > 0 ? (
                            privateChats.map((chat) => {
                                const otherUser = chat.participants.find((p) => p._id !== user?._id);

                                return (
                                    <div
                                        key={chat._id}
                                        onClick={() => openChat(chat)}
                                        className="cursor-pointer bg-green-200 p-3 sm:p-4 rounded-xl mb-3"
                                    >
                                        <div className="flex items-center gap-3">

                                            <div className="flex items-center gap-3 flex-1 min-w-0">

                                                {/* Avatar */}
                                                <div className="w-10 h-10 shrink-0 rounded-full bg-green-500 text-white flex items-center justify-center font-bold">
                                                    {otherUser?.name?.[0]?.toUpperCase() || selectedUser?.name?.[0]?.toUpperCase()}
                                                </div>

                                                {/* Name + Message */}
                                                <div className="min-w-0 flex-1">
                                                    <div className="font-semibold text-gray-800 truncate">
                                                        {otherUser?.name || selectedUser?.name}

                                                        {chat.unread > 0 && (
                                                            <span className="ml-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold text-white bg-red-500 rounded-full">
                                                                {chat.unread}
                                                            </span>
                                                        )}
                                                    </div>

                                                    <div className="text-sm text-gray-500 truncate">
                                                        {chat.lastMessage || "No messages yet"}
                                                    </div>
                                                </div>

                                            </div>

                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    deleteChat(chat._id);
                                                }}
                                                className="ml-auto shrink-0 text-red-500 hover:text-red-600"
                                            >
                                                <Trash size={18} />
                                            </button>

                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="bg-white/60 p-4 rounded-xl text-center text-gray-500 border border-gray-300">
                                No chats found
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}


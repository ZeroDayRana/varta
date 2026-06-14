"use client";

import { useUser } from "./UserContext";
import { createContext, useContext, useState, useEffect } from 'react';

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
    const { user } = useUser();
    
    const [pvtChats, setPvtChats] = useState([]);
    const [chatMessage, setChatMessage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);


    async function createChat({roomtype, senderId, recipientId, participants, groupName = ""}) {
        setIsLoading(true);

        try {
            const res = await fetch("/api/conversations", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    roomtype,
                    senderId,
                    recipientId,
                    participants,
                    groupName
                })
            });

            const data = await res.json();

            if (res.ok) {
                setChatMessage({ type: "success", text: data.message || "Chat created successfully" });
                setPvtChats((prevChats) => [...prevChats, data.data]);
                return data.data;
            }
            else {
                setChatMessage({ type: "error", text: data.message || "Failed to create chat." });
                return null;
            }
        }
        catch (error) {
            console.error("Error creating chat:", error);
            setChatMessage({ type: "error", text: "An error occurred while creating chat." });
            return null;
        }
        finally {
            setIsLoading(false);
        }
    }

    async function deleteChat(chatId) {
        setIsLoading(true);

        try {
            const res = await fetch(`/api/conversations?conversation=${chatId}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                }
            });

            const data = await res.json();

            if (res.ok) {
                setChatMessage({ type: "success", text: data.message || "Chat deleted successfully" });
                await getChats(); 
            }
            else {
                setChatMessage({ type: "error", text: data.message || "Failed to delete chat." });
            }
        }
        catch (error) {
            console.error("Error deleting chat:", error);
            setChatMessage({ type: "error", text: "An error occurred while deleting chat." });
        }
        finally {
            setIsLoading(false);
        }
    }

    async function getChats() {
        setIsLoading(true);
        
        try {
            const res = await fetch("/api/conversations");
            const data = await res.json();

            if (res.ok) {
                setChatMessage({ type: "success", text: data.message || "Chats fetched successfully" });
                setPvtChats(data.data);
            }
            else {
                setPvtChats({ type: "error", text: data.message || "Failed to fetch chats." });
            }
        }
        catch (error) {
            console.error("Error fetching chat data:", error);
            setChatMessage({ type: "error", text: "An error occurred while fetching chats." });
        }
        finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        if(user){
            getChats();
        }
    }, [user]); 


    return (
        <ChatContext.Provider value={{ pvtChats, setPvtChats , createChat, deleteChat, getChats , isLoading, chatMessage, setChatMessage }}>
            {children}
        </ChatContext.Provider>
    );
};

export const useChats = () => {
    const context = useContext(ChatContext);

    if (!context) {
        throw new Error("useChats must be used within ChatProvider");
    }

    return context;
};
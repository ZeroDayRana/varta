"use client";

import { createContext, useContext, useState } from 'react';

const MessageContext = createContext();

export const MessageProvider = ({ children }) => {
    const [messages, setMessages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);


    async function getMessages(conversationId) {
        setIsLoading(true);

        try {
            const res = await fetch(`/api/messages?conversation=${conversationId}`);
            const data = await res.json();

            if (res.ok) {
                setMessages(data.data);
                console.log("Messages data:", data.data);
            }
            else {
                console.error("Failed to fetch messages:", data.message || "Unknown error");
            }
        }
        catch (error) {
            console.error("Error fetching chat data:", error);
        }
        finally {
            setIsLoading(false);
        }
    }


async function deleteMessage(messageId) {
    setIsLoading(true);

    try {
        const res = await fetch(`/api/messages?messageId=${messageId}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            }
        });

        const data = await res.json();

        if (res.ok) {
            await getMessages(); 
        }
        else {
            console.error("Failed to delete message:", data.message || "Unknown error");
        }
    }
    catch (error) {
        console.error("An error occurred while deleting message:", error);
    }
    finally {
        setIsLoading(false);
    }
}

    return (
        <MessageContext.Provider value={{ messages, setMessages, deleteMessage, getMessages, isLoading }}>
            {children}
        </MessageContext.Provider>
    );
};

export const useMessages = () => {
    const context = useContext(MessageContext);

    if (!context) {
        throw new Error("useMessages must be used within MessageProvider");
    }

    return context;
};
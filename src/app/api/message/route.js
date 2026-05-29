import { connectDB } from "@/lib/db";
import Message from "@/models/Message";
import { NextResponse } from "next/server";

// Adding Message to db
export async function POST(req) {
    try {
        await connectDB();

        const body = await req.json();
        const { conversationId, message, sender } = body;

        const newMessage = await Message.create({
            conversationId,
            message,
            sender
        });

        return NextResponse.json(
            { 
                success: true,
                message: "Message created successfully", 
                data: newMessage 
            },
            { status: 201 }
        );

    }
    catch (err) {
        return NextResponse.json(
            {
                success: false,
                message: "Failed to create message",
                error: err.message,
            },
            { status: 500 }
        )
    }
};

// Get messages for a conversation
export async function GET(req) {
    try {
        await connectDB();

        const { searchParams } = new URL(req.url);
        const conversationId = searchParams.get("conversationId");

        if (!conversationId) {
            return NextResponse.json(
                {
                    success: false,
                    message: "conversationId is required",
                },
                { status: 400 }
            );
        }

        const messages = await Message.find({
            conversationId
        }).sort({ createdAt: 1 }); // Sort messages by creation time in ascending order

        if (messages.length === 0) {
            return NextResponse.json(
                { 
                    success: false,
                    message: "No messages found" 
                },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "Messages fetched successfully",
                data: messages
            },
            { status: 200 }
        );
    }
    catch (err) {
        return NextResponse.json(
            {
                success: false,
                message: "Failed to fetch messages",
                error: err.message,
            },
            { status: 500 }
        )
    }
};


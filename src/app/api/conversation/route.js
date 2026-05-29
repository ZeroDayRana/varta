import { connectDB } from "@/lib/db";
import Conversation from "@/models/Conversation";
import { NextResponse } from "next/server";

// Adding Conversation to db
export async function POST(req) {
    try {
        await connectDB();

        const body = await req.json();
        const { senderId, recipientId, roomtype } = body;

        // check if conversation already exists between sender and recipient
        let existingConversation = await Conversation.findOne({
            roomtype,
            participants: { $all: [senderId, recipientId] }
        }).sort({ updatedAt: -1 }); // sort by updatedAt in descending order to get the most recent conversation if multiple exist

        if (existingConversation && roomtype === "private") {
            return NextResponse.json(
                { 
                    success: true,
                    message: "Private conversation already exists",
                    data: existingConversation
                },
                { status: 200 }
            );
        }

        if (existingConversation && roomtype === "group") {
            return NextResponse.json(
                { 
                    success: true,
                    message: "Group conversation already exists",
                    data: existingConversation
                },
                { status: 200 }
            );
        }

        // if not, create a new conversation
        const conversation = await Conversation.create({
            roomtype,
            participants: [senderId, recipientId]
        });

        if (conversation && roomtype === "private") {
            return NextResponse.json(
                {
                    success: true,
                    message: "Private conversation created successfully",
                    data: conversation
                },
                { status: 201 }
            );
        }

        if (conversation && roomtype === "group") {
            return NextResponse.json(
                {
                    success: true,
                    message: "Group conversation created successfully",
                    data: conversation
                },
                { status: 201 }
            );
        }

    }
    catch (err) {
        return NextResponse.json(
            {
                success: false,
                message: "Failed to create conversation",
                error: err.message,
            },
            { status: 500 }
        )
    }
};

// Get conversations for a user
export async function GET(req) {
    try {
        await connectDB();

        const { searchParams } = new URL(req.url);
        const userId = searchParams.get("userId");

        const conversations = await Conversation.find({
            participants: userId
        }).sort({ updatedAt: -1 }); // sort by updatedAt in descending order to get the most recent conversations first

        if (conversations.length === 0) {
            return NextResponse.json(
                { 
                    success: false,
                    message: "No conversations found" 
                },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { 
                success: true,
                message: "Conversations fetched successfully",
                data: conversations 
            },
            { status: 200 }
        );
    }   
    catch (err) {
        return NextResponse.json(
            {
                success: false,
                message: "Failed to fetch user conversations",
                error: err.message,
            },
            { status: 500 }
        )
    }
};
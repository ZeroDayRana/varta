import { connectDB } from "@/lib/db";
import Message from "@/models/Message";
import { getCurrentUser } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function DELETE(req) {
    try {
        await connectDB();

        const { searchParams } = new URL(req.url);
        const messageId = searchParams.get("messageId");

        if (!messageId) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Message ID is required",
                },
                { status: 400 }
            );
        }

        const message = await Message.findById(messageId);

        if (!message) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Message not found",
                },
                { status: 404 }
            );
        }

        await Message.findByIdAndDelete(messageId);

        return NextResponse.json(
            {
                success: true,
                message: "Message deleted successfully",
            },
            { status: 200 }
        );
    }
    catch (err) {
        return NextResponse.json(
            {
                success: false,
                message: "Failed to delete message",
                error: err.message,
            },
            { status: 500 }
        )
    }
};

export async function GET(req) {
    try {
        await connectDB();

        const { searchParams } = new URL(req.url);
        const conversation = searchParams.get("conversation");

        if (!conversation) {
            return NextResponse.json(
                {
                    success: false,
                    message: "conversation is required",
                },
                { status: 400 }
            );
        }

        const user = await getCurrentUser();

        if (!user) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Unauthorized"
                },
                { status: 401 }
            );
        }

        const messages = await Message.find({
            conversation
        })
            .populate("conversation")
            .populate("sender")
            .populate("seenBy")
            .sort({ createdAt: 1 });

        const normalizedMessages = messages.map(msg => ({
            ...msg.toObject(),
            sender: msg.sender._id,
        }));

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
                data: normalizedMessages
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


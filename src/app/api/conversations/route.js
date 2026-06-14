import { connectDB } from "@/lib/db";
import Conversation from "@/models/Conversation";
import Message from "@/models/Message";
import { getCurrentUser } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        await connectDB();

        const body = await req.json();
        const { senderId, recipientId, roomtype, groupName, participants } = body;

        if (!roomtype) {
            return NextResponse.json({ success: false, message: "roomtype required" }, { status: 400 });
        }

        if (roomtype === "private" && (!senderId || !recipientId)) {
            return NextResponse.json({ success: false, message: "Missing users" }, { status: 400 });
        }

        if (roomtype === "group" && (!participants || participants.length < 2)) {
            return NextResponse.json({ success: false, message: "Group needs at least 2 participants" }, { status: 400 });
        }

        let existingConversation = null;

        if (roomtype === "private") {
            existingConversation = await Conversation.findOne({
                roomtype: "private",
                participants: {
                    $all: [senderId, recipientId],
                    $size: 2
                }
            }).populate("participants");
        }

        if (roomtype === "group") {
            existingConversation = await Conversation.findOne({
                roomtype: "group",
                participants: { $all: participants }
            }).populate("participants");
        }

        if (existingConversation) {
            return NextResponse.json({
                success: true,
                message: "Conversation already exists",
                data: existingConversation
            }, { status: 200 });
        }

        let conversation;

        if (roomtype === "private") {
            conversation = await Conversation.create({
                roomtype: "private",
                participants: [senderId, recipientId]
            });

            await conversation.populate("participants");
        }

        if (roomtype === "group") { 
            conversation = await Conversation.create({
                roomtype: "group",
                participants: participants,
                groupName,
                groupAdmin: senderId
            });

            await conversation.populate("participants");
        }

        return NextResponse.json({
            success: true,
            data: conversation,
            message: `${roomtype} conversation created successfully`,
        }, { status: 201 });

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

export async function DELETE(req) {
    try {
        await connectDB();

        const { searchParams } = new URL(req.url);
        const conversationId = searchParams.get("conversation");

        if (!conversationId) {
            return NextResponse.json(
                {
                    success: false,
                    message: "conversation is required",
                },
                { status: 400 }
            );
        }

        const conversation = await Conversation.findById(conversationId);

        if (!conversation) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Conversation not found",
                },
                { status: 404 }
            );
        }

        await Conversation.findByIdAndDelete(conversationId);

        return NextResponse.json(
            {
                success: true,
                message: "Conversation deleted successfully",
            },
            { status: 200 }
        );
    }
    catch (err) {
        return NextResponse.json(
            {
                success: false,
                message: "Failed to delete conversation",
                error: err.message,
            },
            { status: 500 }
        )
    }
};

export async function GET() {
    try {
        await connectDB();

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

        const userId = user._id.toString();


        const conversations = await Conversation.find({
            participants: userId
        })
        .populate("participants", "name userAvatar")
        .sort({ updatedAt: -1 });

        if (conversations.length === 0) {
            return NextResponse.json(
                {
                    success: true,
                    message: "No conversations found",
                    data: []
                },
                { status: 200 }
            );
        }

        const conversationsWithUnread = await Promise.all(
            conversations.map(async (chat) => {
                const unread = await Message.countDocuments({
                    conversation: chat._id,
                    sender: { $ne: userId },
                    seenBy: { $ne: userId }
                });

                return {
                    ...chat.toObject(),
                    unread
                };
            })
        );

        return NextResponse.json(
            {
                success: true,
                message: "Conversations fetched successfully",
                data: conversationsWithUnread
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
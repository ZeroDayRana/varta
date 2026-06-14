import Message from "../models/Message.js";

export async function createMessage(data) {
    const message = await Message.create({
        conversation: data.roomId,
        content: data.content,
        messageType: data.messageType,
        sender: data.sender,
        status: data.status,
        seenBy: [],
    });

    return message;
}

export async function markMsgAsSeen({ conversationId, userId }) {
    const updated = await Message.updateMany(
        {
            conversation: conversationId,
            sender: { $ne: userId },
            seenBy: { $ne: userId },
        },
        {
            $addToSet: { seenBy: userId }, // IMPORTANT (avoid duplicates)
            status: "read",
        }
    );

    if (updated.modifiedCount === 0) return [];

    const updatedMessages = await Message.find({ 
        conversation: conversationId,
        sender: { $ne: userId },
        seenBy: userId,
    }).select("_id");

    return updatedMessages;
}


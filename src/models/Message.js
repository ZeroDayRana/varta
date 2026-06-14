import mongoose, { Schema } from 'mongoose';

const MessageSchema = new Schema({
    conversation: {
        type: Schema.Types.ObjectId,
        ref: "Conversation",
        required: true
    },

    content: {
        type: String,
        required: true
    },

    messageType: {
        type: String,
        enum: ["text", "image", "video", "audio", "file"],
        default: "text"
    },

    sender: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    status: {
        type: String,
        enum: ["sent", "delivered", "read"],
        default: "sent",
    },

    seenBy: {
        type: [{
            type: Schema.Types.ObjectId,
            ref: "User",
        }]
    }
}, { timestamps: true });

MessageSchema.index({ conversation: 1, createdAt: 1 });
const Message = mongoose.models.Message || mongoose.model("Message", MessageSchema);
export default Message;
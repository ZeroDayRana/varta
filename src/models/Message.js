import mongoose, { Schema, models } from 'mongoose';

const MessageSchema = new Schema({
    conversationId: {
        type: Schema.Types.ObjectId,
        ref: "Conversation",
        required: true
    },
    
    message: {
        type: String,
        required: true
    },

    sender: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    seenBy: {
        type: [{
            type: Schema.Types.ObjectId,
            ref: "User",
        }],
        default: []
    }
}, { timestamps: true });

MessageSchema.index({ conversationId: 1 });
const Message = models.Message || mongoose.model("Message", MessageSchema);
export default Message;
import mongoose, { Schema, models } from 'mongoose';

const ConversationSchema = new Schema({
    roomtype: {
        type: String,
        enum: ['private', 'group'],
        default: 'private',
        required: true
    },
    participants: [{
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    }],

    lastMessage: {
        type: String,
        default: "",
    },

    lastMessageAt: {
        type: Date,
        default: Date.now,
    },
    
    groupName: {
        type: String,
    },

    groupAvatar: {
        type: String,
    },

}, { timestamps: true });

ConversationSchema.index({ participants: 1, roomtype: 1 });
const Conversation = models.Conversation || mongoose.model("Conversation", ConversationSchema);
export default Conversation;
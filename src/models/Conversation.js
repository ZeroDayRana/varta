import mongoose, { Schema } from 'mongoose';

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

    lastReadAt: [{
        user: {
            type: Schema.Types.ObjectId,
            ref: "User"
        },
        timestamp: Date
    }],

    groupAdmin: {
        type: Schema.Types.ObjectId,
        ref: "User"
    },

    groupName: {
        type: String,
    },

    groupAvatar: {
        type: String,
        default: "https://i.pravatar.cc/150?img=3"
    }
}, { timestamps: true });

ConversationSchema.index({ participants: 1, roomtype: 1, updatedAt: -1 }); 
const Conversation = mongoose.models.Conversation || mongoose.model("Conversation", ConversationSchema);
export default Conversation;
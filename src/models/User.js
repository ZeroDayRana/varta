import mongoose, {Schema} from 'mongoose';

const UserSchema = new Schema({
    name:{
        type: String,
        required: true
    },

    email: {
        type: String,
        unique: true,
        required: true
    },

    password: {
        type: String,
        required: true
    },
    userAvatar: {
        type: String,
        default: "https://i.pravatar.cc/150?img=1"
    }
}, {timestamps: true});

const User = mongoose.models.User || mongoose.model("User", UserSchema);
export default User;
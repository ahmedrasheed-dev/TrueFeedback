import mongoose, { Schema, Document } from 'mongoose';

export interface Message extends Document {
    content: string;
    createdAt: Date;
}

const messageSchema: Schema<Message> = new Schema({
    content: { type: String, required: true },
    createdAt: { type: Date, required: true, default: Date.now },
});

export interface User extends Document {
    username: string;
    email: string;
    password: string;
    verifyCode: string;
    verifyCodeExpiry: Date;
    resetCode?: string;
    resetCodeExpiry?: Date;
    isAcceptingMessages: boolean;
    isVerified: boolean;
    provider?: string;
    providerAccountId?: string;
    messages: Message[];
}

const userSchema: Schema<User> = new Schema({
    username: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: [true, 'Password is required']
    },
    verifyCode: {
        type: String,
        default: "",
    },
    verifyCodeExpiry: {
        type: Date,
        default: null,
    },
    resetCode: {
        type: String,
        default: "",
    },
    resetCodeExpiry: {
        type: Date,
        default: null,
    },
    isAcceptingMessages: {
        type: Boolean,
        default: false
    },
    isVerified: {
        type: Boolean,

        default: false
    },
    provider: {
        type: String,
        default: 'credentials'
    },
    providerAccountId: {
        type: String,
        default: null
    },
    messages: [messageSchema],
});

const UserModel = (mongoose.models.User as mongoose.Model<User>) || (mongoose.model<User>('User', userSchema));

export default UserModel;
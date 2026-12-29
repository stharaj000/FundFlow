import mongoose from "mongoose";

const { Schema, Document } = mongoose;

export interface IUser extends Document {
    name: string;
    username?: string;
    email: string;
    profilePic?: string;
    coverPic?: string;
    createdAt: Date;
    updatedAt: Date;
    verificationRequest?: boolean;

}


const userSchema = new Schema<IUser>({
    name: {
        type: String,
        trim: true
    },

    username: {
        type: String,
        trim: true,
        required: true,
    },

    email: {
        type: String,
        required: false,
        trim: true,
        unique: true,
        lowercase: true

    },

    profilePic: {
        type: String
    },

    coverPic: {
        type: String
    },

    createdAt: {
        type: Date,
        default: Date.now
    },

    updatedAt: {
        type: Date,
        default: Date.now()
    },

    verificationRequest: {
        type: Boolean,
        default: false
    }


},
    {
        timestamps: true

    }
);

const User = mongoose.models.User || mongoose.model<IUser>('User', userSchema);

export default User;

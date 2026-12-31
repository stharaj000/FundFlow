import mongoose from "mongoose";
import { PaymentStatus } from "@/lib/types";
const { Schema, Document } = mongoose;

export interface IPaymentSchema extends Document {
    oid: string;
    name: string;
    to_user: string;
    message?: string;
    amount: number;
    createdAt?: Date;
    updatedAt?: Date;
    done?: boolean;
    paymentStatus: PaymentStatus;
    khaltiPidx: string;

}

const PaymentSchema = new Schema<IPaymentSchema>({
    name: { type: String, required: true },
    to_user: { type: String, required: true },
    oid: { type: String, required: true },
    message: { type: String },
    amount: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
    done: { type: Boolean, default: false },
    paymentStatus: {
        type: String,
        enum: Object.values(PaymentStatus),
        default: PaymentStatus.PENDING,
    },
    khaltiPidx: {
        type: String,
    },


});


const Payment =
    mongoose.models.Payment ||
    mongoose.model<IPaymentSchema>(
        "Payment",
        PaymentSchema
    );

export default Payment;



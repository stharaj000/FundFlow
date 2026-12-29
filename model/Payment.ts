import mongoose from "mongoose";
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
});


export default mongoose.model<IPaymentSchema>('Payment', PaymentSchema);




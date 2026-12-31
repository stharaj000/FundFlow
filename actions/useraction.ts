"use server"

import { connectDB } from "@/lib/mongodb"
import User from "@/model/User"
import Payment from "@/model/Payment"


export const fetchUser = async (username: string) => {
    await connectDB();

    const user = await User.findOne({ username });

    if (!user) {
        return null;
    }

    return user.toObject({ flattenObjectIds: true });
};

export const fetchPayment = async (username: string) => {
    await connectDB();

    // find all payments sotred by decreasing order of amount

    let payment = await Payment.find({ to_user: username }).sort({ amount: -1 }).lean();

    return payment;
}

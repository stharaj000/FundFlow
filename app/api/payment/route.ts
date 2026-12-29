import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Payment from "@/model/Payment";
import { error } from "console";


export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { oid, name, to_user, message, amount } = body;

        if (!oid || !name || !to_user || !message || !amount) {
            return NextResponse.json(
                { error: "Missing Required Fields!" },
                { status: 400 }
            );
        }

        const numericAmount = Number(amount);

        if (!Number.isFinite(numericAmount) || numericAmount < 1) {
            return NextResponse.json(
                { error: "Invalid amount!" },
                { status: 400 }
            );
        }

        await connectDB();

        const payment = await Payment.create({
            oid,
            to_user,
            name,
            amount: numericAmount,
            message,
            done: true
        });

        return NextResponse.json(
            {
                success: true,
                payment
            },
            { status: 201 }
        );
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { error: "Something went wrong!" },
            { status: 500 }
        );
    }
}
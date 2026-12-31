
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { PaymentRequestData, PaymentStatus } from "@/lib/types";
import Payment from "@/model/Payment";

function validateEnvironmentVariables() {
    const requiredEnvVars = [
        "NEXT_PUBLIC_BASE_URL",
        "KHALTI_LIVE_SECRET_KEY",
        "KHALTI_VERIFY_URL",
    ];

    for (const envVar of requiredEnvVars) {
        if (!process.env[envVar]) {
            throw new Error(`Missing environment variable: ${envVar}`);
        }
    }
}

// POST: Create payment and initiate Khalti checkout
export async function POST(req: Request) {

    let payment = null;

    try {
        validateEnvironmentVariables();

        const paymentData: PaymentRequestData = await req.json();

        const { name, amount, productName, transactionId, message } = paymentData;

        // Validate required strings
        if (
            typeof name !== "string" ||
            !name.trim() ||
            typeof productName !== "string" ||
            !productName.trim() ||
            typeof transactionId !== "string" ||
            !transactionId.trim()
        ) {
            return NextResponse.json(
                { error: "Invalid or missing required fields" },
                { status: 400 }
            );
        }

        // Validate amount
        const numericAmount = Number(amount);

        if (!Number.isFinite(numericAmount) || numericAmount < 10 || !Number.isInteger(numericAmount)) {
            return NextResponse.json(
                { error: "Minimum amount is NPR 10" },
                { status: 400 }
            );
        }

        // Optional message
        const cleanMessage =
            typeof message === "string" ? message.trim() : "";

        await connectDB();

        // 1. Create pending payment
        payment = await Payment.create({
            oid: transactionId.trim(),
            name: name.trim(),
            to_user: productName.trim(),
            amount: numericAmount,
            message: cleanMessage,
        });

        // 2. Initiate Khalti payment
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL!;

        const khaltiConfig = {
            return_url: `${baseUrl}/success`,
            website_url: baseUrl,
            amount: Math.round(numericAmount * 100),
            purchase_order_id: payment.oid,
            purchase_order_name: payment.to_user,
            customer_info: {
                name: "rajdai",
                email: "rajdai@gmail.com",
                phone: "9800000000",
            },
        };

        const response = await fetch(
            "https://dev.khalti.com/api/v2/epayment/initiate/",
            {
                method: "POST",
                headers: {
                    Authorization: `Key ${process.env.KHALTI_LIVE_SECRET_KEY}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(khaltiConfig),
            }
        );

        if (!response.ok) {
            // Khalti explicitly rejected initiation
            await Payment.findByIdAndUpdate(payment._id, {
                paymentStatus: PaymentStatus.FAILED,
            });

            const errorData = await response.json();

            console.error("Khalti initiation error:", errorData);

            return NextResponse.json(
                { error: "Khalti payment initiation failed" },
                { status: 502 }
            );
        }

        const khaltiResponse = await response.json();

        console.log("Khalti initiation response:", {
            pidx: khaltiResponse.pidx,
            payment_url: khaltiResponse.payment_url,
            expires_at: khaltiResponse.expires_at,
            expires_in: khaltiResponse.expires_in,
        });

        // 3. Validate Khalti response
        if (!khaltiResponse.pidx || !khaltiResponse.payment_url) {
            await Payment.findByIdAndUpdate(payment._id, {
                paymentStatus: PaymentStatus.FAILED,
            });

            return NextResponse.json(
                { error: "Invalid response from Khalti" },
                { status: 502 }
            );
        }

        // 4. Save Khalti pidx
        await Payment.findByIdAndUpdate(
            payment._id,
            {
                khaltiPidx: khaltiResponse.pidx,
            },
            { new: true }
        );

        // 5. Return checkout URL
        return NextResponse.json({
            khaltiPaymentUrl: khaltiResponse.payment_url,
        });

    } catch (err) {
        console.error("Payment API Error:", err);

        // Keep uncertain transactions PENDING.
        // A network error doesn't prove Khalti rejected the request.

        return NextResponse.json(
            {
                error: "Error creating payment session",
                details:
                    err instanceof Error ? err.message : "Unknown error",
            },
            { status: 500 }
        );
    }
}


// GET: Verify Khalti payment
export async function GET(req: Request) {
    try {
        validateEnvironmentVariables();

        const { searchParams } = new URL(req.url);

        const pidx = searchParams.get("pidx");
        const purchaseOrderId = searchParams.get("purchase_order_id");

        if (!pidx || !purchaseOrderId) {
            return NextResponse.json(
                { status: "error", message: "Missing payment details" },
                { status: 400 }
            );
        }

        await connectDB();

        // 1. Find payment using our own transaction ID (oid)
        const existingPayment = await Payment.findOne({
            oid: purchaseOrderId,
        }).select({
            _id: 1,
            oid: 1,
            amount: 1,
            paymentStatus: 1,
            khaltiPidx: 1,
        });

        if (!existingPayment) {
            return NextResponse.json(
                { status: "error", message: "Payment not found" },
                { status: 404 }
            );
        }

        if (existingPayment.paymentStatus === PaymentStatus.COMPLETED) {
            return NextResponse.json(
                { status: "error", message: "Payment already processed" },
                { status: 409 }
            );
        }

        // 2. Ensure pidx belongs to this payment
        if (existingPayment.khaltiPidx !== pidx) {
            return NextResponse.json(
                { status: "error", message: "Payment ID mismatch" },
                { status: 400 }
            );
        }

        // 3. Verify payment with Khalti
        const verifyResponse = await fetch(
            process.env.KHALTI_VERIFY_URL!,
            {
                method: "POST",
                headers: {
                    Authorization: `Key ${process.env.KHALTI_LIVE_SECRET_KEY}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ pidx }),
            }
        );

        if (!verifyResponse.ok) {
            return NextResponse.json(
                { status: "error", message: "Khalti verification failed" },
                { status: 502 }
            );
        }

        const verificationData = await verifyResponse.json();

     

        // 5. Verify pidx
        if (verificationData.pidx !== pidx) {
            return NextResponse.json(
                { status: "error", message: "Transaction ID mismatch" },
                { status: 400 }
            );
        }

        // 6. Verify payment status
        if (verificationData.status !== "Completed") {
            return NextResponse.json(
                { status: "error", message: "Payment not completed" },
                { status: 400 }
            );
        }

        // 7. Verify amount (database rupees vs Khalti paisa)
        const expectedAmount = Math.round(existingPayment.amount * 100);

        if (Number(verificationData.total_amount) !== expectedAmount) {
            return NextResponse.json(
                { status: "error", message: "Payment amount mismatch" },
                { status: 400 }
            );
        }

        // 8. Check if pidx has already been used
        const duplicatePidx = await Payment.findOne({
            khaltiPidx: pidx,
            _id: { $ne: existingPayment._id },
        });

        if (duplicatePidx) {
            return NextResponse.json(
                { status: "error", message: "Transaction already used" },
                { status: 409 }
            );
        }

        // 9. Update payment atomically
        const updatedPayment = await Payment.findOneAndUpdate(
            {
                _id: existingPayment._id,
                paymentStatus: PaymentStatus.PENDING,
                khaltiPidx: pidx,
            },
            {
                $set: {
                    paymentStatus: PaymentStatus.COMPLETED,
                },
            },
            {
                new: true,
                runValidators: true,
            }
        );

        if (!updatedPayment) {
            return NextResponse.json(
                { status: "error", message: "Payment could not be updated" },
                { status: 409 }
            );
        }

        return NextResponse.json({
            status: "success",
            message: "Payment verified successfully",
        });

    } catch (err) {
        console.error("Payment verification error:", err);

        return NextResponse.json(
            {
                status: "error",
                message: "Payment verification failed",
            },
            { status: 500 }
        );
    }
}

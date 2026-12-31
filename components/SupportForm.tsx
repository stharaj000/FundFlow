
"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { v4 as uuidv4 } from "uuid";

interface SupportFormProps {
    username: string;
}

const SupportForm = ({ username }: SupportFormProps) => {
    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (loading) return;

        const numericAmount = Number(amount);

        if (
            !name.trim() ||
            !Number.isFinite(numericAmount) ||
            numericAmount <= 0
        ) {
            setError("Please enter a valid name and amount.");
            return;
        }

        setLoading(true);
        setError("");

        const newForm = {
            transactionId: uuidv4(),
            productName: username,
            name: name.trim(),
            amount: String(numericAmount),
            message: message.trim(),
        };

        try {
            const response = await fetch("/api/checkout-session", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(newForm),
            });

            const responseText = await response.text();

            console.log("GOT the response text: ", responseText);

            let data;

            try {
                data = responseText
                    ? JSON.parse(responseText)
                    : {};
            }

            catch {
                throw new Error("Server returned an invalid response.");
            }

            if (!response.ok) {
                throw new Error(
                    data.error ||
                    data.message ||
                    "Payment initiation failed."
                );
            }

            if (!data.khaltiPaymentUrl) {
                throw new Error("Khalti payment URL was not received.");
            }

            // Redirect user to Khalti checkout.
            window.location.assign(data.khaltiPaymentUrl);

        } catch (error) {
            console.error("Submission failed:", error);

            setError(
                error instanceof Error
                    ? error.message
                    : "Payment initiation failed."
            );

            setLoading(false);
        }
    };

    return (
        <div className="rounded-2xl border border-white/10 bg-[#0b0b0f]/85 p-6">

            <h2 className="text-xl font-semibold text-white">
                Send funds
            </h2>

            <p className="mt-1 text-sm text-zinc-400">
                Support @{username} with a one-time contribution.
            </p>

            <form
                className="mt-5 flex flex-col gap-4"
                onSubmit={handleSubmit}
            >

                <div className="flex flex-col gap-2">
                    <label
                        htmlFor="name"
                        className="text-sm font-medium text-zinc-200"
                    >
                        Your Name
                    </label>

                    <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(event) =>
                            setName(event.target.value)
                        }
                        placeholder="Enter name"
                        className="h-10 rounded-xl border-white/10 bg-white/[0.04] px-3.5 text-white placeholder:text-zinc-500"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label
                        htmlFor="amount"
                        className="text-sm font-medium text-zinc-200"
                    >
                        Amount (NPR)
                    </label>

                    <Input
                        id="amount"
                        name="amount"
                        type="number"
                        min="10"
                        step="1"
                        required
                        value={amount}
                        onChange={(event) =>
                            setAmount(event.target.value)
                        }
                        placeholder="Enter amount"
                        className="h-10 rounded-xl border-white/10 bg-white/[0.04] px-3.5 text-white placeholder:text-zinc-500"
                    />
                </div>

                <div className="flex gap-4">
                    {[10, 100, 999].map((value) => (
                        <Button
                            key={value}
                            type="button"
                            variant="outline"
                            className="h-16 w-20 rounded-xl bg-white font-semibold text-white hover:bg-violet-100"
                            onClick={() => setAmount(String(value))}
                        >
                            Rs.{value}
                        </Button>
                    ))}
                </div>

                <div className="flex flex-col gap-2">
                    <label
                        htmlFor="message"
                        className="text-sm font-medium text-zinc-200"
                    >
                        Message (optional)
                    </label>

                    <textarea
                        id="message"
                        name="message"
                        value={message}
                        onChange={(event) =>
                            setMessage(event.target.value)
                        }
                        placeholder="Say something nice"
                        className="h-40 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-white placeholder:text-zinc-500"
                    />
                </div>

                {error && (
                    <p className="text-sm text-red-400">
                        {error}
                    </p>
                )}

                <Button
                    type="submit"
                    disabled={loading}
                    className="h-10 w-full rounded-xl bg-white font-semibold text-black hover:bg-violet-100"
                >
                    {loading ? "Redirecting to Khalti..." : "Send Funds"}
                </Button>

            </form>
        </div>
    );
};

export default SupportForm;

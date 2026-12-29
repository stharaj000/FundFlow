"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { v4 as uuidv4 } from "uuid";

interface SupportFormProps {
    username: string;
}

interface FormData {
    oid: string;
    to_user: string;
    name: string;
    amount: string;
    message: string;
}

const SupportForm = ({ username }: SupportFormProps) => {
    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const [submitForm, setSubmitForm] = useState<FormData[]>([]);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const newForm = {
            oid: uuidv4(),
            to_user: username,
            name: name,
            amount: amount,
            message: message
        };



        setSubmitForm((prev) =>
            [...prev, newForm]
        )

        try {
            const response = await fetch("/api/payment", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(newForm)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error);
            }

            console.log("Payment saved: ", data.payment);

            setName("");
            setAmount("");
            setMessage("");
            setSubmitted(true);

        } catch (error) {
            console.error("Submission Failed: ", error);
        }
    };

    return (
        <div className="rounded-2xl border border-white/10 bg-[#0b0b0f]/85 p-6">
            <h2 className="text-xl font-semibold text-white">Send funds</h2>
            <p className="mt-1 text-sm text-zinc-400">
                Support @{username} with a one-time contribution.
            </p>

            <form className="mt-5 flex flex-col gap-4" onSubmit={handleSubmit}>
                <div className="flex flex-col gap-2">
                    <label htmlFor="amount" className="text-sm font-medium text-zinc-200">
                        Your Name
                    </label>
                    <Input
                        id="name"
                        name="name"
                        type="text"
                        min="1"
                        required
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Enter name"
                        className="h-10 rounded-xl border-white/10 bg-white/[0.04] px-3.5 text-white placeholder:text-zinc-500"
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="amount" className="text-sm font-medium text-zinc-200">
                        Amount (NPR)
                    </label>
                    <Input
                        id="amount"
                        name="amount"
                        type="number"
                        min="1"
                        required
                        value={amount}
                        onChange={(event) => setAmount(event.target.value)}
                        placeholder="Enter amount"
                        className="h-10 rounded-xl border-white/10 bg-white/[0.04] px-3.5 text-white placeholder:text-zinc-500"
                    />
                </div>


                <div className="preAmount flex gap-4">
                    <Button
                        type="button"
                        variant={"outline"}
                        className="h-16 w-20 rounded-xl bg-white font-semibold text-white hover:bg-violet-100"
                        onClick={() => {
                                setAmount('10')
                        }}
                    >
                        Rs.10
                    </Button>
                    <Button
                        type="button"
                        variant={"outline"}
                        className="h-16 w-20 rounded-xl bg-white font-semibold text-white hover:bg-violet-100"
                        onClick={() => {
                                setAmount('100')
                        }}
                    >
                        Rs.100
                    </Button>
                    <Button
                        type="button"
                        variant={"outline"}
                        className="h-16 w-20 rounded-xl bg-white font-semibold text-white hover:bg-violet-100"
                        onClick={() => {
                                setAmount('999')
                        }
                        }
                    >
                        Rs.999
                    </Button>
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-sm font-medium text-zinc-200">
                        Message (optional)
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        placeholder="Say something nice"
                        className="p-4 h-40 rounded-xl border-white/10 bg-white/[0.04] text-white placeholder:text-zinc-500"
                    />
                </div>


                <Button
                    type="submit"
                    className="h-10 w-full rounded-xl bg-white font-semibold text-black hover:bg-violet-100"
                >
                    Send Funds
                </Button>
            </form>

            {submitted && (
                <p className="mt-4 text-sm text-violet-300">
                    Thank you, {submitForm.at(-1)?.name}! You have sent Rs.{submitForm.at(-1)?.amount} to @{username}.
                </p>
            )}
        </div>
    );
};

export default SupportForm;

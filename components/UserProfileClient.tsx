"use client"

import { Share2, UserRoundX, ArrowLeft, House, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import SupportForm from "@/components/SupportForm";
import { useState, useEffect } from "react";
import Image from "next/image";
import { fetchPayment, fetchUser } from "@/actions/useraction";
import {  redirect } from "next/navigation";

interface FundReceived {
    name: string;
    amount: number;
    message: string;
    timeAgo: string;
}

interface UserProfileClientProps {
    username: string;
}

const UserProfileClient = ({ username }: UserProfileClientProps) => {


    const displayName = username.charAt(0).toUpperCase() + username.slice(1);
    const avatarInitial = username.charAt(0).toUpperCase();

    const [currentUser, setCurrentUser] = useState({});
    const [Payments, setPayments] = useState<any[]>([])


    useEffect(() => {

        const getData = async () => {
            let user = await fetchUser(username);
            setCurrentUser(user);

            let dbPayments = await fetchPayment(username);
            setPayments(dbPayments);
        }

        getData();

    }, [])


    if (currentUser == null) {
        return (<div className="h-fit flex items-center justify-center  ">

            <div className="w-full  max-w-lg rounded-3xl border p-4 text-center ">

                {/* Illustration */}
                <div className="relative mx-auto mb-8 flex h-36 w-36 items-center justify-center rounded-full bg-indigo-50">

                    <div className="absolute inset-3 rounded-full border border-dashed border-indigo-200" />

                    <UserRoundX
                        size={76}
                        strokeWidth={1.4}
                        className="text-indigo-500"
                    />

                    <span className="absolute right-1 top-4 h-3 w-3 rounded-full bg-indigo-400" />
                    <span className="absolute bottom-5 left-1 h-2 w-2 rounded-full bg-rose-400" />
                </div>

                {/* Error Badge */}
                <span className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-4 py-2 text-xs font-bold tracking-widest text-rose-500">
                    <SearchX size={15} />
                    404 ERROR
                </span>

                {/* Heading */}
                <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
                    No User Found!
                </h1>

                {/* Description */}
                <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-slate-500 sm:text-base">
                    Oops! We couldn't find the user you're looking for.
                    The account may not exist, or the user information
                    might be incorrect.
                </p>

                {/* Buttons */}
                <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">

                    <button
                        onClick={() => redirect("/")}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-700"
                    >
                        <ArrowLeft size={18} />
                        Go Back
                    </button>


                </div>

                {/* Footer */}
                <div className="mt-10 border-t border-slate-100 pt-6">
                    <p className="text-xs text-slate-400">
                        Need assistance? Please contact support.
                    </p>
                </div>

            </div>
        </div>)
    }



    return (
        <div className="mx-auto w-full max-w-6xl flex flex-col gap-8">
            {/* Banner */}
            <div className="relative z-0 h-48 w-full overflow-hidden rounded-3xl border border-white/10  md:h-84">
                <Image
                    width={800}
                    height={800}
                    src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/7384968/fe2172ed9b7549249af36c4548e19feb/eyJ3IjoxNjAwLCJ3ZSI6MX0%3D/5.jpeg?token-hash=-n9-7A4lpooDGiCGsyu8VVQe9ASv3RLX6PCpOBtJlGY%3D&token-time=1799020800"
                    alt="Image"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Profile picture, name, bio, buttons */}
            <div className="relative z-10 -mt-24 flex flex-col items-center text-center">
                <div className="relative z-10 flex h-32 w-32 items-center justify-center rounded-full border-4 border-neutral-950 bg-gradient-to-br from-slate-500 to-slate-600 text-4xl font-bold text-white shadow-2xl overflow-hidden">
                    <Image src={"/PhoenixAvatar.png"} width={200} height={200} alt="avatar" />
                </div>

                <h1 className="mt-4 text-3xl font-bold text-white">{displayName}</h1>
                <p className="text-sm text-zinc-400">@{username}</p>

                <p className="mt-4 max-w-xl text-sm leading-6 text-zinc-300">
                    Hi, I&apos;m {displayName}! I create projects I love and share them with
                    my community. Your support helps me keep creating.
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Button className="rounded-xl bg-white px-5 font-semibold text-black hover:bg-violet-100">
                        Become a member
                    </Button>
                    <Button
                        variant="outline"
                        className="rounded-xl border-white/15 bg-white/[0.04] px-5 text-white hover:bg-white/10"
                    >
                        <Share2 className="h-4 w-4" />
                        Share
                    </Button>
                </div>
            </div>

            {/* Funds received + support form */}
            <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#0b0b0f]/85 p-6">
                    <p className="text-sm font-medium text-zinc-400">Funds received</p>
                    <p className="mt-2 text-4xl font-bold text-white">Rs.12,480</p>
                    <p className="mt-1 text-sm text-zinc-500">
                        From {Payments.length} supporters so far
                    </p>

                    <ul className="mt-6 flex h-[500px] overflow-y-auto scrollbar-thumb-gray-900 flex-col gap-4 border-t border-white/10 pt-5">
                        {Payments.map((fund) => (
                            <li key={fund.oid} className="flex items-start gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-slate-500 to-slate-600 text-sm font-semibold text-white">
                                    {fund.name.charAt(0).toUpperCase()}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-2">
                                        <p className="truncate text-sm font-medium text-white">{fund.name}</p>
                                        <p className="shrink-0 text-sm font-semibold text-white ">Rs.{fund.amount}</p>
                                    </div>
                                    <p className="truncate text-sm text-zinc-400">{fund.message}</p>
                                    <p className="mt-0.5 text-xs text-zinc-500">{fund.timeAgo}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                <SupportForm username={username} />
            </div>
        </div>
    );
};

export default UserProfileClient;

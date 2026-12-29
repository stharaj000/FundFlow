import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import SupportForm from "@/components/SupportForm";
import Image from "next/image";
import { url } from "inspector";

interface FundReceived {
    name: string;
    amount: number;
    message: string;
    timeAgo: string;
}

const dummyFundsReceived: FundReceived[] = [
    { name: "Aarav Sharma", amount: 250, message: "Love your work, keep it up!", timeAgo: "2 hours ago" },
    { name: "Maya Patel", amount: 100, message: "Happy to support this project.", timeAgo: "5 hours ago" },
    { name: "Daniel Kim", amount: 500, message: "Can't wait for the next release!", timeAgo: "1 day ago" },
    { name: "Sofia Rossi", amount: 75, message: "You inspire me. Thank you!", timeAgo: "2 days ago" },
    { name: "Noah Williams", amount: 300, message: "Keep creating great things.", timeAgo: "3 days ago" },
];

const UserProfilePage = async ({ params }: PageProps<'/[username]'>) => {
    const { username } = await params;

    const displayName = username.charAt(0).toUpperCase() + username.slice(1);
    const avatarInitial = username.charAt(0).toUpperCase();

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
                        From 128 supporters so far
                    </p>

                    <ul className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-5">
                        {dummyFundsReceived.map((fund) => (
                            <li key={fund.name} className="flex items-start gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-slate-500 to-slate-600 text-sm font-semibold text-white">
                                    {fund.name.charAt(0)}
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

export default UserProfilePage;

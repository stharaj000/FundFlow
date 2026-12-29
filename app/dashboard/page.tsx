"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const DashboardPage = () => {
    const router = useRouter();
    const { status } = useSession();


    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/login");
        }
    }, [status, router]);


    if (status === "loading") {
        return (
            <div className="w-full h-full flex justify-center items-center">
                Loading...
            </div>
        );
    }

    if (status === "authenticated") {
        return (
            <div className="flex flex-col items-center justify-center h-full gap-8">
                <h1 className="text-4xl font-bold">Dashboard</h1>

                <form
                    className="w-full max-w-sm flex flex-col gap-4"
                    onSubmit={(event) => event.preventDefault()}
                >
                    <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-sm font-medium">
                            Name
                        </label>
                        <Input id="name" name="name" type="text" placeholder="Enter your name" />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-sm font-medium">
                            Email
                        </label>
                        <Input id="email" name="email" type="email" placeholder="Enter your email" />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="goal" className="text-sm font-medium">
                            Funding Goal
                        </label>
                        <Input id="goal" name="goal" type="number" placeholder="Enter your goal amount" />
                    </div>

                    <Button type="submit" className="w-full">
                        Save
                    </Button>
                </form>
            </div>
        );
    }
};

export default DashboardPage;

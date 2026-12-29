"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
// import { Separator } from "@/components/ui/separator";

const linkGroups = [
    {
        title: "Platform",
        links: [
            { label: "Explore", href: "/explore" },
            { label: "How it works", href: "/how-it-works" },
            { label: "For creators", href: "/creators" },
        ],
    },
    {
        title: "Resources",
        links: [
            { label: "Help center", href: "/help" },
            { label: "Creator guide", href: "/guides" },
            { label: "Community", href: "/community" },
            { label: "API docs", href: "/docs" },
        ],
    },
];

const socials = [
    {
        label: "X (Twitter)",
        href: "https://x.com",
        path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
    },
    {
        label: "GitHub",
        href: "https://github.com",
        path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
    },
    {
        label: "LinkedIn",
        href: "https://linkedin.com",
        path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    },
    {
        label: "Instagram",
        href: "https://instagram.com",
        path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.949.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
    },
    {
        label: "YouTube",
        href: "https://youtube.com",
        path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
    },
];

const CURRENT_YEAR = 2026;

const Footer = () => {
    const [subscribed, setSubscribed] = useState(false);

    return (
        <footer className="px-4 pb-4 pt-16 sm:px-6 sm:pb-6 lg:px-8">
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b0b0f] text-white shadow-2xl shadow-black/30">
                {/* Ambient glow */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 -top-48 h-96 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.28),transparent_65%)]"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-indigo-600/15 blur-3xl"
                />

                <div className="relative px-6 pt-12 sm:px-10 lg:px-14 lg:pt-16">
                    <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
                        {/* Brand + newsletter */}
                        <div className="lg:col-span-5">
                            <Link href="/" className="inline-flex items-center gap-2.5">
                                <span className="flex h-9 w-9 items-center justify-center rounded-xl shadow-lg shadow-violet-500/25">
                                    <Image src="/favicon.ico" alt="FundFlow" height={100} width={100}></Image>
                                </span>
                                <span className="text-xl font-bold tracking-tight text-white">
                                    FundFlow<span className="text-violet-400">.</span>
                                </span>
                            </Link>

                            <p className="mt-5 max-w-sm text-sm leading-6 text-zinc-400">
                                Send, receive, and grow funds with the creators you love. Fast,
                                secure, and built for the modern creator economy.
                            </p>

                            <div className="mt-8 max-w-sm">
                                <p className="text-sm font-semibold text-white">
                                    Stay in the loop
                                </p>
                                <p className="mt-1 text-xs leading-5 text-zinc-500">
                                    Product updates and creator insights, once a month.
                                </p>

                                {subscribed ? (
                                    <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-violet-400/20 bg-violet-500/10 px-4 py-3 text-sm text-violet-200">
                                        <Check className="h-4 w-4 shrink-0 text-violet-400" />
                                        You&apos;re on the list. Talk soon!
                                    </div>
                                ) : (
                                    <form
                                        className="mt-4 flex flex-col gap-2.5 sm:flex-row"
                                        onSubmit={(event) => {
                                            event.preventDefault();
                                            setSubscribed(true);
                                        }}
                                    >
                                        <label htmlFor="footer-email" className="sr-only">
                                            Email address
                                        </label>
                                        <Input
                                            id="footer-email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            required
                                            placeholder="you@example.com"
                                            className="h-10 rounded-xl border-white/10 bg-white/[0.04] px-3.5 text-sm text-white placeholder:text-zinc-500 focus-visible:border-violet-400/60 focus-visible:ring-violet-500/20"
                                        />
                                        <Button
                                            type="submit"
                                            className="h-10 shrink-0 rounded-xl bg-white px-4 font-semibold text-black hover:bg-violet-100"
                                        >
                                            Subscribe
                                            <ArrowUpRight className="h-4 w-4" />
                                        </Button>
                                    </form>
                                )}
                            </div>

                            <div className="mt-8 flex items-center gap-1.5">
                                {socials.map((social) => (
                                    <Button
                                        key={social.label}
                                        asChild
                                        variant="ghost"
                                        size="icon"
                                        className="rounded-xl text-zinc-400 hover:bg-white/10 hover:text-white"
                                    >
                                        <a
                                            href={social.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            aria-label={social.label}
                                        >
                                            <svg
                                                viewBox="0 0 24 24"
                                                fill="currentColor"
                                                aria-hidden="true"
                                                className="h-4 w-4"
                                            >
                                                <path d={social.path} />
                                            </svg>
                                        </a>
                                    </Button>
                                ))}
                            </div>
                        </div>


                        {/* Navigation */}
                        <nav
                            aria-label="Footer"
                            className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:col-start-10"
                        >
                            {linkGroups.map((group) => (
                                <div key={group.title}>
                                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                                        {group.title}
                                    </h3>
                                    <ul className="mt-4 space-y-3">
                                        {group.links.map((link) => (
                                            <li key={link.label}>
                                                <Link
                                                    href={link.href}
                                                    className="group inline-flex items-center gap-1 text-sm text-zinc-400 transition-colors hover:text-white"
                                                >
                                                    {link.label}
                                                    <ArrowUpRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </nav>
                    </div>
                    <hr className=" mt-2" />

                    <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                            <span>© {CURRENT_YEAR} FundFlow, Inc.</span>
                            
                        </div>

                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-500">
                            <Link
                                href="/privacy"
                                className="transition-colors hover:text-white"
                            >
                                Privacy
                            </Link>
                            <Link href="/terms" className="transition-colors hover:text-white">
                                Terms
                            </Link>
                            <Link
                                href="/cookies"
                                className="transition-colors hover:text-white"
                            >
                                Cookies
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

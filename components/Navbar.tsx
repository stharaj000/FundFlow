"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import { useParams } from "next/navigation";
import mongoose from "mongoose";
import Payment from "@/model/Payment";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const pathName = usePathname();

  const { data: session } = useSession()




  const navLinks = [
    { name: "Explore", href: "/explore" },
    { name: "How it works", href: "/how-it-works" },
    { name: "For creators", href: "/creators" },
  ];

  const handleSignOut = () => {
    setIsOpen(false);
    signOut({ callbackUrl: "/login" });
  };

  return (
    <nav className="fixed top-0 left-0 z-50 w-full px-4 pt-4">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0b0b0f]/85 px-5 py-4 shadow-2xl shadow-black/10 backdrop-blur-xl">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl">
              <Image
                src="/favicon.ico"
                alt="FundFlow"
                height={36}
                width={36}
              />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              FundFlow
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-zinc-400 transition hover:text-white"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 md:flex">

            {!session &&
              <>
                <Link
                  href="/login"
                  className="group flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-black transition hover:bg-violet-100"
                >
                  Start creating
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </>

            }
            {session &&
              <> {pathName == "/dashboard" || pathName == "/" ?
                <Link
                  href={`/${session?.user?.name}`}
                  className="rounded-xl px-4 py-2.5 text-sm font-semibold text-zinc-300 transition hover:bg-white/5 hover:text-white"
                >
                  Your Page
                </Link> : <Link
                  href="/dashboard"
                  className="rounded-xl px-4 py-2.5 text-sm font-semibold text-zinc-300 transition hover:bg-white/5 hover:text-white"
                >
                  Dashboard
                </Link>
              }

                <Button onClick={handleSignOut}>Sign Out</Button>
              </>
            }
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-white transition hover:bg-white/10 md:hidden"
            aria-label="Toggle navigation"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="mt-2 rounded-2xl border border-white/10 bg-[#0b0b0f]/95 p-5 shadow-xl backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white"
                >
                  {link.name}
                </Link>
              ))}

              <div className="my-2 h-px bg-white/10" />

              {!session && (
                <>
                  <Link
                    href="/signup"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-black transition hover:bg-violet-100"
                  >
                    Start creating
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </>
              )}

              {session && (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm font-semibold text-white hover:bg-white/5"
                  >
                    Dashboard
                  </Link>
                  <Button onClick={handleSignOut} className="w-full">
                    Sign Out
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

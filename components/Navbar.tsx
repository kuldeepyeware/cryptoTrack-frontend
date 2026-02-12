"use client";

import Link from "next/link";
import { SignInButton, SignUpButton, UserButton, useAuth } from "@clerk/nextjs";
import { TrendingUp } from "lucide-react";

export default function Navbar() {
  const { isSignedIn } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0b0f1a]/80 backdrop-blur-md border-b border-[#1e293b]">
      <div className="max-w-7xl mx-auto px-4 lg:px-0 ">
        <div className="flex justify-between items-center h-14">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-white">CryptoTrack</span>
          </Link>

          <div className="flex items-center gap-3">
            {isSignedIn ? (
              <>
                <UserButton afterSignOutUrl="/" />
              </>
            ): (
              <>
                  <SignInButton mode="modal">
                    <button className="text-sm font-medium text-slate-400 hover:text-white transition-colors cursor-pointer">
                      Sign In
                    </button>
                  </SignInButton>
                  <SignUpButton mode="modal">
                    <button className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg font-medium text-sm transition-colors cursor-pointer">
                      Get Started
                    </button>
                  </SignUpButton>
                </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

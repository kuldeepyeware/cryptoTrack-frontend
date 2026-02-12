"use client";

import Link from "next/link";
import { SignInButton, SignUpButton, useAuth, UserButton } from "@clerk/nextjs";
import {
  Shield,
  BarChart3,
  Zap,
  ArrowRight,
  Coins,
  Eye,
  PieChart,
} from "lucide-react";
import Navbar from "@/components/Navbar";

export default function LandingPage() {
  const { isSignedIn } = useAuth();

  return (
    <div className="min-h-screen bg-[#0b0f1a]">
      {/* ===== Navbar ===== */}
      <Navbar />

      {/* ===== Hero ===== */}
      <section className="pt-36 pb-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 text-indigo-400 rounded-full text-sm font-medium mb-8 border border-indigo-500/20">
            <Zap className="w-3.5 h-3.5" />
            Real-time crypto tracking
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
            Track Your Crypto{" "}
            <span className="text-indigo-400">Portfolio</span>
          </h1>

          <p className="text-lg text-slate-400 max-w-xl mx-auto mb-10 leading-relaxed">
            Add your holdings, get live prices from CoinGecko, and see your
            profit & loss — all in one clean dashboard.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            {isSignedIn ? (
              <Link
                href="/dashboard"
                className="group px-7 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-semibold text-base transition-colors flex items-center gap-2"
              >
                Go to Dashboard
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ) : (
              <>
                <SignUpButton mode="modal">
                  <button className="group px-7 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-semibold text-base transition-colors flex items-center gap-2 cursor-pointer">
                    Start Tracking Free
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </SignUpButton>
                <SignInButton mode="modal">
                  <button className="px-7 py-3 border border-[#1e293b] hover:border-slate-600 text-slate-300 rounded-xl font-semibold text-base transition-colors cursor-pointer">
                    Sign In
                  </button>
                </SignInButton>
              </>
            )}
          </div>

          {/* Mini Stats */}
          <div className="flex justify-center gap-12 mt-16">
            {[
              { value: "Real-time", label: "Live Prices" },
              { value: "10,000+", label: "Coins" },
              { value: "$0", label: "Free Forever" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-xl font-bold text-white">{s.value}</div>
                <div className="text-xs text-slate-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Features ===== */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-white mb-3">
              Everything you need
            </h2>
            <p className="text-slate-400 max-w-md mx-auto">
              Simple, powerful tools for managing your crypto investments.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: Eye, title: "Live Prices", desc: "Real-time data from CoinGecko covering 10,000+ cryptocurrencies.", color: "bg-indigo-500" },
              { icon: PieChart, title: "Portfolio Analytics", desc: "Visual asset allocation charts that update as prices change.", color: "bg-cyan-500" },
              { icon: BarChart3, title: "Profit & Loss", desc: "See your gains, losses, and percentage returns at a glance.", color: "bg-emerald-500" },
              { icon: Coins, title: "Multi-Asset", desc: "Add Bitcoin, Ethereum, Solana, and thousands more coins.", color: "bg-amber-500" },
              { icon: Shield, title: "Secure Auth", desc: "Enterprise-grade authentication powered by Clerk.", color: "bg-rose-500" },
              { icon: Zap, title: "Lightning Fast", desc: "Built on Next.js and FastAPI for instant performance.", color: "bg-violet-500" },
            ].map((f) => (
              <div
                key={f.title}
                className="p-5 rounded-xl bg-[#111827] border border-[#1e293b] hover:border-slate-600 transition-colors group"
              >
                <div className={`w-10 h-10 ${f.color} rounded-lg flex items-center justify-center mb-3`}>
                  <f.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-sm font-semibold text-white mb-1">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="rounded-2xl bg-[#111827] border border-[#1e293b] p-10">
            <h2 className="text-2xl font-bold text-white mb-3">
              Ready to track your portfolio?
            </h2>
            <p className="text-slate-400 mb-8 max-w-sm mx-auto">
              Join now and start monitoring your crypto investments with
              real-time data.
            </p>
            {isSignedIn ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-semibold transition-colors"
              >
                Open Dashboard
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <SignUpButton mode="modal">
                <button className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-semibold transition-colors cursor-pointer">
                  Get Started — It&apos;s Free
                  <ArrowRight className="w-4 h-4" />
                </button>
              </SignUpButton>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

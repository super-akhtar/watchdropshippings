// ─── Register Page ────────────────────────────────────────────────────────────
"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error ?? "Registration failed. Please try again.");
      setLoading(false);
      return;
    }

    const signInRes = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl: "/",
    });

    setLoading(false);

    if (signInRes?.error) {
      router.push("/login");
      return;
    }

    router.push("/");
    router.refresh();
  }

  async function handleGoogle() {
    setLoading(true);
    await signIn("google", { callbackUrl: "/" });
  }

  return (
    <main className="min-h-screen bg-white flex flex-col">
      {/* ── Top bar ── */}
      <div className="border-b border-black/[0.06] bg-white">
        <div className="max-w-[1500px] mx-auto px-4 md:px-8 py-5">
          <Link
            href="/"
            className="flex items-baseline gap-2.5 w-fit"
            aria-label="Tempus Watches Home"
          >
            <span className="font-display text-[22px] font-light tracking-[0.22em] uppercase leading-none text-[#0D0D0B]">
              Tempus
            </span>
            <span className="inline-block w-px h-3.5 bg-[#9A7428] self-center" />
            <span className="font-sans text-[8.5px] tracking-[0.28em] uppercase text-[#9A7428] font-normal leading-none self-center mt-0.5">
              Est. MMXXIV
            </span>
          </Link>
        </div>
      </div>

      {/* ── Form ── */}
      <div className="flex-1 flex items-center justify-center px-4 md:px-8 py-16 md:py-20">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="mb-10 text-center">
            <div className="flex items-center justify-center gap-3 mb-5">
              <span className="block w-6 h-px bg-[#9A7428]" />
              <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#9A7428]">
                Join Tempus
              </span>
              <span className="block w-6 h-px bg-[#9A7428]" />
            </div>

            <h1 className="font-display font-light leading-[1.05] tracking-[-0.01em] text-[#0D0D0B] mb-3" style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)" }}>
              Create <span className="italic text-[#9A7428] heading">Account</span>
            </h1>

            <p className="font-sans text-[13px] text-[#7A7670] font-light">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-[#0D0D0B] font-medium underline underline-offset-4 decoration-[#9A7428]/40 hover:decoration-[#9A7428] transition-colors duration-200"
              >
                Sign in
              </Link>
            </p>
          </div>

          {/* Google */}
          <button
            onClick={handleGoogle}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 border border-black/[0.08] bg-white text-[#0D0D0B] font-sans text-[10px] font-medium tracking-[0.2em] uppercase py-4 hover:bg-[#FAFAF7] hover:border-black/[0.12] transition-all duration-300 disabled:opacity-50 mb-8"
          >
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 h-px bg-black/[0.08]" />
            <span className="font-sans text-[10px] text-[#7A7670] tracking-[0.2em] uppercase">or</span>
            <div className="flex-1 h-px bg-black/[0.08]" />
          </div>

          {/* Error */}
          {error && (
            <div className="mb-6 px-4 py-3 bg-red-500/5 border border-red-500/20 text-red-600 font-sans text-[13px] font-light">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleRegister} className="flex flex-col gap-5">
            <div>
              <label
                htmlFor="name"
                className="block font-sans text-[9px] text-[#7A7670] tracking-[0.3em] uppercase mb-2"
              >
                Full Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="John Doe"
                className="w-full bg-white border border-black/[0.08] text-[#0D0D0B] font-sans text-[13px] font-light px-4 py-3.5 placeholder:text-[#7A7670]/40 focus:outline-none focus:border-[#0D0D0B] transition-colors duration-200"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block font-sans text-[9px] text-[#7A7670] tracking-[0.3em] uppercase mb-2"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full bg-white border border-black/[0.08] text-[#0D0D0B] font-sans text-[13px] font-light px-4 py-3.5 placeholder:text-[#7A7670]/40 focus:outline-none focus:border-[#0D0D0B] transition-colors duration-200"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block font-sans text-[9px] text-[#7A7670] tracking-[0.3em] uppercase mb-2"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Min. 8 characters"
                className="w-full bg-white border border-black/[0.08] text-[#0D0D0B] font-sans text-[13px] font-light px-4 py-3.5 placeholder:text-[#7A7670]/40 focus:outline-none focus:border-[#0D0D0B] transition-colors duration-200"
              />
            </div>

            <div>
              <label
                htmlFor="confirm"
                className="block font-sans text-[9px] text-[#7A7670] tracking-[0.3em] uppercase mb-2"
              >
                Confirm Password
              </label>
              <input
                id="confirm"
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full bg-white border border-black/[0.08] text-[#0D0D0B] font-sans text-[13px] font-light px-4 py-3.5 placeholder:text-[#7A7670]/40 focus:outline-none focus:border-[#0D0D0B] transition-colors duration-200"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full font-sans text-[10px] font-medium tracking-[0.2em] uppercase py-4 bg-[#0D0D0B] text-white hover:bg-[#2A2620] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {loading ? "Creating account…" : "Create Account"}
            </button>
          </form>

          <p className="mt-8 text-center font-sans text-[11px] text-[#7A7670] font-light leading-relaxed">
            By creating an account you agree to our{" "}
            <Link
              href="#"
              className="text-[#0D0D0B] font-medium underline underline-offset-4 decoration-[#9A7428]/40 hover:decoration-[#9A7428] transition-colors duration-200"
            >
              Terms
            </Link>{" "}
            and{" "}
            <Link
              href="#"
              className="text-[#0D0D0B] font-medium underline underline-offset-4 decoration-[#9A7428]/40 hover:decoration-[#9A7428] transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
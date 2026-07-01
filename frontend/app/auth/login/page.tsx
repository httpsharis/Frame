"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Loader2, Mail, Lock, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
    const router = useRouter();
    const supabase = createClient();

    const [isLoading, setIsLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // STRICT TYPING: explicitly type the HTML form event
    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setErrorMsg(null);

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });
            
            if (error) throw error;

            router.push("/dashboard");
            
        // STRICT TYPING: 'error' is unknown, we do not use 'any'
        } catch (error: unknown) {
            console.error("Login Error:", error);
            
            // TYPE GUARD: safely extract the message
            if (error instanceof Error) {
                setErrorMsg(error.message);
            } else {
                setErrorMsg("An unexpected error occurred during login.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-ink p-4">
            <div className="w-full max-w-md rounded-xl border border-hairline bg-charcoal p-8 shadow-2xl">

                <div className="mb-8 text-center">
                    <h1 className="font-display text-3xl font-bold tracking-wide text-bone">
                        Welcome Back
                    </h1>
                    <p className="mt-2 text-sm text-smoke">
                        Enter your credentials to access your tracker.
                    </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    {errorMsg && (
                        <div className="flex items-center space-x-2 rounded-md bg-red-950/30 p-3 text-sm text-red-500 border border-red-900/50">
                            <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={2} />
                            <span>{errorMsg}</span>
                        </div>
                    )}

                    <div className="space-y-4">
                        <div className="relative flex items-center">
                            <Mail className="absolute left-3 h-5 w-5 text-smoke" strokeWidth={1.5} />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Email address"
                                className="w-full rounded-md border border-hairline bg-ink py-2.5 pl-10 pr-4 text-bone placeholder:text-smoke focus:border-steel focus:outline-none"
                                disabled={isLoading}
                            />
                        </div>
                        <div className="relative flex items-center">
                            <Lock className="absolute left-3 h-5 w-5 text-smoke" strokeWidth={1.5} />
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Password"
                                className="w-full rounded-md border border-hairline bg-ink py-2.5 pl-10 pr-4 text-bone placeholder:text-smoke focus:border-steel focus:outline-none"
                                disabled={isLoading}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="flex w-full items-center justify-center space-x-2 rounded-md bg-bone py-2.5 text-sm font-bold text-ink transition-colors hover:bg-white disabled:opacity-50"
                    >
                        {isLoading ? (
                            <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                        ) : (
                            <span>Sign In</span>
                        )}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <Link
                        href="/auth/register"
                        className="text-sm text-smoke hover:text-bone transition-colors"
                    >
                        Don&apos;t have an account? Sign up
                    </Link>
                </div>
            </div>
        </main>
    );
}
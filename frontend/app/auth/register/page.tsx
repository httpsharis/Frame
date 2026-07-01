"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Loader2, Mail, Lock, AlertCircle, User, UserCircle } from "lucide-react";
import Link from "next/link";

export default function RegisterPage() {
    const router = useRouter();
    const supabase = createClient();

    const [isLoading, setIsLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    // Added name and username state
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setErrorMsg(null);

        try {
            const { error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    // This is where Supabase saves the extra info
                    data: {
                        full_name: name,
                        username: username,
                    },
                    emailRedirectTo: `${location.origin}/auth/callback`,
                },
            });
            
            if (error) throw error;

            router.push("/dashboard"); 
            
        } catch (error: unknown) {
            console.error("Register Error:", error);
            if (error instanceof Error) {
                setErrorMsg(error.message);
            } else {
                setErrorMsg("An unexpected error occurred during registration.");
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
                        Create Account
                    </h1>
                    <p className="mt-2 text-sm text-smoke">
                        Sign up to start tracking your cinematic journey.
                    </p>
                </div>

                <form onSubmit={handleRegister} className="space-y-6">
                    {errorMsg && (
                        <div className="flex items-center space-x-2 rounded-md bg-red-950/30 p-3 text-sm text-red-500 border border-red-900/50">
                            <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={2} />
                            <span>{errorMsg}</span>
                        </div>
                    )}

                    <div className="space-y-4">
                        {/* Name Input */}
                        <div className="relative flex items-center">
                            <UserCircle className="absolute left-3 h-5 w-5 text-smoke" strokeWidth={1.5} />
                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Display Name"
                                className="w-full rounded-md border border-hairline bg-ink py-2.5 pl-10 pr-4 text-bone placeholder:text-smoke focus:border-steel focus:outline-none"
                                disabled={isLoading}
                            />
                        </div>
                        
                        {/* Username Input */}
                        <div className="relative flex items-center">
                            <User className="absolute left-3 h-5 w-5 text-smoke" strokeWidth={1.5} />
                            <input
                                type="text"
                                required
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Username"
                                className="w-full rounded-md border border-hairline bg-ink py-2.5 pl-10 pr-4 text-bone placeholder:text-smoke focus:border-steel focus:outline-none"
                                disabled={isLoading}
                            />
                        </div>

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
                                minLength={6}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Password (min. 6 characters)"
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
                            <span>Sign Up</span>
                        )}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <Link
                        href="/auth/login"
                        className="text-sm text-smoke hover:text-bone transition-colors"
                    >
                        Already have an account? Sign in
                    </Link>
                </div>
            </div>
        </main>
    );
}
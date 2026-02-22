'use client';

import React, { useState } from "react";
import { Phone, Lock, ArrowRight } from "lucide-react";
import { signIn } from "next-auth/react"; 
import { useRouter } from "next/navigation";
import { Logo } from "@/components/logo";

export default function LoginClient() {
    const router = useRouter();
    const [telefon, setTelefon] = useState("");
    const [password, setPassword] = useState("");
    const [pending, setPending] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        setPending(true);
        setError("");

        try {
            const res = await signIn("credentials", {
                telefon,
                password,
                redirect: false, 
            });

            if (res?.error) {
                // Mesaj tradus pentru eroare de autentificare
                setError("Numărul de telefon sau parola sunt incorecte");
                setPending(false);
            } else {
                router.push("/"); 
                router.refresh();
            }
        } catch (err) {
            setError("A apărut o eroare. Te rugăm să încerci din nou.");
            setPending(false);
        }
    };
        
    return (
        <div className="flex w-full flex-col items-center px-6 py-8 sm:px-10 lg:px-16">
            <Logo className="mb-8" />

            <div className="w-full max-w-md">
                <h1 className="text-center font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {"Bine ai revenit"}
                </h1>
                <p className="mt-2 text-center text-sm text-muted-foreground">
                    {"Nu ai cont? "}
                    <button
                        type="button"
                        onClick={() => router.push("/register")}
                        className="font-semibold text-primary underline-offset-4 hover:underline"
                    >
                        {"Creează cont"}
                    </button>
                </p>

                <form onSubmit={handleSubmit} className="space-y-5 mt-8">
                    
                    {/* Mesaj Eroare */}
                    {error && (
                        <div className="p-3 bg-red-50 text-red-600 border border-red-100 rounded-lg text-xs font-medium text-center">
                            {error}
                        </div>
                    )}

                    {/* Telefon */}
                    <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-700 ml-1">Telefon</label>
                        <div className="relative group">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                            <input
                                type="tel"
                                required
                                value={telefon}
                                onChange={(e) => setTelefon(e.target.value)}
                                placeholder="060123456"
                                className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 text-gray-800 bg-gray-50/30 focus:bg-white"
                            />
                        </div>
                    </div>

                    {/* Parola */}
                    <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                            <label className="text-xs font-semibold text-gray-700 ml-1">Parolă</label>
                            <button
                                type="button"
                                className="text-xs font-medium text-primary underline-offset-4 hover:underline"
                            >
                                {"Am uitat parola"}
                            </button>
                        </div>
                        <div className="relative group">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 text-gray-800 bg-gray-50/30 focus:bg-white"
                            />
                        </div>
                    </div>

                    {/* Buton Submit */}
                    <button
                        type="submit"
                        disabled={pending}
                        className={`w-full py-2.5 text-sm font-semibold text-white rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 active:scale-[0.98] ${
                            pending ? "bg-primary/80 cursor-not-allowed" : "bg-primary"
                        }`}
                    >
                        {pending ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>Autentificare <ArrowRight size={16} /></>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}
'use client';
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useSearchParams, useRouter } from "next/navigation";
import { User, Phone, Lock, ArrowRight } from "lucide-react"; // Am schimbat Mail cu Phone
import { signUpUser } from "@/lib/actions/user.actions";
import { signUpDefaultValues } from "@/lib/constants";
import { Logo } from "@/components/logo";

// Butonul de submit cu starea de încărcare în română
function SignUpButton() {
  const { pending } = useFormStatus();
  
  return (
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
        <>
          Creează cont <ArrowRight size={16} />
        </>
      )}
    </button>
  );
}

export default function SignUpForm() {
  const [data, action] = useActionState(signUpUser, {
    success: false,
    message: '',
  });
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';

  return (
    <div className="flex w-full flex-col items-center px-6 py-8 sm:px-10 lg:px-16">
      <Logo className="mb-8" />

      <div className="w-full max-w-md ">
        <h1 className="text-center font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {"Creează cont"}
        </h1>
        <p className="mt-2 text-center text-sm text-muted-foreground mb-4">
          {"Ai deja cont? "}
          <button
            type="button"
            onClick={() => router.push("/login")}
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            {"Intră aici"}
          </button>
        </p>
        
        <form action={action} className="space-y-4">
          <input type="hidden" name="callbackUrl" value={callbackUrl} />

          {/* Mesaj de eroare de la server */}
          {data && !data.success && data.message && (data.message.trim() !== '') && (
            <div className="p-3 bg-red-50 text-red-600 border border-red-100 rounded-lg text-xs font-medium text-center">
              {data.message}
            </div>
          )}

          {/* Nume și Prenume */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs font-semibold text-gray-700 ml-1">Nume</label>
              <div className="relative group">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={18} />
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  defaultValue={signUpDefaultValues.name}
                  placeholder="Ex: Moraru"
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/10 focus:border-primary outline-none transition-all placeholder:text-gray-400 text-gray-800 bg-gray-50/30 focus:bg-white"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="surname" className="text-xs font-semibold text-gray-700 ml-1">Prenume</label>
              <div className="relative group">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={18} />
                <input
                  type="text"
                  id="surname"
                  name="surname"
                  required
                  autoComplete="surname"
                  defaultValue={signUpDefaultValues.surname}
                  placeholder="Ex: Andrei"
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/10 focus:border-primary outline-none transition-all placeholder:text-gray-400 text-gray-800 bg-gray-50/30 focus:bg-white"
                />
              </div>
            </div>
          </div>

          {/* Telefon */}
          <div className="space-y-1.5">
            <label htmlFor="telefon" className="text-xs font-semibold text-gray-700 ml-1">Telefon</label>
            <div className="relative group">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={18} />
              <div className="pointer-events-none absolute inset-y-0 left-8 flex items-center pl-1">
                <span className="text-sm font-medium text-muted-foreground">
                  {"+373"}
                </span>
              </div>
              <input
                type="tel"
                id="telefon"
                name="telefon"
                required
                autoComplete="tel-national"
                defaultValue={signUpDefaultValues.telefon}
                placeholder="69123456"
                className="w-full pl-20 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/10 focus:border-primary outline-none transition-all placeholder:text-gray-400 text-gray-800 bg-gray-50/30 focus:bg-white"
              />
            </div>
          </div>

          {/* Parolă */}
          <div className="space-y-1.5">
            <label htmlFor="password" className="text-xs font-semibold text-gray-700 ml-1">Parolă</label>
            <div className="relative group">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={18} />
              <input
                type="password"
                id="password"
                name="password"
                required
                autoComplete="new-password"
                defaultValue={signUpDefaultValues.password}
                placeholder="Introdu o parolă"
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/10 focus:border-primary outline-none transition-all placeholder:text-gray-400 text-gray-800 bg-gray-50/30 focus:bg-white"
              />
            </div>
          </div>

          {/* Confirmare Parolă */}
          <div className="space-y-1.5">
            <label htmlFor="confirmPassword" className="text-xs font-semibold text-gray-700 ml-1">Confirmă Parola</label>
            <div className="relative group">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={18} />
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                required
                autoComplete="new-password"
                defaultValue={signUpDefaultValues.confirmPassword}
                placeholder="Repetă parola"
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/10 focus:border-primary outline-none transition-all placeholder:text-gray-400 text-gray-800 bg-gray-50/30 focus:bg-white"
              />
            </div>
          </div>

          {/* Buton de trimitere */}
          <div className="pt-2">
            <SignUpButton />
          </div>

        </form>

        <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">
          {"Prin înregistrare ești de acord cu "}
          <a
            href="#"
            className="underline underline-offset-4 hover:text-foreground"
          >
            {"Termenii și condițiile de utilizare"}
          </a>
          {"."}
        </p>
      </div>
    </div>
  );
}
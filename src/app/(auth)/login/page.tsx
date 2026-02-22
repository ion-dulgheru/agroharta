import { auth } from "../../../auth";
import { redirect } from "next/navigation";
import LoginClient from "../oAuth";
import { AuthHero } from "@/components/auth-hero";

export default async function LoginPage({
    searchParams,
}: {
    searchParams?: Promise<{ callbackUrl?: string }>;
}) {

    const params = await searchParams;
    const callbackUrl = params?.callbackUrl || "/";

    const session = await auth();
    if (session) {
        redirect(callbackUrl);
    }

    return (
     <div className="flex min-h-svh">
      {/* Left hero panel — desktop only */}
      <div className="hidden lg:flex lg:w-[50%] xl:w-[55%]">
        <AuthHero />
      </div>

      {/* Right form panel */}
      <div className="flex w-full flex-1 items-center justify-center bg-card lg:w-[45%] xl:w-[35%]">
        <LoginClient/>
      </div>
    </div>
    );
}
"use client"
import { LogIn, LogOut, MapPin, Plus } from "lucide-react"
import Link from "next/link"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { useSession, signOut } from "next-auth/react"
import { usePathname } from "next/navigation"
import Profile from "./profile-header"

export default function AppHeader(){
   const { data: session, status } = useSession();
     const pathname = usePathname();
    return (
       <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-card px-4 lg:px-6">
      <Logo />

      <div className="flex items-center gap-3">
                {pathname === "/dashboard" ? (
        <Button className="hidden lg:flex" asChild>
          <Link href={session ? "/form-sell" : "/register"}>
            <Plus className="size-4" />
            <span>Adauga produs</span>
          </Link>
        </Button>) : null}

        <div className="hidden items-center gap-1.5 text-sm text-muted-foreground sm:flex">
          <MapPin className="size-4" />
          <span>Moldova</span>
        </div>

       
         <Profile/>

      </div>
    </header>
    );
}
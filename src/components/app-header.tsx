"use client"
import { LogIn, LogOut, MapPin, Plus } from "lucide-react"
import Link from "next/link"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { useSession, signOut } from "next-auth/react"
import { usePathname } from "next/navigation"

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

        {session ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="gap-2 text-muted-foreground hover:text-foreground"
          > 
            <LogOut className="size-4" />
            <span className="hidden sm:inline">Iesi din cont</span>
          </Button>
        ) : ( 
          <Button variant="ghost" size="sm" asChild
            className="gap-2 text-muted-foreground hover:text-foreground"
          > 
            <Link href="/login">
              <LogIn className="size-4" />
              <span className="hidden sm:inline">Intră in cont</span>
            </Link>
          </Button>
        )}
      </div>
    </header>
    );
}
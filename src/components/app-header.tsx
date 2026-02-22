"use client"
import { LogIn, LogOut, MapPin } from "lucide-react"
import { useRouter } from "next/navigation"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { useSession, signOut } from "next-auth/react"

export default function AppHeader(){
   const router= useRouter();
   const { data: session } = useSession();
    return (
       <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-card px-4 lg:px-6">
      <Logo />

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-1.5 text-sm text-muted-foreground sm:flex">
          <MapPin className="size-4" />
          <span>{"Moldova"}</span>
        </div>

        
         { session ? (
  
     <Button
          variant="ghost"
          size="sm"
          onClick={() => signOut()}
          className="gap-2 text-muted-foreground hover:text-foreground"
        > 
    <LogOut className="size-4" />
    <span className="hidden sm:inline">{"Iesi din cont"}</span>
    </Button>
 
) : ( 
    <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push("/login")}
          className="gap-2 text-muted-foreground hover:text-foreground"
        > 
<LogIn className="size-4" />
    <span className="hidden sm:inline">{"Intră in cont"}</span>
       </Button>
      )}
     
       
      </div>
    </header>
    );
}
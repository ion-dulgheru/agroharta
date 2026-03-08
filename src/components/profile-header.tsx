import { signIn, signOut, useSession } from "next-auth/react";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import Image from 'next/image';
import { LogIn, LogOut, Settings } from "lucide-react";
import Link from "next/link";

export default function Profile() {
  const { data: session, status } = useSession();

  return (
    <>
      {session ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Image 
              src={session.user?.image ?? "/profile.png"} 
              width={40} height={40} 
              alt="profile"
              style={{ borderRadius: "50%", cursor: "pointer" }}
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="z-[9999]">
            <DropdownMenuGroup>
              <DropdownMenuLabel>{session.user?.name ?? "Contul meu"} {session.user?.surname ?? ""}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/gestionare"><Settings/>Gestioneaza Anunțuri</Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={() => signOut({ callbackUrl: "/" })}
              className="text-red-500 cursor-pointer"
            >
              <LogOut className="size-4 mr-2" />
              Ieși din cont
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => signIn()}
          className="gap-2 text-muted-foreground hover:text-foreground"
        > 
          <LogIn className="size-4" />
          <span className="hidden sm:inline">Intră în cont</span>
        </Button>
      )}

    </>
  );
}
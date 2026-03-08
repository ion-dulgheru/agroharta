import { cn } from "@/lib/utils"
import Link from "next/link"


export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/dashboard">
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="flex size-10 items-center justify-center rounded-xl bg-primary">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="size-6 text-primary-foreground"
          aria-hidden="true"
        >
          <path
            d="M12 2L4 7v10l8 5 8-5V7l-8-5z"
            fill="currentColor"
            opacity="0.2"
          />
          <path
            d="M12 2L4 7l8 5 8-5-8-5z"
            fill="currentColor"
            opacity="0.6"
          />
          <path
            d="M12 12l-8-5v10l8 5V12z"
            fill="currentColor"
            opacity="0.4"
          />
          <path d="M12 12l8-5v10l-8 5V12z" fill="currentColor" />
        </svg>
      </div>
      <span className="text-xl font-bold tracking-tight text-foreground">
        {"PiataLocala"}
        <span className="text-primary">{".md"}</span>
      </span>
    </div>
    </Link>
  )
}

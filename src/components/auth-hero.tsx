import Image from "next/image"

export function AuthHero() {
  return (
    <div className="relative hidden h-full w-full overflow-hidden lg:block">
      <Image
        src="/auth-bg.jpg"
        alt="Camp moldovenesc cu producatori locali"
        fill
        className="object-cover"
        priority
      />
      {/* Dark green overlay */}
      <div className="absolute inset-0 bg-[oklch(0.25_0.08_145/0.75)]" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col justify-between p-10 xl:p-14">
        <div />

        <div className="max-w-lg">
          <blockquote className="space-y-4">
            <p className="font-serif text-3xl leading-snug font-bold tracking-tight text-[oklch(0.97_0.01_90)] xl:text-4xl">
              {'"Marfa reala.'}
              <br />
              {'Direct de la producator."'}
            </p>
            <div className="h-1 w-16 rounded-full bg-[oklch(0.97_0.01_90/0.4)]" />
            <p className="text-base leading-relaxed text-[oklch(0.9_0.02_90/0.8)]">
              {
                "Conectam producatorii locali din Moldova cu cumparatorii care apreciaza calitatea si prospetimea."
              }
            </p>
          </blockquote>
        </div>

        <p className="text-xs text-[oklch(0.85_0.02_90/0.5)]">
          {"PiataLocala.md — Marketplace-ul tau local"}
        </p>
      </div>
    </div>
  )
}

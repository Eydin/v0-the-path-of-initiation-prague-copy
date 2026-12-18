import Image from "next/image"

type Guide = "Diana" | "Radu"

export function GuidePortrait({ name, alt, sizes, eager = false, closeUp = false }: {
  name: Guide
  alt: string
  sizes: string
  eager?: boolean
  closeUp?: boolean
}) {
  return (
    <Image
      src={`/images/prague-home/${name.toLowerCase()}.jpg`}
      alt={alt}
      fill
      loading={eager ? "eager" : "lazy"}
      sizes={sizes}
      className={`object-cover ${name === "Radu" ? "object-top" : closeUp ? "origin-[65%_46%] scale-[1.21] object-[center_51%]" : "scale-120 object-[center_41%]"}`}
    />
  )
}

export type BookingHosts = "both" | "radu"

export function getHostNames(hosts: BookingHosts = "both"): Guide[] {
  return hosts === "radu" ? ["Radu"] : ["Diana", "Radu"]
}

export function HostPortraits({ hosts }: { hosts?: BookingHosts }) {
  return (
    <div className="flex w-full justify-center gap-5 px-1 text-center">
      {getHostNames(hosts).map((name) => (
        <figure key={name} className="w-28 min-w-0 sm:w-[146px]">
          <div className="relative aspect-square overflow-hidden rounded-full ring-[3px] ring-background outline outline-offset-[3px] outline-[#dfbc6e]">
            <GuidePortrait name={name} alt="" sizes="(min-width: 640px) 146px, 112px" closeUp />
          </div>
          <figcaption className="mt-3 font-serif text-base leading-tight sm:mt-3.5 sm:text-lg sm:leading-tight">
            {name} Coman
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

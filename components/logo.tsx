import Image from "next/image";
import touristLogo from "@/picture/tourist.png";

export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <Image
      src={touristLogo}
      alt="MoroTrips"
      width={32}
      height={32}
      className={className}
      priority
      
    />
  );
}

export function LogoWithText({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <div className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF5A2A] to-[#e54d20] text-white shadow-sm">
        <Logo className="h-5 w-5" />
      </div>
      <span className="text-sm font-semibold tracking-wide text-[#202A3B]">
        MoroTrips
      </span>
    </div>
  );
}

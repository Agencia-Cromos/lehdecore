import Image from "next/image";

export function LogoHeroSection() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="inline-flex items-center gap-3 md:gap-4 [--brand-size:2.5rem] md:[--brand-size:3.25rem] lg:[--brand-size:3.75rem]">
        <span className="rounded-full border-4 md:border-[5px] border-secondary/80 p-1 md:p-1.5">
          <Image
            src="/logo.png"
            alt="LehDecore Logo"
            width={160}
            height={160}
            priority
            className="rounded-full object-cover w-[var(--brand-size)] h-[var(--brand-size)]"
          />
        </span>
        <h1 className="font-secondary text-grey-100 leading-none text-[clamp(1.75rem,4vw,2.75rem)]">
          LehDecore
        </h1>
      </div>
    </div>
  );
}

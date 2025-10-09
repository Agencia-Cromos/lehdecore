
import Image from "next/image";
import heroBg from "@/assets/hero_bg.png";
import { ContainerCenter } from "@/components/common/containers/ContainerCenter";
import { LogoHeroSection } from "@/components/blocks/landingPage/heroSection/LogoHeroSection";
import { HeroCopy } from "@/components/blocks/landingPage/heroSection/HeroCopy";

export function HeroSection() {
  return (
    <section id="hero" className="relative isolate overflow-hidden bg-background mt-15">
      <div
        className="absolute inset-x-0 top-0 bottom-[-2px] -z-10"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 78%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 78%, transparent 100%)",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
        }}
      >
        <Image
          src={heroBg}
          alt=""
          fill
          priority
          className="object-cover object-[50%_28%] blur-[1px] md:blur-[1.5px]"
        />
        <div className="absolute inset-0 bg-primary/55" />
      </div>
      <ContainerCenter>
        <div className="min-h-[68svh] md:min-h-[76svh] lg:min-h-[84svh] flex items-center py-16 md:py-24">
          <div>
            <LogoHeroSection />
            <HeroCopy />
          </div>
        </div>
      </ContainerCenter>
    </section>
  );
}

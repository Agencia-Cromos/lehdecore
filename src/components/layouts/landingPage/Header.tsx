"use client";

import { HeaderActions } from "@/components/blocks/landingPage/header/HeaderActions";
import { HeaderMenuButton } from "@/components/blocks/landingPage/header/HeaderMenuButtn";
import { HeaderMobileMenu } from "@/components/blocks/landingPage/header/HeaderMobileMenu";
import { HeaderNavigation } from "@/components/blocks/landingPage/header/HeaderNavigation";
import { ContainerMain } from "@/components/common/containers/ContainerMain";
import Logo from "@/components/common/Logo";
import { useEffect, useState } from "react";



export function Header() {
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const currentPath = "/";

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        // Quando a Hero sai totalmente da viewport, consideramos que passou da Hero
        setPastHero(!entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        "py-4",
        pastHero ? "bg-primary text-white shadow-lg" : "bg-beige-50 text-grey-900",
      ].join(" ")}
    >
      <ContainerMain>
        <div className="flex items-center justify-between md:gap-6">
          <Logo className="[--brand-size:2.5rem] md:[--brand-size:3rem]" inverted={pastHero} />

          <div className="hidden md:block">
            <HeaderNavigation currentPath={currentPath} orientation="row" inverted={pastHero} />
          </div>
          <div className="hidden md:block">
            <HeaderActions inverted={pastHero} />
          </div>

          <div className="md:hidden">
            <HeaderMenuButton onClick={() => setOpen(true)} inverted={pastHero} />
          </div>
        </div>
      </ContainerMain>

      <HeaderMobileMenu
        open={open}
        onClose={() => setOpen(false)}
        currentPath={currentPath}
      />
    </header>
  );
}

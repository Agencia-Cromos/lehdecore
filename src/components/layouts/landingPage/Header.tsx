"use client";

import { HeaderActions } from "@/components/blocks/header/HeaderActions";
import { HeaderMenuButton } from "@/components/blocks/header/HeaderMenuButtn";
import { HeaderMobileMenu } from "@/components/blocks/header/HeaderMobileMenu";
import { HeaderNavigation } from "@/components/blocks/header/HeaderNavigation";
import { ContainerMain } from "@/components/common/containers/ContainerMain";
import Logo from "@/components/common/Logo";
import { useState } from "react";



export function Header() {
  const [open, setOpen] = useState(false);
  const currentPath = "/"; 

  return (
    <header className="py-4 box-shadow-md">
      <ContainerMain>
        <div className="flex items-center justify-between md:gap-6">
          <Logo className="[--brand-size:2.5rem] md:[--brand-size:3rem]" />

          <div className="hidden md:block">
            <HeaderNavigation currentPath={currentPath} orientation="row" />
          </div>
          <div className="hidden md:block">
            <HeaderActions />
          </div>

          <div className="md:hidden">
            <HeaderMenuButton onClick={() => setOpen(true)} />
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

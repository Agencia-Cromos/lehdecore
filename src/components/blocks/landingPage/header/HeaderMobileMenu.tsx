
import Logo from "@/components/common/Logo";
import { HeaderNavigation } from "./HeaderNavigation";

type NavItem = { label: string; href: string };
type Props = {
  open: boolean;
  onClose: () => void;
  currentPath?: string;
  items?: NavItem[];
};

export function HeaderMobileMenu({
  open,
  onClose,
  currentPath = "/",
  items,
}: Props) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-14 items-center justify-between">
          <Logo className="[--brand-size:2.25rem]" />
          <button
            aria-label="Fechar menu"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-full p-2 border border-grey-800/15 hover:bg-grey-800/5 cursor-pointer transition"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6l-12 12"
                    className="stroke-grey-900" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="pt-2">
          <HeaderNavigation
            currentPath={currentPath}
            orientation="col"
            items={items}
          />
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <a
            href="#contato"
            className="w-full border border-primary px-4 py-3 rounded-full text-center text-primary hover:bg-primary hover:text-white cursor-pointer transition hover:scale-105 active:scale-95"
            onClick={onClose}
          >
            Fale Conosco!!
          </a>
          <a
            href="#planos"
            className="w-full bg-primary px-4 py-3 rounded-full text-center text-white hover:opacity-90 cursor-pointer transition hover:scale-105 active:scale-95"
            onClick={onClose}
          >
            Planos
          </a>
        </div>
      </div>
    </div>
  );
}

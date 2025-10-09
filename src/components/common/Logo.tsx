import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  withText?: boolean; // permite esconder o texto se quiser
  href?: string | null; // permite usar como link ou só como marca
  className?: string;
  inverted?: boolean; // quando verdadeiro, textos ficam claros
}

export default function Logo({ withText = true, href = "/", className = "", inverted = false }: LogoProps) {
  const content = (
    <div className={["inline-flex items-center gap-2 md:gap-3", className].join(" ")}> 
      <div className="flex items-center justify-center bg-primary p-1.5 md:p-2.5 rounded-full">
        <Image
          src="/logo.png"
          alt="LehDecore Logo"
          width={48}
          height={48}
          priority
          className="object-contain w-9 h-9 md:w-11 md:h-11"
        />
      </div>
      {withText && (
        <h2
          className={[
            "font-secondary text-title2 md:text-title1 leading-none tracking-tight",
            inverted ? "text-white" : "text-grey-900",
          ].join(" ")}
        >
          LehDecore
        </h2>
      )}
    </div>
  );

  return href ? (
    <Link href={href} aria-label="LehDecore" className="group">
      {content}
    </Link>
  ) : (
    content
  );
}

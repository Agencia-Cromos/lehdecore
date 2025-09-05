import { ApproachCard } from "@/components/blocks/landingPage/aboutUsSection/approachCard";
import { MissionCard } from "@/components/blocks/landingPage/aboutUsSection/MissionCard";
import { TitleAboutsUs } from "@/components/blocks/landingPage/aboutUsSection/TitleAboutsUs";
import { ContainerMain } from "@/components/common/containers/ContainerMain";
import Image from "next/image";
import photo from  "@/assets/aboutUs_photo.jpeg"
import { PhotoCard } from "@/components/blocks/landingPage/aboutUsSection/PhotoCard";

// components/AboutUs.tsx
export function AboutUsSection() {
  return (
    <section className="relative py-20 bg-gradient-to-b from-grey-100 to-background overflow-hidden">
      <ContainerMain>
        <TitleAboutsUs/>
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="flex flex-col gap-6 order-2 lg:order-1">
            <MissionCard />
            <ApproachCard />
          </div>

          <PhotoCard />
        </div>

        {/* pilares */}
        <div className="mt-20 bg-beige-50 border border-grey-300 shadow-md rounded-2xl px-6 py-10">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-14 h-14 mx-auto rounded-xl bg-secondary flex items-center justify-center">
                <div className="w-4 h-4 bg-primary/70" />
              </div>
              <h4 className="mt-4 text-lg font-bold text-primary">
                Eventos Únicos
              </h4>
              <p className="mt-2 text-grey-600">
                Cada decoração é pensada exclusivamente para você.
              </p>
            </div>

            <div>
              <div className="w-14 h-14 mx-auto rounded-xl bg-primary flex items-center justify-center">
                <div className="w-4 h-4 bg-secondary" />
              </div>
              <h4 className="mt-4 text-lg font-bold text-primary">
                Atenção aos Detalhes
              </h4>
              <p className="mt-2 text-grey-600">
                Cuidado especial em cada elemento da decoração.
              </p>
            </div>

            <div>
              <div className="w-14 h-14 mx-auto rounded-xl bg-secondary flex items-center justify-center">
                <div className="w-4 h-4 bg-grey-700" />
              </div>
              <h4 className="mt-4 text-lg font-bold text-primary">
                Memórias Inesquecíveis
              </h4>
              <p className="mt-2 text-grey-600">
                Transformamos momentos em lembranças para toda a vida.
              </p>
            </div>
          </div>
        </div>
      </ContainerMain>

      {/* fundo radial decorativo */}
      <div className="absolute inset-x-0 -bottom-40 h-60 bg-[radial-gradient(circle_at_50%_0%,rgba(207,167,87,0.2),transparent_70%)] pointer-events-none" />
    </section>
  );
}

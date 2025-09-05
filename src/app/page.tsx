import { Header } from "@/components/layouts/landingPage/Header";
import { AboutUsSection } from "@/components/layouts/landingPage/sections/AboutUsSection";
import { HeroSection } from "@/components/layouts/landingPage/sections/HeroSection";


export default function Home() {

  return (
    <>
      <Header />
      <main className="bg-grey-100 min-h-screen mb-200">
        <HeroSection />
        <AboutUsSection />
      </main>
    </>
  );
}

import Image from "next/image";
import photo from "@/assets/aboutUs_photo.jpeg";

export function PhotoCard() {
  return (
    <div className="relative order-1 lg:order-2">
      <div className="overflow-hidden rounded-3xl border border-grey-300 shadow-2xl h-[500px] md:h-[600px]">
        <Image
          src={photo}
          alt="Foto LehDecore"
          className="w-full h-full object-cover object-[center_20%]"
        />
      </div>
      <div className="absolute -bottom-6 left-6 bg-grey-100 border border-grey-300 rounded-xl shadow-lg flex divide-x divide-grey-300">
        <div className="px-6 py-4 text-center">
          <p className="text-xl font-bold text-primary">500+</p>
          <span className="text-sm text-grey-600">Eventos</span>
        </div>
        <div className="px-6 py-4 text-center">
          <p className="text-xl font-bold text-primary">5 anos</p>
          <span className="text-sm text-grey-600">Experiência</span>
        </div>
      </div>
      <span className="absolute top-1/4 -left-3 w-4 h-4 bg-secondary rounded-full shadow-md" />
      <span className="absolute bottom-0 right-1/4 w-6 h-6 bg-secondary rounded-full shadow-md" />
    </div>
  );
}

export function HeroCopy() {
  return (
    <div className="mt-6 pb-30 md:mt-8 max-w-3xl">
      <h2 className="text-grey-100 font-secondary leading-tight text-[clamp(2rem,6vw,4.25rem)]">
        Cada evento, uma experiência única.
      </h2>
      <p className="mt-6 text-grey-100/90 text-[clamp(1rem,2.2vw,1.25rem)] leading-relaxed">
        Do sonho à realidade: criamos o cenário perfeito para a sua festa dos sonhos.
      </p>
      <div className="mt-8">
        <a
          href="#contato"
          className="inline-flex items-center rounded-full px-5 py-3 bg-secondary text-grey-100 hover:opacity-90 transition hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
        >
          Quero um Orçamento
        </a>
      </div>
    </div>
  );
}

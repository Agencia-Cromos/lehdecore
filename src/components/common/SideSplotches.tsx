// components/decor/SideSplotches.tsx
export function SideSplotches() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -left-10 top-8 w-[260px] h-[200px] rounded-[999px] bg-primary/10 blur-2xl" />
      <div className="absolute left-[8%] top-[42%] w-[160px] h-[120px] rounded-[999px] bg-secondary/10 blur-xl" />
      <div className="absolute -right-10 bottom-6 w-[300px] h-[220px] rounded-[999px] bg-primary/10 blur-2xl" />
    </div>
  );
}

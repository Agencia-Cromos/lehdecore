export function HeaderActions() {
  return (
    <div className="flex gap-4">
      <button
        className="border border-primary px-4 py-2 rounded-full text-primary 
                   hover:bg-primary hover:text-white 
                   cursor-pointer transform transition duration-200 
                   hover:scale-105"
      >
        Fale Conosco!!
      </button>
      <button
        className="bg-primary px-4 py-2 rounded-full text-white 
                   hover:opacity-90 
                   cursor-pointer transform transition duration-200 
                   hover:scale-105"
      >
        Planos
      </button>
    </div>
  );
}

export function MissionCard() {
    return (
        <div className="relative bg-grey-100 border border-grey-300 shadow-md rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
                    <div className="w-3.5 h-3.5 bg-primary/70 rounded-sm" />
                </div>
                <h3 className="text-lg font-bold text-primary">Nossa Missão</h3>
            </div>
            <div className="w-16 h-0.5 bg-secondary mb-4" />
            <p className="text-grey-600 leading-relaxed">
                A LehDecore nasceu do sonho de transformar momentos especiais em
                memórias inesquecíveis. Fundada com o propósito de criar
                decorações únicas e personalizadas.
            </p>
            <span className="absolute top-[-8px] right-[-8px] w-5 h-5 bg-secondary rounded-full" />
        </div>
    )
}
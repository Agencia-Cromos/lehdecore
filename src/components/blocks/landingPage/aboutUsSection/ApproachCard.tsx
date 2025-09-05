export function ApproachCard() {
    return (
        <div className="relative bg-primary text-grey-100 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-secondary/80 flex items-center justify-center">
                    <div className="w-3.5 h-3.5 bg-grey-100 rounded-sm" />
                </div>
                <h3 className="text-lg font-bold">Nossa Abordagem</h3>
            </div>
            <div className="w-16 h-0.5 bg-secondary mb-4" />
            <p className="leading-relaxed">
                Totalmente humanizada e personalizada: cada detalhe é pensado
                para representar você. Garantimos que sua festa seja exatamente
                como você imaginou — ou até melhor.
            </p>
            <div className="absolute -bottom-10 -right-10 w-36 h-36 bg-secondary/30 rounded-full blur-2xl" />
        </div>
    )
}
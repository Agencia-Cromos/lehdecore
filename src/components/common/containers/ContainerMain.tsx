

export function ContainerMain({ children }: { children: React.ReactNode }) {
    return(
        <div className="container max-w-screen-xl mx-auto px-4">
            {children}
        </div>
    )
}


export function ContainerCenter({ children }: { children?: React.ReactNode }) {
    return(
        <div className="container max-w-screen-md mx-auto px-4">
            {children}
        </div>
    )
}
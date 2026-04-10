type Props = {
    children: React.ReactNode
}

export const MainLayout = ({ children }: Props) => {
    return (
        <div className="bg-black text-white min-h-screen">
        {children}
        </div>
    )
}
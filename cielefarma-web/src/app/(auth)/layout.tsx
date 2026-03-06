export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen grid md:grid-cols-2 bg-emerald-50">
            <div className="hidden md:flex flex-col justify-center items-center bg-emerald-700 text-white p-12">
                <h1 className="text-5xl font-extrabold mb-6">CIELEFARMA</h1>
                <p className="text-xl max-w-md text-center text-emerald-100">
                    A sua farmácia de confiança online. Medicamentos, vitaminas e dermocosméticos com entrega rápida.
                </p>
            </div>
            <div className="flex items-center justify-center p-6 sm:p-12">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-emerald-100">
                    <div className="md:hidden flex flex-col items-center mb-8">
                        <h1 className="text-3xl font-bold text-emerald-600">CIELEFARMA</h1>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    )
}

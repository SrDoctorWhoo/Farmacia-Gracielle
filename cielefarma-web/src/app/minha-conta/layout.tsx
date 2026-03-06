import Link from "next/link"
import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { Navbar } from "@/components/public/Navbar"
import { Footer } from "@/components/public/Footer"
import { Button } from "@/components/ui/button"
import { User, FileText, ShoppingBag, Settings, LogOut } from "lucide-react"
import { logoutAction } from "@/actions/auth"

export default async function ClientLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await auth()
    if (!session) redirect("/login")

    return (
        <div className="flex min-h-screen flex-col bg-muted/10">
            <Navbar />

            <div className="container mx-auto px-4 py-8 flex-1">
                <div className="flex flex-col md:flex-row gap-8">

                    {/* Sidebar */}
                    <aside className="w-full md:w-64 shrink-0">
                        <div className="bg-white rounded-xl shadow-sm border p-4 space-y-4 sticky top-24">
                            <div className="pb-4 border-b">
                                <p className="text-sm text-muted-foreground">Olá,</p>
                                <p className="font-bold text-lg truncate">{session.user.name}</p>
                                <p className="text-xs text-muted-foreground truncate">{session.user.email}</p>
                            </div>
                            <nav className="flex flex-col gap-1">
                                <Link href="/minha-conta">
                                    <Button variant="ghost" className="w-full justify-start gap-3">
                                        <User className="h-4 w-4" /> Resumo
                                    </Button>
                                </Link>
                                <Link href="/minha-conta/pedidos">
                                    <Button variant="ghost" className="w-full justify-start gap-3">
                                        <ShoppingBag className="h-4 w-4" /> Meus Pedidos
                                    </Button>
                                </Link>
                                <Link href="/minha-conta/receitas">
                                    <Button variant="ghost" className="w-full justify-start gap-3">
                                        <FileText className="h-4 w-4" /> Minhas Receitas
                                    </Button>
                                </Link>
                                <Link href="/minha-conta/dados">
                                    <Button variant="ghost" className="w-full justify-start gap-3">
                                        <Settings className="h-4 w-4" /> Meus Dados
                                    </Button>
                                </Link>

                                <form action={logoutAction} className="pt-4 border-t mt-2">
                                    <Button type="submit" variant="ghost" className="w-full justify-start gap-3 text-red-500 hover:text-red-600 hover:bg-red-50">
                                        <LogOut className="h-4 w-4" /> Sair
                                    </Button>
                                </form>
                            </nav>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1">
                        {children}
                    </main>

                </div>
            </div>

            <Footer />
        </div>
    )
}

import Link from "next/link"
import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
    BarChart, Package, Tag, ShoppingCart,
    FileText, Users, MessageSquare, Image as ImageIcon,
    Settings, LogOut, ShieldAlert
} from "lucide-react"
import { logoutAction } from "@/actions/auth"

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await auth()

    // Extra safety inside the layout
    if (!session || session.user.role !== "ADMIN") {
        redirect("/login")
    }

    return (
        <div className="flex min-h-screen bg-gray-50">

            {/* Sidebar */}
            <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-slate-300 border-r border-slate-800">
                <div className="p-6 border-b border-slate-800 flex items-center gap-3 text-white">
                    <ShieldAlert className="h-6 w-6 text-emerald-500" />
                    <span className="font-bold text-xl tracking-tight">Admin<span className="text-emerald-500">Panel</span></span>
                </div>

                <div className="p-4 flex-1 overflow-y-auto">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 ml-2">Menu Principal</p>
                    <nav className="flex flex-col gap-1 mb-8">
                        <NavItem href="/admin/dashboard" icon={<BarChart />} label="Dashboard" />
                        <NavItem href="/admin/pedidos" icon={<ShoppingCart />} label="Pedidos" />
                        <NavItem href="/admin/receitas" icon={<FileText />} label="Receitas" />
                        <NavItem href="/admin/produtos" icon={<Package />} label="Produtos" />
                        <NavItem href="/admin/categorias" icon={<Tag />} label="Categorias" />
                    </nav>

                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 ml-2">Gestão</p>
                    <nav className="flex flex-col gap-1 mb-8">
                        <NavItem href="/admin/clientes" icon={<Users />} label="Clientes" />
                        <NavItem href="/admin/contatos" icon={<MessageSquare />} label="Mensagens" />
                        <NavItem href="/admin/banners" icon={<ImageIcon />} label="Banners Home" />
                        <NavItem href="/admin/configuracoes" icon={<Settings />} label="Configurações" />
                    </nav>
                </div>

                <div className="p-4 border-t border-slate-800">
                    <form action={logoutAction}>
                        <Button type="submit" variant="ghost" className="w-full justify-start gap-3 hover:bg-slate-800 text-slate-300 hover:text-white">
                            <LogOut className="h-4 w-4" /> Sair
                        </Button>
                    </form>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
                {/* Top Header */}
                <header className="h-16 bg-white border-b flex items-center justify-between px-6 shrink-0">
                    <h2 className="font-semibold text-slate-800">Painel Administrativo CIELEFARMA</h2>
                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium text-slate-700">{session.user.name}</p>
                            <p className="text-xs text-slate-500">{session.user.email}</p>
                        </div>
                        <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold border border-emerald-200">
                            A
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-6 overflow-y-auto">
                    {children}
                </main>
            </div>

        </div>
    )
}

function NavItem({ href, icon, label }: { href: string, icon: React.ReactNode, label: string }) {
    return (
        <Link href={href}>
            <span className="flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-slate-800 hover:text-white transition-colors text-sm">
                {<span className="w-5 h-5 [&>svg]:w-5 [&>svg]:h-5">{icon}</span>}
                {label}
            </span>
        </Link>
    )
}

import Link from "next/link"
import { ShoppingCart, User, Menu, Search, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CartCounter } from "./CartCounter"

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            {/* Top bar */}
            <div className="hidden border-b bg-emerald-600 px-4 py-1.5 text-xs text-white sm:block">
                <div className="container mx-auto flex items-center justify-between">
                    <p>Frete grátis nas compras acima de R$ 199,00</p>
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                            <Phone className="h-3 w-3" /> (11) 9999-9999
                        </span>
                        <Link href="/contato" className="hover:underline">Central de Atendimento</Link>
                    </div>
                </div>
            </div>

            {/* Main navigation */}
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <div className="flex items-center gap-6">
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-emerald-600">CIELEFARMA</span>
                    </Link>

                    <nav className="hidden md:flex gap-6 text-sm font-medium">
                        <Link href="/produtos" className="transition-colors hover:text-emerald-600">Produtos</Link>
                        <Link href="/manipulados" className="transition-colors hover:text-emerald-600">Manipulados</Link>
                        <Link href="/enviar-receita" className="transition-colors hover:text-emerald-600 text-emerald-600">Enviar Receita</Link>
                    </nav>
                </div>

                <div className="flex flex-1 items-center justify-end gap-2 sm:gap-4 lg:flex-none">
                    {/* Search bar helper (hidden on mobile) */}
                    <div className="hidden flex-1 lg:flex items-center max-w-sm px-3 py-1.5 rounded-full border bg-muted/50 focus-within:ring-2 focus-within:ring-emerald-600 focus-within:border-transparent transition-all">
                        <Search className="h-4 w-4 text-muted-foreground mr-2" />
                        <input type="text" placeholder="Buscar medicamentos, vitaminas..." className="w-full bg-transparent text-sm focus:outline-none" />
                    </div>

                    <Link href="/minha-conta">
                        <Button variant="ghost" size="icon" className="hidden sm:inline-flex rounded-full">
                            <User className="h-5 w-5" />
                            <span className="sr-only">Minha conta</span>
                        </Button>
                    </Link>

                    <Link href="/carrinho">
                        <Button variant="ghost" size="icon" className="relative rounded-full">
                            <ShoppingCart className="h-5 w-5" />
                            <CartCounter />
                            <span className="sr-only">Carrinho</span>
                        </Button>
                    </Link>

                    <Button variant="ghost" size="icon" className="md:hidden rounded-full">
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Menu</span>
                    </Button>
                </div>
            </div>
        </header>
    )
}

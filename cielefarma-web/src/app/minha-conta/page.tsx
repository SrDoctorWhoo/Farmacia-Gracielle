import { auth } from "@/auth"
import { Card } from "@/components/ui/card"
import { FileText, ShoppingBag, ArrowRight } from "lucide-react"
import Link from "next/link"

export default async function MinhaContaDashboard() {
    const session = await auth()

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Resumo da Conta</h1>

            <div className="grid gap-4 md:grid-cols-2">
                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-sm font-medium text-muted-foreground mb-1">Meus Pedidos</h3>
                            <p className="text-3xl font-bold">0</p>
                        </div>
                        <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                            <ShoppingBag />
                        </div>
                    </div>
                    <Link href="/minha-conta/pedidos" className="text-sm text-emerald-600 hover:text-emerald-700 mt-4 inline-flex items-center">
                        Ver histórico completo <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-sm font-medium text-muted-foreground mb-1">Minhas Receitas</h3>
                            <p className="text-3xl font-bold">0</p>
                        </div>
                        <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                            <FileText />
                        </div>
                    </div>
                    <Link href="/minha-conta/receitas" className="text-sm text-emerald-600 hover:text-emerald-700 mt-4 inline-flex items-center">
                        Acompanhar análises <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                </Card>
            </div>

            <h2 className="text-xl font-bold tracking-tight text-slate-900 mt-8 mb-4">Pedidos Recentes</h2>
            <Card className="p-8 text-center text-muted-foreground border-dashed">
                Você ainda não fez nenhum pedido conosco.
                <div className="mt-4">
                    <Link href="/produtos" className="text-emerald-600 font-medium hover:underline">
                        Conhecer produtos disponíveis
                    </Link>
                </div>
            </Card>
        </div>
    )
}

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { ShoppingBag, ChevronRight, PackageCheck } from "lucide-react"
import Link from "next/link"

export default async function PedidosPage() {
    const session = await auth()
    if (!session) return null

    const orders = await prisma.order.findMany({
        where: { userId: session.user.id },
        orderBy: { createdAt: 'desc' }
    })

    // Format status badge
    const getStatusBadge = (status: string) => {
        switch (status) {
            case "PENDING":
                return <span className="px-2.5 py-1 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-full border border-yellow-200">Aguardando Pagamento</span>
            case "PAID":
                return <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full border border-blue-200">Pago / Em Separação</span>
            case "PROCESSING":
                return <span className="px-2.5 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full border border-indigo-200">Em Separação</span>
            case "SHIPPED":
                return <span className="px-2.5 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full border border-purple-200">Enviado</span>
            case "DELIVERED":
                return <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-full border border-emerald-200">Entregue</span>
            case "CANCELLED":
                return <span className="px-2.5 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-full border border-red-200">Cancelado</span>
            default:
                return <span className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full border">{status}</span>
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold tracking-tight text-slate-800 flex items-center gap-2">
                    <ShoppingBag className="w-6 h-6 text-emerald-600" /> Meus Pedidos
                </h1>
            </div>

            {orders.length === 0 ? (
                <div className="bg-white p-12 rounded-2xl border border-dashed flex flex-col items-center justify-center text-center">
                    <PackageCheck className="w-16 h-16 text-slate-200 mb-4" />
                    <h3 className="text-lg font-bold text-slate-800">Você ainda não possui pedidos</h3>
                    <p className="text-slate-500 max-w-sm mt-2 mb-6">
                        Quando você realizar uma compra, seus pedidos aparecerão aqui para você acompanhar o status.
                    </p>
                    <Link href="/produtos" className="px-6 py-3 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition">
                        Ver Ofertas
                    </Link>
                </div>
            ) : (
                <div className="bg-white rounded-xl border overflow-hidden">
                    <div className="divide-y">
                        {orders.map((order) => (
                            <div key={order.id} className="p-6 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="font-bold text-slate-800">Pedido #{order.id.slice(0, 8).toUpperCase()}</span>
                                        {getStatusBadge(order.status)}
                                    </div>
                                    <p className="text-sm text-slate-500">
                                        Realizado em: {order.createdAt.toLocaleDateString('pt-BR')} às {order.createdAt.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                    <p className="text-sm text-slate-700 font-medium mt-1">
                                        Total: R$ {order.total.toString().replace('.', ',')}
                                    </p>
                                </div>

                                <Link href={`/minha-conta/pedidos/${order.id}`} className="inline-flex items-center justify-center px-4 py-2 border rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-100 transition whitespace-nowrap">
                                    Ver Detalhes <ChevronRight className="w-4 h-4 ml-1" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

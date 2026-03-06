import { prisma } from "@/lib/prisma"
import { Search, Eye } from "lucide-react"
import Link from "next/link"

export default async function AdminPedidosPage() {
    const orders = await prisma.order.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            user: { select: { name: true, email: true } }
        }
    })

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "PENDING": return <span className="px-2.5 py-1 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-full border border-yellow-200">Aguardando Pagamento</span>
            case "PAID": return <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full border border-blue-200">Pago</span>
            case "PROCESSING": return <span className="px-2.5 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full border border-indigo-200">Em Separação</span>
            case "SHIPPED": return <span className="px-2.5 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full border border-purple-200">Enviado</span>
            case "DELIVERED": return <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-full border border-emerald-200">Entregue</span>
            case "CANCELLED": return <span className="px-2.5 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-full border border-red-200">Cancelado</span>
            default: return <span className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full border">{status}</span>
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold tracking-tight text-slate-800">Gestão de Pedidos</h1>
            </div>

            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-600">
                        <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b">
                            <tr>
                                <th className="px-6 py-4 font-semibold">ID do Pedido</th>
                                <th className="px-6 py-4 font-semibold">Cliente</th>
                                <th className="px-6 py-4 font-semibold">Data</th>
                                <th className="px-6 py-4 font-semibold text-right">Valor Total</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {orders.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                                        Nenhum pedido recebido.
                                    </td>
                                </tr>
                            ) : orders.map((order) => (
                                <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-900">#{order.id.slice(0, 8).toUpperCase()}</td>
                                    <td className="px-6 py-4">
                                        <p className="font-semibold text-slate-800">{order.user?.name || 'Cliente Deletado'}</p>
                                        <p className="text-xs text-slate-400">{order.user?.email}</p>
                                    </td>
                                    <td className="px-6 py-4">{order.createdAt.toLocaleDateString('pt-BR')} {order.createdAt.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</td>
                                    <td className="px-6 py-4 text-right font-bold text-slate-800">
                                        R$ {order.total.toString().replace('.', ',')}
                                    </td>
                                    <td className="px-6 py-4">
                                        {getStatusBadge(order.status)}
                                    </td>
                                    <td className="px-6 py-4 flex items-center justify-end gap-2">
                                        <Link href={`/admin/pedidos/${order.id}`}>
                                            <button className="h-8 w-8 rounded-md bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-slate-200 transition-colors" title="Visualizar Detalhes">
                                                <Eye className="w-4 h-4" />
                                            </button>
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

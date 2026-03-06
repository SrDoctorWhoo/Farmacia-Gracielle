import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronLeft, User, MapPin, Package, CreditCard, Save } from "lucide-react"

export default async function AdminPedidoDetailsPage({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const order = await prisma.order.findUnique({
        where: { id },
        include: {
            user: true,
            items: { include: { product: true } }
        }
    })

    if (!order) notFound()

    // For demonstration, these could be proper select fields handled by server actions
    const statusOptions = [
        { value: "PENDING", label: "Aguardando Pagamento" },
        { value: "PAID", label: "Pago" },
        { value: "PROCESSING", label: "Em Separação" },
        { value: "SHIPPED", label: "Enviado" },
        { value: "DELIVERED", label: "Entregue" },
        { value: "CANCELLED", label: "Cancelado" },
    ]

    return (
        <div className="space-y-6 max-w-5xl">
            <Link href="/admin/pedidos" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-emerald-600 mb-2">
                <ChevronLeft className="w-4 h-4 mr-1" /> Voltar para Pedidos
            </Link>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-800">
                        Pedido #{order.id.slice(0, 8).toUpperCase()}
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Data: {order.createdAt.toLocaleDateString('pt-BR')} às {order.createdAt.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Main Column */}
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white rounded-xl border shadow-sm p-6">
                        <h2 className="text-lg font-bold text-slate-800 border-b pb-4 mb-4 flex items-center gap-2">
                            <Package className="w-5 h-5 text-slate-400" /> Itens do Pedido ({order.items.reduce((acc, it) => acc + it.quantity, 0)})
                        </h2>
                        <div className="divide-y">
                            {order.items.map((item) => (
                                <div key={item.id} className="py-4 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        {item.product.image ? (
                                            <img src={item.product.image} alt={item.product.name} className="w-12 h-12 object-contain border rounded-md" />
                                        ) : (
                                            <div className="w-12 h-12 bg-slate-100 border rounded-md flex items-center justify-center text-slate-300">
                                                <Package className="w-5 h-5" />
                                            </div>
                                        )}
                                        <div>
                                            <p className="font-semibold text-slate-800">{item.product.name}</p>
                                            <p className="text-xs text-slate-500">Valor Unit.: R$ {item.price.toString()}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-slate-500 mb-1">Qtd: {item.quantity}</p>
                                        <p className="font-bold text-slate-800">R$ {(item.price.toNumber() * item.quantity).toFixed(2).replace('.', ',')}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="border-t pt-4 mt-2 space-y-3 font-medium text-slate-700">
                            <div className="flex justify-between text-sm">
                                <span>Subtotal</span>
                                <span>R$ {order.items.reduce((acc, item) => acc + (item.price.toNumber() * item.quantity), 0).toFixed(2).replace('.', ',')}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span>Frete ({order.deliveryType})</span>
                                <span>R$ {(order.total.toNumber() - order.items.reduce((acc, item) => acc + (item.price.toNumber() * item.quantity), 0)).toFixed(2).replace('.', ',')}</span>
                            </div>
                            <div className="flex justify-between border-t pt-3 font-bold text-lg text-emerald-700">
                                <span>Total do Pedido</span>
                                <span>R$ {order.total.toString().replace('.', ',')}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl border shadow-sm p-6">
                        <h2 className="text-lg font-bold text-slate-800 border-b pb-4 mb-4 flex items-center gap-2">
                            <CreditCard className="w-5 h-5 text-slate-400" /> Método de Pagamento
                        </h2>
                        <p className="font-medium text-slate-700">{order.paymentMethod}</p>
                        {order.notes && (
                            <div className="mt-4 pt-4 border-t">
                                <p className="text-sm font-semibold text-slate-600 mb-2">Observações do Cliente:</p>
                                <p className="text-sm bg-slate-50 p-3 rounded-lg border text-slate-700">{order.notes}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Action Column */}
                <div className="space-y-6">
                    <div className="bg-white rounded-xl border shadow-sm p-6">
                        <h2 className="font-bold text-slate-800 mb-4 pb-3 border-b">Status do Pedido</h2>
                        <form className="space-y-4">
                            <select className="w-full border-slate-300 rounded-md shadow-sm focus:border-emerald-500 focus:ring-emerald-500 font-medium text-slate-700 h-10 px-3 border" defaultValue={order.status}>
                                {statusOptions.map(opt => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                            <Button className="w-full bg-emerald-600 hover:bg-emerald-700 gap-2">
                                <Save className="w-4 h-4" /> Atualizar Status
                            </Button>
                        </form>
                    </div>

                    <div className="bg-white rounded-xl border shadow-sm p-6 space-y-4">
                        <h2 className="font-bold text-slate-800 pb-3 border-b flex items-center gap-2">
                            <User className="w-5 h-5 text-slate-400" /> Cliente
                        </h2>
                        <div>
                            <p className="font-semibold text-slate-800">{order.user?.name || 'Cliente Deletado'}</p>
                            <p className="text-sm text-slate-600">{order.user?.email}</p>
                            <p className="text-sm text-slate-600">{order.user?.phone || 'Sem telefone'}</p>
                        </div>

                        <div className="pt-4 border-t space-y-2">
                            <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm mb-3">
                                <MapPin className="w-4 h-4 text-slate-400" /> Endereço de Entrega
                            </h3>
                            {/* This requires looking up the address or extracting it from order.notes if not saved directly on order in MVP */}
                            <p className="text-sm text-slate-600 leading-relaxed">
                                Endereço armazenado no momento da compra (Exemplo)<br />
                                Rua Fictícia, 123, Bairro Fictício<br />
                                São Paulo - SP, 00000-000
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ChevronLeft, PackageCheck, Truck, FileText, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export default async function PedidoDetailsPage({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const session = await auth()
    if (!session) return null

    const order = await prisma.order.findUnique({
        where: {
            id,
            userId: session.user.id // Security check
        },
        include: {
            items: {
                include: { product: true }
            }
        }
    })

    if (!order) notFound()

    // Format status badge
    const getStatusBadge = (status: string) => {
        switch (status) {
            case "PENDING":
                return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-sm font-semibold rounded-full border border-yellow-200">Aguardando Pagamento</span>
            case "PAID":
                return <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full border border-blue-200">Pago / Em Separação</span>
            case "PROCESSING":
                return <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-sm font-semibold rounded-full border border-indigo-200">Em Separação</span>
            case "SHIPPED":
                return <span className="px-3 py-1 bg-purple-100 text-purple-700 text-sm font-semibold rounded-full border border-purple-200">Enviado</span>
            case "DELIVERED":
                return <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-sm font-semibold rounded-full border border-emerald-200">Entregue</span>
            case "CANCELLED":
                return <span className="px-3 py-1 bg-red-100 text-red-700 text-sm font-semibold rounded-full border border-red-200">Cancelado</span>
            default:
                return <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-semibold rounded-full border">{status}</span>
        }
    }

    const getStepStatus = (step: string) => {
        const orderStatus = order.status
        if (orderStatus === "CANCELLED") return "disabled"

        if (step === "PAID") {
            if (["PAID", "PROCESSING", "SHIPPED", "DELIVERED"].includes(orderStatus)) return "active"
        }
        if (step === "SHIPPED") {
            if (["SHIPPED", "DELIVERED"].includes(orderStatus)) return "active"
        }
        if (step === "DELIVERED") {
            if (["DELIVERED"].includes(orderStatus)) return "active"
        }
        return "pending"
    }

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <Link href="/minha-conta/pedidos" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-emerald-600 mb-2">
                <ChevronLeft className="w-4 h-4 mr-1" /> Voltar para Meus Pedidos
            </Link>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-800">
                        Pedido #{order.id.slice(0, 8).toUpperCase()}
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Realizado em {order.createdAt.toLocaleDateString('pt-BR')} às {order.createdAt.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                </div>
                <div>
                    {getStatusBadge(order.status)}
                </div>
            </div>

            {order.status !== "CANCELLED" && (
                <div className="bg-white p-8 rounded-2xl border shadow-sm">
                    <h3 className="font-semibold text-slate-800 mb-6">Status do Acompanhamento</h3>
                    <div className="flex flex-col sm:flex-row justify-between relative">
                        <div className="hidden sm:block absolute top-[24px] left-1/6 right-1/6 h-0.5 bg-slate-200 z-0"></div>

                        {/* Progress Status logic could go here, simplified for example */}
                        <div className="relative z-10 flex flex-col items-center flex-1 mb-4 sm:mb-0">
                            <div className="w-12 h-12 rounded-full flex items-center justify-center mb-2 shadow-sm bg-emerald-500 text-white">
                                <FileText className="w-5 h-5" />
                            </div>
                            <p className="text-sm font-semibold text-slate-800 text-center">Pedido<br />Realizado</p>
                        </div>

                        <div className="relative z-10 flex flex-col items-center flex-1 mb-4 sm:mb-0">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 shadow-sm ${getStepStatus('PAID') === 'active' ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400 border border-slate-200'}`}>
                                <PackageCheck className="w-5 h-5" />
                            </div>
                            <p className="text-sm font-semibold text-slate-800 text-center">Pagamento<br />Aprovado</p>
                        </div>

                        <div className="relative z-10 flex flex-col items-center flex-1 mb-4 sm:mb-0">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 shadow-sm ${getStepStatus('SHIPPED') === 'active' ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400 border border-slate-200'}`}>
                                <Truck className="w-5 h-5" />
                            </div>
                            <p className="text-sm font-semibold text-slate-800 text-center">Em<br />Transporte</p>
                        </div>

                        <div className="relative z-10 flex flex-col items-center flex-1">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 shadow-sm ${getStepStatus('DELIVERED') === 'active' ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400 border border-slate-200'}`}>
                                <CheckCircle2 className="w-5 h-5" />
                            </div>
                            <p className="text-sm font-semibold text-slate-800 text-center">Pedido<br />Entregue</p>
                        </div>
                    </div>
                </div>
            )}

            <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
                        <h3 className="font-semibold text-slate-800 p-6 border-b bg-slate-50">Itens do Pedido</h3>
                        <div className="divide-y">
                            {order.items.map((item) => (
                                <div key={item.id} className="p-6 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        {item.product.image ? (
                                            <img src={item.product.image} alt={item.product.name} className="w-16 h-16 object-contain border rounded-md" />
                                        ) : (
                                            <div className="w-16 h-16 bg-slate-100 border rounded-md flex items-center justify-center text-slate-300">
                                                <PackageCheck className="w-6 h-6" />
                                            </div>
                                        )}
                                        <div>
                                            <p className="font-semibold text-slate-800">{item.product.name}</p>
                                            <p className="text-sm text-slate-500">Qtd: {item.quantity}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-slate-800">R$ {(item.price.toNumber() * item.quantity).toFixed(2).replace('.', ',')}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-white rounded-2xl border shadow-sm p-6">
                        <h3 className="font-semibold text-slate-800 mb-4 pb-4 border-b">Resumo dos Valores</h3>
                        <div className="space-y-3 mb-4 text-sm">
                            <div className="flex justify-between text-slate-600">
                                <span>Subtotal</span>
                                <span>R$ {order.items.reduce((acc, item) => acc + (item.price.toNumber() * item.quantity), 0).toFixed(2).replace('.', ',')}</span>
                            </div>
                            <div className="flex justify-between text-slate-600">
                                <span>Frete</span>
                                <span>R$ {(order.total.toNumber() - order.items.reduce((acc, item) => acc + (item.price.toNumber() * item.quantity), 0)).toFixed(2).replace('.', ',')}</span>
                            </div>
                        </div>
                        <div className="flex justify-between border-t border-dashed pt-4 font-bold text-lg text-slate-800">
                            <span>Total</span>
                            <span className="text-emerald-600">R$ {order.total.toString().replace('.', ',')}</span>
                        </div>
                    </div>

                    <div className="bg-slate-50 rounded-2xl border p-6 text-sm">
                        <h3 className="font-semibold text-slate-800 mb-3">Forma de Pagamento</h3>
                        <p className="text-slate-600">{order.paymentMethod}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

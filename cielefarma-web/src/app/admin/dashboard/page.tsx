import { Card } from "@/components/ui/card"
import { prisma } from "@/lib/prisma"
import { formatCurrency } from "@/lib/utils"

export default async function AdminDashboard() {
    // Basic counts
    const totalOrdersCount = await prisma.order.count()
    const prescriptionsInAnalysis = await prisma.prescription.count({
        where: {
            status: { in: ['RECEIVED', 'ANALYZING'] }
        }
    })
    const activeClients = await prisma.user.count({
        where: {
            role: 'CLIENT',
            active: true
        }
    })

    // Faturamento do mês atual
    const now = new Date()
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)

    const monthlyRevenueData = await prisma.order.aggregate({
        where: {
            createdAt: { gte: firstDayOfMonth },
            status: { notIn: ['CANCELLED'] }
        },
        _sum: {
            total: true
        }
    })

    const monthlyRevenue = Number(monthlyRevenueData._sum.total || 0)

    // Recent data
    const recentOrders = await prisma.order.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: { user: { select: { name: true } } }
    })

    const recentPrescriptions = await prisma.prescription.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: { user: { select: { name: true } } }
    })

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold tracking-tight">Dashboard Overview</h1>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="p-6 border-l-4 border-l-emerald-500">
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Total de Pedidos</h3>
                    <p className="text-3xl font-bold">{totalOrdersCount}</p>
                </Card>
                <Card className="p-6 border-l-4 border-l-blue-500">
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Receitas em Análise</h3>
                    <p className="text-3xl font-bold">{prescriptionsInAnalysis}</p>
                </Card>
                <Card className="p-6 border-l-4 border-l-purple-500">
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Clientes Ativos</h3>
                    <p className="text-3xl font-bold">{activeClients}</p>
                </Card>
                <Card className="p-6 border-l-4 border-l-orange-500">
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Faturamento (Mês)</h3>
                    <p className="text-3xl font-bold">{formatCurrency(monthlyRevenue)}</p>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4 p-6">
                    <h3 className="font-semibold mb-4 text-slate-800">Últimos Pedidos</h3>
                    {recentOrders.length === 0 ? (
                        <div className="text-sm text-slate-500 text-center py-12 border border-dashed rounded-lg bg-slate-50">
                            Nenhum pedido recente.
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {recentOrders.map(order => (
                                <div key={order.id} className="flex items-center justify-between text-sm py-2 border-b last:border-0 border-slate-100">
                                    <div className="flex flex-col">
                                        <span className="font-semibold">#{order.id.slice(0, 8).toUpperCase()}</span>
                                        <span className="text-slate-500 text-xs">{order.user?.name || 'Cliente'}</span>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold">{formatCurrency(Number(order.total))}</div>
                                        <div className="text-xs text-slate-400">{new Date(order.createdAt).toLocaleDateString('pt-BR')}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>
                <Card className="col-span-3 p-6">
                    <h3 className="font-semibold mb-4 text-slate-800">Receitas Recentes</h3>
                    {recentPrescriptions.length === 0 ? (
                        <div className="text-sm text-slate-500 text-center py-12 border border-dashed rounded-lg bg-slate-50">
                            Nenhuma receita enviada recentemente.
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {recentPrescriptions.map(receita => (
                                <div key={receita.id} className="flex items-center justify-between text-sm py-2 border-b last:border-0 border-slate-100">
                                    <div className="flex flex-col">
                                        <span className="font-semibold">{receita.user?.name || 'Cliente'}</span>
                                        <span className="text-slate-500 text-xs">{new Date(receita.createdAt).toLocaleDateString('pt-BR')}</span>
                                    </div>
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${receita.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'}`}>
                                        {receita.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>
            </div>
        </div>
    )
}

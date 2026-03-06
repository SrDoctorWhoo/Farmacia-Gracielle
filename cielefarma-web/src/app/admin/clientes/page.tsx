import { prisma } from "@/lib/prisma"
import { Search, History, ShieldAlert, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export default async function AdminClientesPage({
    searchParams
}: {
    searchParams: Promise<{ q?: string }>
}) {
    const { q } = await searchParams
    const query = q || ""

    const clientes = await prisma.user.findMany({
        where: {
            role: "CLIENT",
            OR: [
                { name: { contains: query, mode: "insensitive" } },
                { email: { contains: query, mode: "insensitive" } },
                { phone: { contains: query, mode: "insensitive" } },
            ]
        },
        include: {
            _count: {
                select: { orders: true, prescriptions: true }
            }
        },
        orderBy: { createdAt: 'desc' }
    })

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold tracking-tight text-slate-800">Gestão de Clientes</h1>
            </div>

            <div className="bg-white rounded-xl shadow-sm border p-4 flex flex-col sm:flex-row justify-between gap-4 items-center">
                <form action="/admin/clientes" method="GET" className="relative w-full sm:w-80">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                        name="q"
                        defaultValue={query}
                        placeholder="Buscar por nome, email ou telefone..."
                        className="pl-10 h-9 w-full rounded-md border text-sm px-3 focus:outline-emerald-500"
                    />
                </form>
                <div className="text-sm text-slate-500 font-medium whitespace-nowrap">
                    {clientes.length} clientes encontrados
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-600">
                        <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Nome e Contato</th>
                                <th className="px-6 py-4 font-semibold text-center">Pedidos</th>
                                <th className="px-6 py-4 font-semibold text-center">Receitas</th>
                                <th className="px-6 py-4 font-semibold">Data Cadastro</th>
                                <th className="px-6 py-4 font-semibold text-center">Status</th>
                                <th className="px-6 py-4 font-semibold text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {clientes.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                                        Nenhum cliente encontrado.
                                    </td>
                                </tr>
                            ) : clientes.map((cliente) => (
                                <tr key={cliente.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <p className="font-semibold text-slate-900">{cliente.name}</p>
                                        <p className="text-xs text-slate-500 mb-1">{cliente.email}</p>
                                        <p className="text-xs text-slate-400">{cliente.phone}</p>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-50 text-blue-700 font-bold">
                                            {cliente._count.orders}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-50 text-amber-700 font-bold">
                                            {cliente._count.prescriptions}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">{cliente.createdAt.toLocaleDateString('pt-BR')}</td>
                                    <td className="px-6 py-4 text-center">
                                        {cliente.active ? (
                                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold">
                                                <CheckCircle2 className="w-3 h-3" /> Ativo
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-red-100 text-red-700 text-xs font-semibold">
                                                <ShieldAlert className="w-3 h-3" /> Bloqueado
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 flex items-center justify-end gap-2">
                                        <Button variant="outline" size="sm" className="h-8 gap-2 border-slate-200">
                                            <History className="w-4 h-4 text-slate-500" /> Histórico
                                        </Button>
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

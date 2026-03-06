import { prisma } from "@/lib/prisma"
import { Eye, Clock, UserCheck } from "lucide-react"
import Link from "next/link"

export default async function AdminReceitasPage() {
    const receitas = await prisma.prescription.findMany({
        orderBy: { createdAt: 'desc' },
    })

    // Counters
    const emAnalise = receitas.filter(r => r.status === 'ANALYZING' || r.status === 'RECEIVED').length
    const aprovadas = receitas.filter(r => r.status === 'APPROVED').length
    const total = receitas.length

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "RECEIVED": return <span className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full border">Recebida</span>
            case "ANALYZING": return <span className="px-2.5 py-1 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-full border border-yellow-200">Em Análise</span>
            case "QUOTED": return <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full border border-blue-200">Orçado</span>
            case "APPROVED": return <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-full border border-emerald-200">Aprovada</span>
            case "FINISHED": return <span className="px-2.5 py-1 bg-emerald-700 text-white text-xs font-semibold rounded-full border border-emerald-800">Finalizada</span>
            case "REJECTED": return <span className="px-2.5 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-full border border-red-200">Recusada</span>
            default: return <span className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full border">{status}</span>
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold tracking-tight text-slate-800">Gestão de Receitas</h1>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl border shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-slate-500 mb-1">Total de Receitas</p>
                        <h3 className="text-2xl font-bold text-slate-800">{total}</h3>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                        <Eye className="w-6 h-6" />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-slate-500 mb-1">Aguardando Análise</p>
                        <h3 className="text-2xl font-bold text-yellow-600">{emAnalise}</h3>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-yellow-50 flex items-center justify-center text-yellow-600">
                        <Clock className="w-6 h-6" />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-slate-500 mb-1">Aprovadas / Lidas</p>
                        <h3 className="text-2xl font-bold text-emerald-600">{aprovadas}</h3>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                        <UserCheck className="w-6 h-6" />
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-600">
                        <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Data</th>
                                <th className="px-6 py-4 font-semibold">Cliente</th>
                                <th className="px-6 py-4 font-semibold">Contato</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {receitas.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                                        Nenhuma receita recebida.
                                    </td>
                                </tr>
                            ) : receitas.map((receita) => (
                                <tr key={receita.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">{receita.createdAt.toLocaleDateString('pt-BR')} {receita.createdAt.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</td>
                                    <td className="px-6 py-4 font-semibold text-slate-800">{receita.name}</td>
                                    <td className="px-6 py-4">
                                        <p>{receita.phone}</p>
                                        <p className="text-xs text-slate-400">{receita.email}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        {getStatusBadge(receita.status)}
                                    </td>
                                    <td className="px-6 py-4 flex items-center justify-end gap-2">
                                        <Link href={`/admin/receitas/${receita.id}`}>
                                            <button className="h-8 w-8 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center hover:bg-emerald-100 transition-colors" title="Ver Receita/Orçar">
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

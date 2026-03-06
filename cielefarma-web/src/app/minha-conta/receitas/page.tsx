import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { FileText, ChevronRight, FileX } from "lucide-react"
import Link from "next/link"

export default async function ReceitasPage() {
    const session = await auth()
    if (!session) return null

    const receitas = await prisma.prescription.findMany({
        where: { userId: session.user.id },
        orderBy: { createdAt: 'desc' }
    })

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "RECEIVED":
                return <span className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full border">Recebida</span>
            case "ANALYZING":
                return <span className="px-2.5 py-1 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-full border border-yellow-200">Em Análise</span>
            case "QUOTED":
                return <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full border border-blue-200">Orçamento Disponível</span>
            case "APPROVED":
                return <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-full border border-emerald-200">Aprovada</span>
            case "FINISHED":
                return <span className="px-2.5 py-1 bg-emerald-700 text-white text-xs font-semibold rounded-full border border-emerald-800">Finalizada</span>
            case "REJECTED":
                return <span className="px-2.5 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-full border border-red-200">Recusada</span>
            default:
                return <span className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full border">{status}</span>
        }
    }


    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold tracking-tight text-slate-800 flex items-center gap-2">
                    <FileText className="w-6 h-6 text-emerald-600" /> Minhas Receitas
                </h1>
                <Link href="/enviar-receita" className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-bold hover:bg-emerald-700 transition">
                    Enviar Nova Receita
                </Link>
            </div>

            {receitas.length === 0 ? (
                <div className="bg-white p-12 rounded-2xl border border-dashed flex flex-col items-center justify-center text-center">
                    <FileX className="w-16 h-16 text-slate-200 mb-4" />
                    <h3 className="text-lg font-bold text-slate-800">Nenhuma receita enviada</h3>
                    <p className="text-slate-500 max-w-sm mt-2 mb-6">
                        Você pode enviar suas receitas de medicamentos controlados ou manipulados para orçamento rápido online.
                    </p>
                </div>
            ) : (
                <div className="bg-white rounded-xl border overflow-hidden">
                    <div className="divide-y">
                        {receitas.map((receita) => (
                            <div key={receita.id} className="p-6 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="font-bold text-slate-800">Receita #{receita.id.slice(0, 8).toUpperCase()}</span>
                                        {getStatusBadge(receita.status)}
                                    </div>
                                    <p className="text-sm text-slate-500">
                                        Enviada em: {receita.createdAt.toLocaleDateString('pt-BR')}
                                    </p>
                                    {receita.observation && (
                                        <p className="text-sm text-slate-600 mt-2 bg-slate-100 p-2 rounded-md inline-block max-w-2xl truncate">
                                            <span className="font-medium mr-1">Obs:</span>{receita.observation}
                                        </p>
                                    )}
                                </div>

                                <Link href={`/minha-conta/receitas/${receita.id}`} className="inline-flex items-center justify-center px-4 py-2 border rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-100 transition whitespace-nowrap">
                                    Ver Acompanhamento <ChevronRight className="w-4 h-4 ml-1" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

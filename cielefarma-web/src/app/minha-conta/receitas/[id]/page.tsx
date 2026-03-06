import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ChevronLeft, FileText, CheckCircle2, MessageSquare, ExternalLink } from "lucide-react"

export default async function ReceitaDetailsPage({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const session = await auth()
    if (!session) return null

    const receita = await prisma.prescription.findUnique({
        where: {
            id,
            userId: session.user.id // Security check
        }
    })

    if (!receita) notFound()

    // Format status badge
    const getStatusBadge = (status: string) => {
        switch (status) {
            case "RECEIVED":
                return <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-semibold rounded-full border">Recebida</span>
            case "ANALYZING":
                return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-sm font-semibold rounded-full border border-yellow-200">Em Análise pelos Farmacêuticos</span>
            case "QUOTED":
                return <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full border border-blue-200">Orçamento Disponível</span>
            case "APPROVED":
                return <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-sm font-semibold rounded-full border border-emerald-200">Aprovada e Formulando</span>
            case "FINISHED":
                return <span className="px-3 py-1 bg-emerald-700 text-white text-sm font-semibold rounded-full border border-emerald-800">Finalizada</span>
            case "REJECTED":
                return <span className="px-3 py-1 bg-red-100 text-red-700 text-sm font-semibold rounded-full border border-red-200">Recusada</span>
            default:
                return <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-semibold rounded-full border">{status}</span>
        }
    }

    const getStatusDescription = (status: string) => {
        switch (status) {
            case "RECEIVED": return "Sua receita foi recebida em nosso sistema e aguarda a triagem inicial."
            case "ANALYZING": return "Nossos farmacêuticos estão analisando e preparando o orçamento dos seus medicamentos."
            case "QUOTED": return "O orçamento está pronto! Verifique o WhatsApp ou a anotação abaixo para continuar."
            case "APPROVED": return "Orçamento aprovado. Sua fórmula já foi encaminhada para o laboratório."
            case "FINISHED": return "Formulação finalizada e disponível."
            case "REJECTED": return "Infelizmente não pudemos prosseguir com esta receita. Verifique o motivo nas observações."
            default: return ""
        }
    }

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <Link href="/minha-conta/receitas" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-emerald-600 mb-2">
                <ChevronLeft className="w-4 h-4 mr-1" /> Voltar para Minhas Receitas
            </Link>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-800">
                        Acompanhamento de Receita
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Enviada em {receita.createdAt.toLocaleDateString('pt-BR')} às {receita.createdAt.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border shadow-sm">
                <h3 className="font-semibold text-slate-800 mb-4">Status Atual</h3>
                <div className="flex items-start gap-4">
                    <div className={`mt-1 h-3 w-3 rounded-full ${receita.status === 'REJECTED' ? 'bg-red-500' : 'bg-emerald-500 animate-pulse'}`}></div>
                    <div>
                        <div className="mb-2">{getStatusBadge(receita.status)}</div>
                        <p className="text-slate-600">{getStatusDescription(receita.status)}</p>
                    </div>
                </div>
            </div>

            {receita.adminNote && (
                <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl flex gap-4">
                    <MessageSquare className="w-6 h-6 text-blue-600 shrink-0 mt-1" />
                    <div>
                        <h3 className="font-bold text-blue-900 mb-2">Mensagem da Farmácia (Orçamento / Motivo)</h3>
                        <div className="text-blue-800 whitespace-pre-wrap">{receita.adminNote}</div>
                    </div>
                </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl border shadow-sm p-6">
                    <h3 className="font-semibold text-slate-800 mb-4 pb-4 border-b flex items-center gap-2">
                        <FileText className="w-5 h-5 text-emerald-600" /> Dados do Envio
                    </h3>
                    <div className="space-y-4 text-sm">
                        <div>
                            <p className="text-slate-500 font-medium">Nome</p>
                            <p className="text-slate-800 font-semibold">{receita.name}</p>
                        </div>
                        <div>
                            <p className="text-slate-500 font-medium">Telefone de Contato</p>
                            <p className="text-slate-800 font-semibold">{receita.phone}</p>
                        </div>
                        {receita.observation && (
                            <div>
                                <p className="text-slate-500 font-medium">Sua Observação</p>
                                <div className="bg-slate-50 p-3 rounded-md mt-1 border text-slate-700">
                                    {receita.observation}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="bg-white rounded-2xl border shadow-sm p-6 relative overflow-hidden flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
                        <FileText className="w-8 h-8" />
                    </div>
                    <h3 className="font-semibold text-slate-800 mb-2">Arquivo da Receita</h3>
                    <p className="text-sm text-slate-500 mb-6">Documento enviado de forma segura.</p>

                    <a
                        href={receita.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center px-4 py-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-medium text-sm rounded-lg border border-emerald-200 transition"
                    >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Visualizar Arquivo
                    </a>
                </div>
            </div>
        </div>
    )
}

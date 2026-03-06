import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronLeft, FileText, User, Save, ExternalLink } from "lucide-react"

export default async function AdminReceitaDetailsPage({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const receita = await prisma.prescription.findUnique({
        where: { id },
        include: {
            user: true
        }
    })

    if (!receita) notFound()

    return (
        <div className="space-y-6 max-w-5xl">
            <Link href="/admin/receitas" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-emerald-600 mb-2">
                <ChevronLeft className="w-4 h-4 mr-1" /> Voltar para Receitas
            </Link>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-800">
                        Análise de Receita
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Enviada em {receita.createdAt.toLocaleDateString('pt-BR')} às {receita.createdAt.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Main Column */}
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white rounded-xl border shadow-sm p-6 relative overflow-hidden flex flex-col items-center justify-center text-center py-12">
                        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-6 text-emerald-400">
                            <FileText className="w-10 h-10" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 mb-2">Arquivo Original</h3>
                        <p className="text-sm text-slate-500 mb-6 max-w-sm">Este é o documento anexado pelo cliente. Verifique a legibilidade e validade da prescrição.</p>

                        <a
                            href={receita.fileUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center px-6 py-3 bg-emerald-600 text-white hover:bg-emerald-700 font-bold text-sm rounded-lg shadow-sm transition"
                        >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Abrir Documento
                        </a>
                    </div>

                    <div className="bg-white rounded-xl border shadow-sm p-6">
                        <h2 className="text-lg font-bold text-slate-800 border-b pb-4 mb-4">Informações do Cliente</h2>
                        <div className="grid sm:grid-cols-2 gap-4 text-sm">
                            <div>
                                <p className="text-slate-500 mb-1">Nome Fornecido</p>
                                <p className="font-semibold text-slate-800">{receita.name}</p>
                            </div>
                            <div>
                                <p className="text-slate-500 mb-1">Usuário do Sistema</p>
                                {receita.user ? (
                                    <Link href={`/admin/clientes/${receita.user.id}`} className="font-medium text-blue-600 hover:underline flex items-center gap-1">
                                        <User className="w-3 h-3" /> {receita.user.name}
                                    </Link>
                                ) : (
                                    <p className="text-slate-500 italic">Usuário não registrado</p>
                                )}
                            </div>
                            <div>
                                <p className="text-slate-500 mb-1">Telefone (WhatsApp)</p>
                                <p className="font-semibold text-slate-800">{receita.phone}</p>
                            </div>
                            <div>
                                <p className="text-slate-500 mb-1">Email</p>
                                <p className="font-semibold text-slate-800">{receita.email}</p>
                            </div>
                        </div>

                        {receita.observation && (
                            <div className="mt-6 pt-4 border-t">
                                <p className="text-sm font-semibold text-slate-600 mb-2">Observação feita pelo cliente:</p>
                                <p className="text-sm bg-yellow-50 p-4 rounded-lg border border-yellow-100 text-slate-700">{receita.observation}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Action Column */}
                <div className="space-y-6">
                    <div className="bg-slate-50 rounded-xl border border-blue-200 shadow-sm p-6">
                        <h2 className="font-bold text-slate-800 mb-4 pb-3 border-b border-blue-200">Ação do Farmacêutico</h2>
                        <form className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Status da Receita</label>
                                <select className="w-full border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 font-medium text-slate-700 h-10 px-3 border" defaultValue={receita.status}>
                                    <option value="RECEIVED">Recebida</option>
                                    <option value="ANALYZING">Em Análise</option>
                                    <option value="QUOTED">Orçamento Disponível</option>
                                    <option value="APPROVED">Aprovada / Formulando</option>
                                    <option value="FINISHED">Finalizada</option>
                                    <option value="REJECTED">Recusada</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Anotação / Orçamento
                                </label>
                                <textarea
                                    className="w-full border-slate-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm px-3 py-2 border"
                                    rows={6}
                                    defaultValue={receita.adminNote || ""}
                                    placeholder="Escreva aqui o orçamento ou o motivo da recusa. O cliente irá ver isso no painel dele."
                                />
                                <p className="text-xs text-slate-500 mt-1">Essa mensagem ficará visível para o cliente.</p>
                            </div>

                            <Button className="w-full bg-blue-600 hover:bg-blue-700 gap-2 mt-2">
                                <Save className="w-4 h-4" /> Salvar Avaliação
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

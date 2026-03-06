import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FlaskConical, CheckCircle2, ClipboardSignature, ArrowRight } from "lucide-react"

export default function ManipuladosPage() {
    return (
        <div className="pb-16">
            <section className="bg-emerald-900 text-white py-20 text-center px-4">
                <div className="w-20 h-20 bg-emerald-800 rounded-full flex items-center justify-center mx-auto mb-6">
                    <FlaskConical className="h-10 w-10 text-emerald-300" />
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Farmácia de Manipulação</h1>
                <p className="text-xl text-emerald-100 max-w-2xl mx-auto mb-8">
                    O seu medicamento feito sob medida para você. Envie sua receita de forma online, receba o orçamento em minutos e nós entregamos na sua casa.
                </p>
                <Link href="/enviar-receita">
                    <Button size="lg" className="bg-white text-emerald-900 hover:bg-emerald-50 text-lg font-bold px-8">
                        Enviar Minha Receita
                    </Button>
                </Link>
            </section>

            <section className="container mx-auto px-4 py-16 max-w-5xl">
                <h2 className="text-3xl font-bold text-center text-slate-800 mb-12">Como Funciona?</h2>

                <div className="grid md:grid-cols-3 gap-8 relative">
                    <div className="bg-white p-8 rounded-2xl border text-center relative z-10">
                        <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-lg">1</div>
                        <h3 className="text-xl font-bold mb-3">Envie a Receita</h3>
                        <p className="text-slate-600">Tire uma foto clara ou anexe o PDF da sua receita médica através do nosso formulário.</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl border text-center relative z-10">
                        <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-lg">2</div>
                        <h3 className="text-xl font-bold mb-3">Análise e Orçamento</h3>
                        <p className="text-slate-600">Nossos farmacêuticos analisam a prescrição e enviam o orçamento para sua aprovação via WhatsApp.</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl border text-center relative z-10">
                        <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-lg">3</div>
                        <h3 className="text-xl font-bold mb-3">Confirmação e Entrega</h3>
                        <p className="text-slate-600">Você aprova, efetua o pagamento e nós manipulamos com todo o cuidado para entregar em sua casa.</p>
                    </div>

                    {/* Linha conectando os passos em desktop */}
                    <div className="hidden md:block absolute top-[68px] left-1/6 right-1/6 h-0.5 bg-emerald-200 z-0"></div>
                </div>
            </section>

            <section className="bg-emerald-50 py-16">
                <div className="container mx-auto px-4 max-w-5xl flex flex-col md:flex-row gap-12 items-center">
                    <div className="md:w-1/2 space-y-6">
                        <h2 className="text-3xl font-bold text-slate-800">Por que escolher os manipulados CIELEFARMA?</h2>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-slate-800">Laboratório de Excelência</h4>
                                    <p className="text-slate-600 text-sm">Garantimos a pureza e procedência de todos os ativos utilizados.</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <ClipboardSignature className="h-6 w-6 text-emerald-600 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-slate-800">Dosagem Exata</h4>
                                    <p className="text-slate-600 text-sm">Medicamento na dose que o seu organismo precisa, nem mais, nem menos.</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <FlaskConical className="h-6 w-6 text-emerald-600 shrink-0" />
                                <div>
                                    <h4 className="font-bold text-slate-800">Formas Farmacêuticas Diferenciadas</h4>
                                    <p className="text-slate-600 text-sm">Cápsulas, gomas, xaropes, cremes e loções personalizadas ao seu gosto.</p>
                                </div>
                            </li>
                        </ul>
                        <Link href="/enviar-receita" className="inline-flex items-center text-emerald-600 font-bold hover:underline py-4">
                            Faça seu orçamento agora <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </div>
                    <div className="md:w-1/2">
                        <div className="aspect-square bg-white rounded-3xl p-8 shadow-xl border border-emerald-100 flex items-center justify-center">
                            <FlaskConical className="h-48 w-48 text-emerald-100" />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, ShieldCheck, HeartPulse, Clock, FileText } from "lucide-react"
import { prisma } from "@/lib/prisma"

export default async function HomePage() {
    // Try to fetch banners from DB (it will be empty initially)
    const banners = await prisma.banner.findMany({
        where: { active: true },
        orderBy: { order: 'asc' }
    })

    return (
        <div className="flex flex-col gap-12 pb-12">
            {/* HERO SECTION */}
            <section className="relative bg-emerald-700 pt-16 pb-24 text-white overflow-hidden">
                <div className="absolute inset-0 bg-black/20 z-0"></div>
                <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="max-w-2xl space-y-6">
                        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
                            Sua saúde em primeiro lugar, sempre.
                        </h1>
                        <p className="text-emerald-50 text-xl max-w-xl">
                            Medicamentos, vitaminas e dermocosméticos com o melhor preço e entrega rápida para você.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link href="/produtos">
                                <Button size="lg" className="w-full sm:w-auto bg-white text-emerald-700 hover:bg-emerald-50 font-bold text-lg">
                                    Ver Produtos
                                </Button>
                            </Link>
                            <Link href="/enviar-receita">
                                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-emerald-700 hover:bg-emerald-600 hover:text-white font-bold text-lg">
                                    <FileText className="mr-2 h-5 w-5" />
                                    Enviar Receita
                                </Button>
                            </Link>
                        </div>
                    </div>
                    <div className="hidden md:block w-96 h-96 relative">
                        <div className="absolute inset-0 bg-emerald-500 rounded-full blur-3xl opacity-50"></div>
                        {/* Visual element placeholder for hero image */}
                        <div className="relative h-full w-full flex items-center justify-center">
                            <HeartPulse className="h-48 w-48 text-white/80" />
                        </div>
                    </div>
                </div>
            </section>

            {/* DIFERENCIAIS */}
            <section className="container mx-auto px-4 -mt-16 relative z-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-emerald-100 flex items-start gap-4 transition-transform hover:-translate-y-1">
                        <div className="bg-emerald-100 p-3 rounded-lg text-emerald-600">
                            <ShieldCheck className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">Compra Segura</h3>
                            <p className="text-sm text-muted-foreground mt-1">Garantia e segurança em todas as suas compras online.</p>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-emerald-100 flex items-start gap-4 transition-transform hover:-translate-y-1">
                        <div className="bg-emerald-100 p-3 rounded-lg text-emerald-600">
                            <Clock className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">Entrega Rápida</h3>
                            <p className="text-sm text-muted-foreground mt-1">Receba seus produtos no conforto da sua casa agilmente.</p>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-emerald-100 flex items-start gap-4 transition-transform hover:-translate-y-1">
                        <div className="bg-emerald-100 p-3 rounded-lg text-emerald-600">
                            <HeartPulse className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">Produtos Originais</h3>
                            <p className="text-sm text-muted-foreground mt-1">Trabalhamos apenas com laboratórios reconhecidos.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CATEGORIAS EM DESTAQUE */}
            <section className="container mx-auto px-4 mt-8">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground">Departamentos</h2>
                    <Link href="/produtos" className="text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-1 hidden sm:flex">
                        Ver todos <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <Link href="/produtos?categoria=medicamentos" className="group block h-40 bg-white rounded-xl border border-gray-200 overflow-hidden relative shadow-sm hover:shadow-md transition-all">
                        <div className="absolute inset-0 bg-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="absolute p-6 bottom-0">
                            <h3 className="font-bold text-xl group-hover:text-emerald-600 transition-colors">Medicamentos</h3>
                        </div>
                    </Link>
                    <Link href="/produtos?categoria=dermocosmeticos" className="group block h-40 bg-white rounded-xl border border-gray-200 overflow-hidden relative shadow-sm hover:shadow-md transition-all">
                        <div className="absolute inset-0 bg-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="absolute p-6 bottom-0">
                            <h3 className="font-bold text-xl group-hover:text-emerald-600 transition-colors">Dermocosméticos</h3>
                        </div>
                    </Link>
                    <Link href="/produtos?categoria=vitaminas" className="group block h-40 bg-white rounded-xl border border-gray-200 overflow-hidden relative shadow-sm hover:shadow-md transition-all">
                        <div className="absolute inset-0 bg-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="absolute p-6 bottom-0">
                            <h3 className="font-bold text-xl group-hover:text-emerald-600 transition-colors">Vitaminas</h3>
                        </div>
                    </Link>
                    <Link href="/manipulados" className="group block h-40 bg-zinc-900 text-white rounded-xl border overflow-hidden relative shadow-sm hover:shadow-md transition-all">
                        <div className="absolute inset-0 bg-black opacity-20 group-hover:opacity-40 transition-opacity"></div>
                        <div className="absolute p-6 bottom-0">
                            <h3 className="font-bold text-xl text-emerald-400">Fórmulas Manipuladas</h3>
                            <p className="text-xs text-zinc-300 mt-1">Envie sua receita aqui</p>
                        </div>
                    </Link>
                </div>
            </section>

            {/* MANIPULADOS CTA */}
            <section className="container mx-auto px-4 mt-8">
                <div className="bg-emerald-50 rounded-2xl border border-emerald-100 overflow-hidden flex flex-col md:flex-row items-center">
                    <div className="p-8 md:p-12 md:w-1/2">
                        <div className="inline-flex items-center rounded-full border border-emerald-600 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 mb-4">
                            Farmácia de Manipulação
                        </div>
                        <h2 className="text-3xl font-bold mb-4 text-emerald-900">Faça seu orçamento sem sair de casa.</h2>
                        <p className="text-emerald-800 mb-8 max-w-md">
                            Envie a foto ou o PDF da sua receita médica de forma fácil e segura. Nossa equipe criará o orçamento e você recebe tudo no WhatsApp.
                        </p>
                        <Link href="/enviar-receita">
                            <Button size="lg" className="w-full sm:w-auto font-bold px-8">
                                Enviar Minha Receita
                            </Button>
                        </Link>
                    </div>
                    <div className="md:w-1/2 p-8 flex justify-center">
                        {/* Visual aid */}
                        <div className="w-full max-w-sm aspect-square bg-emerald-200/50 rounded-full flex items-center justify-center">
                            <FileText className="h-32 w-32 text-emerald-600/50" />
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}

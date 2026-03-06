import { ShieldAlert, HeartPulse, UserCheck, Leaf } from "lucide-react"

export default function SobrePage() {
    return (
        <div className="container mx-auto px-4 py-16 max-w-5xl">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-extrabold text-emerald-800 mb-4">Sobre a CIELEFARMA</h1>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                    Cuidando da saúde da sua família há mais de 10 anos com carinho, respeito e responsabilidade.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                <div className="aspect-video bg-emerald-100 rounded-2xl border-4 border-white shadow-xl flex items-center justify-center">
                    <HeartPulse className="h-32 w-32 text-emerald-300" />
                </div>
                <div className="space-y-6 text-slate-700 leading-relaxed">
                    <h2 className="text-3xl font-bold text-slate-800">Nossa História</h2>
                    <p>
                        A CIELEFARMA nasceu com o propósito de democratizar o acesso à saúde e bem-estar. Desde o nosso primeiro dia, buscamos oferecer não apenas medicamentos, mas acolhimento e informação de qualidade.
                    </p>
                    <p>
                        Hoje, com nossa farmácia digital, expandimos esse cuidado para todo o Brasil, mantendo a mesma excelência no atendimento que sempre foi nossa marca registrada.
                    </p>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-20">
                <div className="bg-white p-8 rounded-2xl shadow-sm text-center border">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-600">
                        <ShieldAlert className="h-8 w-8" />
                    </div>
                    <h3 className="font-bold text-xl mb-2 text-slate-800">Missão</h3>
                    <p className="text-slate-600">Prover saúde, beleza e bem-estar através da excelência em atendimento e produtos.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm text-center border">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-600">
                        <UserCheck className="h-8 w-8" />
                    </div>
                    <h3 className="font-bold text-xl mb-2 text-slate-800">Visão</h3>
                    <p className="text-slate-600">Ser referência nacional em cuidado farmacêutico, integridade e inovação tecnológica.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm text-center border">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-600">
                        <Leaf className="h-8 w-8" />
                    </div>
                    <h3 className="font-bold text-xl mb-2 text-slate-800">Valores</h3>
                    <p className="text-slate-600">Ética, Respeito à vida, Responsabilidade social e Foco absoluto no cliente.</p>
                </div>
            </div>
        </div>
    )
}

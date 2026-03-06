import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function ContatoPage() {
    return (
        <div className="container mx-auto px-4 py-16 max-w-6xl">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-extrabold text-emerald-800 mb-4">Fale Conosco</h1>
                <p className="text-xl text-slate-600 max-w-xl mx-auto">
                    Dúvidas, sugestões ou elogios? Nossa equipe está pronta para te atender.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
                {/* Contatos Infos */}
                <div className="space-y-8">
                    <h2 className="text-2xl font-bold text-slate-800 mb-6">Informações de Contato</h2>

                    <div className="flex gap-4 items-start">
                        <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
                            <Phone className="h-6 w-6 text-emerald-600" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg">Telefone e WhatsApp</h3>
                            <p className="text-slate-600">(11) 9999-9999</p>
                            <p className="text-slate-600">(11) 99999-9999</p>
                        </div>
                    </div>

                    <div className="flex gap-4 items-start">
                        <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
                            <Mail className="h-6 w-6 text-emerald-600" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg">Email</h3>
                            <p className="text-slate-600">contato@cielefarma.com.br</p>
                        </div>
                    </div>

                    <div className="flex gap-4 items-start">
                        <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
                            <MapPin className="h-6 w-6 text-emerald-600" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg">Endereço</h3>
                            <p className="text-slate-600">Rua Exemplo, 123 - Centro<br />São Paulo/SP - CEP 00000-000</p>
                        </div>
                    </div>

                    <div className="flex gap-4 items-start">
                        <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
                            <Clock className="h-6 w-6 text-emerald-600" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg">Horário de Funcionamento</h3>
                            <p className="text-slate-600">Segunda a Sexta: 08h às 20h<br />Sábados: 08h às 14h</p>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border">
                    <h2 className="text-2xl font-bold text-slate-800 mb-6">Envie uma Mensagem</h2>
                    <form className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-slate-700">Nome Completo</label>
                            <Input placeholder="Seu nome" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium text-slate-700">Telefone</label>
                                <Input placeholder="(11) 99999-9999" />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-700">Email</label>
                                <Input type="email" placeholder="seu@email.com" />
                            </div>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-slate-700">Mensagem</label>
                            <textarea
                                className="w-full mt-1 border border-input rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                                rows={5}
                                placeholder="Como podemos te ajudar?"
                            ></textarea>
                        </div>
                        <Button size="lg" className="w-full">
                            Enviar Mensagem
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    )
}

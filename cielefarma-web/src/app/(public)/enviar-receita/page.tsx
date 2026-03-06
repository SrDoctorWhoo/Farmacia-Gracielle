"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { UploadCloud, FileText, CheckCircle2 } from "lucide-react"

const schema = z.object({
    name: z.string().min(3, "Nome obrigatório"),
    email: z.string().email("Email inválido"),
    phone: z.string().min(10, "Telefone inválido"),
    observation: z.string().optional(),
})

type FormData = z.infer<typeof schema>

export default function EnviarReceitaPage() {
    const [file, setFile] = useState<File | null>(null)
    const [success, setSuccess] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(schema)
    })

    async function onSubmit(data: FormData) {
        if (!file) {
            alert("Por favor, anexe a sua receita (imagem ou PDF).")
            return
        }

        setIsSubmitting(true)
        // Here we would normally upload the file to S3/Cloud Storage,
        // get the URL, and save the Prescription model to the DB.

        setTimeout(() => {
            setIsSubmitting(false)
            setSuccess(true)
        }, 1500)
    }

    if (success) {
        return (
            <div className="container mx-auto px-4 py-16 flex justify-center">
                <div className="bg-white p-12 rounded-2xl shadow-lg border border-emerald-100 max-w-lg w-full text-center space-y-6">
                    <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800">Receita Enviada!</h2>
                    <p className="text-slate-600">
                        Recebemos sua receita com sucesso. Nossa equipe de farmacêuticos fará a análise e enviaremos o orçamento pelo WhatsApp ou Email em breve.
                    </p>
                    <Button className="w-full mt-4" onClick={() => window.location.href = "/"}>
                        Voltar ao Início
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8">

                {/* Info lateral */}
                <div className="md:w-1/3 space-y-6">
                    <div className="bg-emerald-600 rounded-2xl p-6 text-white shadow-lg">
                        <FileText className="w-12 h-12 mb-4 text-emerald-200" />
                        <h2 className="text-xl font-bold mb-2">Envio de Receitas</h2>
                        <p className="text-emerald-100 text-sm mb-6">
                            Na CIELEFARMA você pode enviar sua receita médica para manipulação ou medicamentos controlados de forma 100% segura.
                        </p>
                        <ul className="space-y-3 text-sm text-emerald-50">
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Orçamento rápido</li>
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Análise por farmacêuticos</li>
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Sigilo absoluto</li>
                        </ul>
                    </div>
                </div>

                {/* Formulário */}
                <div className="md:w-2/3 bg-white p-8 rounded-2xl shadow-sm border border-emerald-100">
                    <h2 className="text-2xl font-bold text-slate-800 mb-6">Preencha os dados abaixo</h2>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium text-slate-700">Nome Completo *</label>
                                <Input placeholder="Seu nome" {...register("name")} error={errors.name?.message} />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-700">Celular (WhatsApp) *</label>
                                <Input placeholder="(11) 99999-9999" {...register("phone")} error={errors.phone?.message} />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-slate-700">Email *</label>
                            <Input type="email" placeholder="seu@email.com" {...register("email")} error={errors.email?.message} />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-slate-700">Anexe sua Receita (Foto ou PDF) *</label>
                            <div className="mt-2 border-2 border-dashed border-emerald-200 rounded-xl p-8 text-center hover:bg-emerald-50 transition-colors cursor-pointer relative">
                                <input
                                    type="file"
                                    accept="image/*,.pdf"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                                />
                                <UploadCloud className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
                                <p className="font-medium text-slate-700">
                                    {file ? file.name : "Clique ou arraste o arquivo aqui"}
                                </p>
                                <p className="text-xs text-slate-500 mt-1">PNG, JPG ou PDF (Máx. 5MB)</p>
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-slate-700">Observações (Opcional)</label>
                            <textarea
                                className="w-full mt-1 border border-input rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                                rows={4}
                                placeholder="Ex: Preciso para o dia X..."
                                {...register("observation")}
                            ></textarea>
                        </div>

                        <Button type="submit" size="lg" className="w-full text-lg" disabled={isSubmitting}>
                            {isSubmitting ? "Enviando..." : "Enviar Receita"}
                        </Button>
                    </form>
                </div>

            </div>
        </div>
    )
}

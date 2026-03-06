"use client"

import { useSession } from "next-auth/react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState, useEffect } from "react"
import { User, Lock, Save } from "lucide-react"

const schema = z.object({
    name: z.string().min(3, "Nome muito curto"),
    email: z.string().email("Email inválido"),
    phone: z.string().optional(),
})

type FormData = z.infer<typeof schema>

export default function MeusDadosPage() {
    const { data: session } = useSession()
    const [success, setSuccess] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(schema),
    })

    // Set default values when session loads
    useEffect(() => {
        if (session?.user) {
            reset({
                name: session.user.name || "",
                email: session.user.email || "",
                phone: (session.user as any).phone || "",
            })
        }
    }, [session, reset])

    async function onSubmit(data: FormData) {
        setIsSubmitting(true)
        setSuccess(false)

        // In a real app we would call a server action here to update the user in DB
        // e.g. await updateProfileAction(data)

        setTimeout(() => {
            setIsSubmitting(false)
            setSuccess(true)
        }, 1500)
    }

    return (
        <div className="space-y-6 max-w-3xl">
            <h1 className="text-2xl font-bold tracking-tight text-slate-800 mb-8 flex items-center gap-2">
                <User className="w-6 h-6 text-emerald-600" /> Meus Dados
            </h1>

            <div className="bg-white p-8 rounded-2xl shadow-sm border">
                <h2 className="text-lg font-bold text-slate-800 mb-6 border-b pb-4">Informações Pessoais</h2>

                {success && (
                    <div className="mb-6 p-4 bg-emerald-50 text-emerald-700 rounded-lg border border-emerald-200 text-sm font-medium">
                        Seus dados foram atualizados com sucesso!
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="text-sm font-medium text-slate-700">Nome Completo</label>
                            <Input {...register("name")} error={errors.name?.message} className="mt-1" />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-slate-700">Telefone / Celular</label>
                            <Input {...register("phone")} error={errors.phone?.message} className="mt-1" />
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700">Email (Não editável)</label>
                        <Input {...register("email")} disabled className="mt-1 bg-slate-50 text-slate-500" />
                        <p className="text-xs text-slate-500 mt-1">Para alterar o email, entre em contato com o suporte.</p>
                    </div>

                    <div className="pt-4 flex justify-end">
                        <Button type="submit" disabled={isSubmitting} className="gap-2">
                            <Save className="w-4 h-4" /> {isSubmitting ? "Salvando..." : "Salvar Alterações"}
                        </Button>
                    </div>
                </form>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border mt-8">
                <h2 className="text-lg font-bold text-slate-800 mb-6 border-b pb-4 flex items-center gap-2">
                    <Lock className="w-5 h-5 text-slate-400" /> Segurança e Senha
                </h2>

                <p className="text-sm text-slate-600 mb-4">
                    Deseja alterar sua senha de acesso? Recomendamos o uso de senhas fortes com números e caracteres especiais.
                </p>

                <form className="space-y-4 max-w-sm">
                    <div>
                        <label className="text-sm font-medium text-slate-700">Senha Atual</label>
                        <Input type="password" placeholder="••••••••" className="mt-1" />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-slate-700">Nova Senha</label>
                        <Input type="password" placeholder="••••••••" className="mt-1" />
                    </div>
                    <Button type="button" variant="outline" className="w-full">
                        Atualizar Senha
                    </Button>
                </form>
            </div>
        </div>
    )
}

"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { registerClientAction } from "@/actions/auth"
import { useRouter } from "next/navigation"

const registerSchema = z.object({
    name: z.string().min(2, "Nome curto demais"),
    email: z.string().email("Email inválido"),
    phone: z.string().min(10, "Telefone inválido"),
    password: z.string().min(6, "No mínimo 6 caracteres"),
    confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
})

type RegisterForm = z.infer<typeof registerSchema>

export default function RegisterPage() {
    const router = useRouter()
    const [error, setError] = useState<string | null>(null)

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterForm>({
        resolver: zodResolver(registerSchema)
    })

    async function onSubmit(data: RegisterForm) {
        setError(null)
        const formData = new FormData()
        formData.append("name", data.name)
        formData.append("email", data.email)
        formData.append("phone", data.phone)
        formData.append("password", data.password)
        formData.append("confirmPassword", data.confirmPassword)

        // Server action
        const res = await registerClientAction(null, formData)

        if (res?.error) {
            setError(res.error)
        } else if (res?.success) {
            // redirect to login with success msg
            router.push("/login?registered=true")
        }
    }

    return (
        <div className="space-y-6">
            <div className="space-y-2 text-center">
                <h2 className="text-2xl font-bold text-gray-900">Crie sua conta</h2>
                <p className="text-gray-500 text-sm">Preencha seus dados para se cadastrar</p>
            </div>

            {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm text-center">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                    <label className="text-sm font-medium text-gray-700">Nome Completo</label>
                    <Input
                        placeholder="João da Silva"
                        {...register("name")}
                        error={errors.name?.message}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm font-medium text-gray-700">Email</label>
                        <Input
                            type="email"
                            placeholder="seu@email.com"
                            {...register("email")}
                            error={errors.email?.message}
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-700">Celular</label>
                        <Input
                            placeholder="(11) 99999-9999"
                            {...register("phone")}
                            error={errors.phone?.message}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm font-medium text-gray-700">Senha</label>
                        <Input
                            type="password"
                            placeholder="••••••••"
                            {...register("password")}
                            error={errors.password?.message}
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-700">Confirmar Senha</label>
                        <Input
                            type="password"
                            placeholder="••••••••"
                            {...register("confirmPassword")}
                            error={errors.confirmPassword?.message}
                        />
                    </div>
                </div>

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Cadastrando..." : "Cadastrar"}
                </Button>
            </form>

            <div className="text-center text-sm">
                Já tem uma conta?{" "}
                <Link href="/login" className="text-emerald-600 font-semibold hover:underline">
                    Faça login
                </Link>
            </div>
        </div>
    )
}

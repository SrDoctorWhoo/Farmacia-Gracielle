"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { loginAction } from "@/actions/auth"
import { useRouter } from "next/navigation"

const loginSchema = z.object({
    email: z.string().email("Email inválido"),
    password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
})

type LoginForm = z.infer<typeof loginSchema>

export default function LoginPage() {
    const router = useRouter()
    const [error, setError] = useState<string | null>(null)

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginForm>({
        resolver: zodResolver(loginSchema)
    })

    async function onSubmit(data: LoginForm) {
        setError(null)
        const formData = new FormData()
        formData.append("email", data.email)
        formData.append("password", data.password)

        // Server action
        const res = await loginAction(null, formData)

        if (res?.error) {
            setError(res.error)
        } else {
            router.push("/minha-conta")
            router.refresh()
        }
    }

    return (
        <div className="space-y-6">
            <div className="space-y-2 text-center">
                <h2 className="text-2xl font-bold text-gray-900">Acesse sua conta</h2>
                <p className="text-gray-500 text-sm">Digite seu email e senha para entrar</p>
            </div>

            {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm text-center">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                    <label className="text-sm font-medium text-gray-700">Email</label>
                    <Input
                        type="email"
                        placeholder="seu@email.com.br"
                        {...register("email")}
                        error={errors.email?.message}
                    />
                </div>

                <div>
                    <div className="flex items-center justify-between">
                        <label className="text-sm font-medium text-gray-700">Senha</label>
                        <Link href="/" className="text-xs text-emerald-600 hover:underline">
                            Esqueceu a senha?
                        </Link>
                    </div>
                    <Input
                        type="password"
                        placeholder="••••••••"
                        {...register("password")}
                        error={errors.password?.message}
                    />
                </div>

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Entrando..." : "Entrar"}
                </Button>
            </form>

            <div className="text-center text-sm">
                Não tem uma conta?{" "}
                <Link href="/cadastro" className="text-emerald-600 font-semibold hover:underline">
                    Cadastre-se
                </Link>
            </div>
        </div>
    )
}

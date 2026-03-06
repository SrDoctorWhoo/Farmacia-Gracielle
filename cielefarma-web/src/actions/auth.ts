"use server"

import { signIn, signOut } from "@/auth"
import { AuthError } from "next-auth"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

const loginSchema = z.object({
    email: z.string().email({ message: "Email inválido" }),
    password: z.string().min(6, { message: "Senha inválida" }),
})

export async function loginAction(
    prevState: any,
    formData: FormData
) {
    try {
        const data = Object.fromEntries(formData.entries())
        const parsed = loginSchema.safeParse(data)

        if (!parsed.success) {
            return { error: "Campos inválidos. Verifique suas credenciais." }
        }

        await signIn("credentials", {
            email: parsed.data.email,
            password: parsed.data.password,
            redirect: false,
        })

        return { success: true }
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case "CredentialsSignin":
                    return { error: "Email ou senha incorretos." }
                default:
                    return { error: "Erro ao fazer login." }
            }
        }
        throw error // Important for Next.js redirect to work properly if redirect: true was used
    }
}

const registerSchema = z.object({
    name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
    email: z.string().email("Email inválido"),
    phone: z.string().min(10, "Telefone inválido"),
    password: z.string().min(6, "Senha muito curta"),
    confirmPassword: z.string().min(6, "Senha muito curta"),
}).refine(data => data.password === data.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
})

export async function registerClientAction(
    prevState: any,
    formData: FormData
) {
    try {
        const data = Object.fromEntries(formData.entries())
        const parsed = registerSchema.safeParse(data)

        if (!parsed.success) {
            return {
                error: "Verifique os campos obrigatórios.",
                fields: parsed.error.flatten().fieldErrors
            }
        }

        const { email, password, name, phone } = parsed.data

        const existingUser = await prisma.user.findUnique({ where: { email } })
        if (existingUser) {
            return { error: "Email já está cadastrado." }
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        await prisma.user.create({
            data: {
                email,
                name,
                phone,
                password: hashedPassword,
                role: "CLIENT",
            }
        })

        return { success: true }
    } catch (error) {
        console.error("Register Error:", error)
        return { error: "Erro interno ao cadastrar usuário." }
    }
}

export async function logoutAction() {
    await signOut({ redirectTo: "/login" })
}

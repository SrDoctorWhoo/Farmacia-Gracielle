"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import fs from "fs"
import path from "path"
import { writeFile } from "fs/promises"

// --- CATEGORIES ---

const categorySchema = z.object({
    name: z.string().min(2, "Nome é obrigatório"),
    slug: z.string().min(2, "Slug é obrigatório"),
    description: z.string().optional(),
    active: z.boolean().default(true),
})

export async function createCategoryAction(formData: z.infer<typeof categorySchema>) {
    try {
        await prisma.category.create({
            data: {
                name: formData.name,
                slug: formData.slug,
                description: formData.description,
                active: formData.active,
            }
        })
        revalidatePath("/admin/categorias")
        return { success: true }
    } catch (error: any) {
        console.error("Error creating category:", error)
        return { success: false, error: error.message || "Erro ao criar categoria" }
    }
}

export async function updateCategoryAction(id: string, formData: z.infer<typeof categorySchema>) {
    try {
        await prisma.category.update({
            where: { id },
            data: {
                name: formData.name,
                slug: formData.slug,
                description: formData.description,
                active: formData.active,
            }
        })
        revalidatePath("/admin/categorias")
        return { success: true }
    } catch (error: any) {
        console.error("Error updating category:", error)
        return { success: false, error: error.message || "Erro ao atualizar categoria" }
    }
}

// --- PRODUCTS ---

const productSchema = z.object({
    name: z.string().min(3, "Nome obrigatório"),
    slug: z.string().min(3, "Slug obrigatório"),
    price: z.number().min(0.01, "Preço deve ser maior que zero"),
    promotionalPrice: z.number().nullable().optional(),
    stock: z.number().int().min(0, "Estoque não pode ser negativo"),
    categoryId: z.string().min(1, "Categoria é obrigatória"),
    shortDescription: z.string().max(200).optional(),
    description: z.string().optional(),
    active: z.boolean().default(true),
    image: z.string().optional(),
})

export async function createProductAction(data: z.infer<typeof productSchema>) {
    try {
        await prisma.product.create({
            data: {
                name: data.name,
                slug: data.slug,
                price: data.price,
                promotionalPrice: data.promotionalPrice,
                stock: data.stock,
                categoryId: data.categoryId,
                shortDescription: data.shortDescription,
                description: data.description,
                active: data.active,
                image: data.image,
            }
        })
        revalidatePath("/admin/produtos")
        return { success: true }
    } catch (error: any) {
        console.error("Error creating product:", error)
        return { success: false, error: error.message || "Erro ao criar produto" }
    }
}

export async function updateProductAction(id: string, data: z.infer<typeof productSchema>) {
    try {
        await prisma.product.update({
            where: { id },
            data: {
                name: data.name,
                slug: data.slug,
                price: data.price,
                promotionalPrice: data.promotionalPrice,
                stock: data.stock,
                categoryId: data.categoryId,
                shortDescription: data.shortDescription,
                description: data.description,
                active: data.active,
                image: data.image,
            }
        })
        revalidatePath("/admin/produtos")
        return { success: true }
    } catch (error: any) {
        console.error("Error updating product:", error)
        return { success: false, error: error.message || "Erro ao atualizar produto" }
    }
}

// --- BANNERS ---

const bannerSchema = z.object({
    title: z.string().optional(),
    subtitle: z.string().optional(),
    buttonText: z.string().optional(),
    buttonLink: z.string().optional(),
    order: z.number().int().default(0),
    active: z.boolean().default(true),
    image: z.string().min(1, "A imagem é obrigatória"),
})

export async function createBannerAction(data: z.infer<typeof bannerSchema>) {
    try {
        await prisma.banner.create({
            data: {
                title: data.title,
                subtitle: data.subtitle,
                buttonText: data.buttonText,
                buttonLink: data.buttonLink,
                order: data.order,
                active: data.active,
                image: data.image,
            }
        })
        revalidatePath("/admin/banners")
        return { success: true }
    } catch (error: any) {
        console.error("Error creating banner:", error)
        return { success: false, error: error.message || "Erro ao criar banner" }
    }
}

export async function updateBannerAction(id: string, data: z.infer<typeof bannerSchema>) {
    try {
        await prisma.banner.update({
            where: { id },
            data: {
                title: data.title,
                subtitle: data.subtitle,
                buttonText: data.buttonText,
                buttonLink: data.buttonLink,
                order: data.order,
                active: data.active,
                image: data.image,
            }
        })
        revalidatePath("/admin/banners")
        return { success: true }
    } catch (error: any) {
        console.error("Error updating banner:", error)
        return { success: false, error: error.message || "Erro ao atualizar banner" }
    }
}

// --- FILE UPLOAD ---

export async function uploadFileAction(formData: FormData) {
    try {
        const file = formData.get("file") as File
        if (!file) throw new Error("Arquivo não encontrado")

        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)

        // Create a unique filename
        const filename = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`
        const uploadPath = path.join(process.cwd(), "public", "uploads", filename)

        await writeFile(uploadPath, buffer)

        return { success: true, url: `/uploads/${filename}` }
    } catch (error: any) {
        console.error("Upload error:", error)
        return { success: false, error: error.message || "Erro no upload" }
    }
}

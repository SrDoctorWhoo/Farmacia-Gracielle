"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { ChevronLeft, Save, Image as ImageIcon, Loader2 } from "lucide-react"
import { createProductAction, updateProductAction, uploadFileAction } from "@/actions/admin"
import { useRouter } from "next/navigation"

const schema = z.object({
    name: z.string().min(3, "Nome obrigatório"),
    slug: z.string().min(3, "Slug obrigatório"),
    price: z.string().min(1, "Preço obrigatório"),
    promotionalPrice: z.string().optional(),
    stock: z.string().min(1, "Estoque obrigatório"),
    categoryId: z.string().min(1, "Selecione uma categoria"),
    shortDescription: z.string().max(200).optional(),
    description: z.string().optional(),
    active: z.boolean().default(true),
    image: z.string().optional(),
})

type ProductFormValues = z.infer<typeof schema>

interface ProductFormProps {
    categories: { id: string; name: string }[]
    initialData?: any
    isEdit?: boolean
}

export default function ProductForm({ categories, initialData, isEdit }: ProductFormProps) {
    const router = useRouter()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [imagePreview, setImagePreview] = useState<string | null>(initialData?.image || null)
    const [isUploading, setIsUploading] = useState(false)
    const [error, setError] = useState("")

    const { register, handleSubmit, formState: { errors }, setValue } = useForm<any>({
        resolver: zodResolver(schema),
        defaultValues: initialData ? {
            ...initialData,
            price: initialData.price.toString().replace('.', ','),
            promotionalPrice: initialData.promotionalPrice ? initialData.promotionalPrice.toString().replace('.', ',') : "",
            stock: initialData.stock.toString()
        } : { active: true, stock: "10" }
    })

    async function onSubmit(data: ProductFormValues) {
        setIsSubmitting(true)
        setError("")

        try {
            // Transform types for the action
            const payload = {
                ...data,
                price: parseFloat(data.price.replace(',', '.')),
                promotionalPrice: data.promotionalPrice ? parseFloat(data.promotionalPrice.replace(',', '.')) : null,
                stock: parseInt(data.stock, 10),
            }

            const result = isEdit
                ? await updateProductAction(initialData.id, payload)
                : await createProductAction(payload)

            if (result.success) {
                router.push("/admin/produtos")
                router.refresh()
            } else {
                setError(result.error || "Erro ao salvar produto")
            }
        } catch (err: any) {
            setError("Ocorreu um erro inesperado ao salvar.")
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const name = e.target.value
        setValue("name", name)
        const slug = name
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)+/g, "")
        setValue("slug", slug, { shouldValidate: true })
    }

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0]
            setImagePreview(URL.createObjectURL(file))
            setIsUploading(true)

            try {
                const formData = new FormData()
                formData.append("file", file)

                const result = await uploadFileAction(formData)

                if (result.success && result.url) {
                    setValue("image", result.url)
                } else {
                    alert("Erro ao enviar imagem: " + (result.error || "Erro desconhecido"))
                }
            } catch (err) {
                alert("Erro ao enviar imagem.")
            } finally {
                setIsUploading(false)
            }
        }
    }

    return (
        <div className="space-y-6 max-w-5xl">
            <Link href="/admin/produtos" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-emerald-600 mb-2">
                <ChevronLeft className="w-4 h-4 mr-1" /> Voltar para Produtos
            </Link>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-800">
                        {isEdit ? "Editar Produto" : "Novo Produto"}
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        {isEdit ? "Atualize as informações do medicamento ou dermocosmético." : "Cadastre um novo medicamento ou dermocosmético no catálogo."}
                    </p>
                </div>
            </div>

            {error && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="grid md:grid-cols-3 gap-6">

                {/* Main Column */}
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white rounded-xl shadow-sm border p-6 space-y-6">
                        <h2 className="text-lg font-bold text-slate-800 border-b pb-4">Informações Básicas</h2>

                        <div>
                            <label className="text-sm font-medium text-slate-700">Nome do Produto *</label>
                            <Input {...register("name")} onChange={handleNameChange} placeholder="Ex: Vitamina C 1G" error={(errors.name as any)?.message} className="mt-1" />
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium text-slate-700">Slug (URL amigável) *</label>
                                <Input {...register("slug")} placeholder="vitamina-c-1g" error={(errors.slug as any)?.message} className="mt-1" />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-700">Categoria *</label>
                                <select
                                    {...register("categoryId")}
                                    className="flex h-9 w-full rounded-md border border-slate-200 bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-500 mt-1"
                                >
                                    <option value="">Selecione...</option>
                                    {categories.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                                {errors.categoryId && <p className="text-red-500 text-xs mt-1">{(errors.categoryId as any).message}</p>}
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-slate-700">Descrição Curta</label>
                            <textarea
                                {...register("shortDescription")}
                                className="w-full mt-1 border border-slate-300 rounded-md shadow-sm focus:border-emerald-500 py-2 px-3 text-sm focus:ring-emerald-500"
                                rows={2}
                                placeholder="Resumo que aparece no catálogo."
                            />
                            {errors.shortDescription && <p className="text-red-500 mb-2 text-xs">{(errors.shortDescription as any).message}</p>}
                        </div>

                        <div>
                            <label className="text-sm font-medium text-slate-700">Descrição Completa</label>
                            <textarea
                                {...register("description")}
                                className="w-full mt-1 border border-slate-300 rounded-md shadow-sm focus:border-emerald-500 py-2 px-3 text-sm focus:ring-emerald-500"
                                rows={6}
                                placeholder="Detalhes completos sobre como usar, composição, etc."
                            />
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border p-6 space-y-6">
                        <h2 className="text-lg font-bold text-slate-800 border-b pb-4">Preço e Estoque</h2>

                        <div className="grid sm:grid-cols-3 gap-4">
                            <div>
                                <label className="text-sm font-medium text-slate-700">Preço Regular (R$) *</label>
                                <Input {...register("price")} placeholder="0,00" error={(errors.price as any)?.message} className="mt-1" />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-700">Preço Promocional</label>
                                <Input {...register("promotionalPrice")} placeholder="0,00" className="mt-1" />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-700">Qtd em Estoque *</label>
                                <Input type="number" {...register("stock")} error={(errors.stock as any)?.message} className="mt-1" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Column */}
                <div className="space-y-6">
                    <div className="bg-white rounded-xl shadow-sm border p-6 sticky top-24">
                        <h2 className="text-lg font-bold text-slate-800 border-b pb-4 mb-4">Mídia</h2>

                        <div className="mb-4">
                            <label className="text-sm font-medium text-slate-700 block mb-2">Imagem Principal</label>
                            <label className={`border-2 border-dashed border-slate-200 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition cursor-pointer relative ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}>
                                {imagePreview ? (
                                    <img src={imagePreview} alt="Preview" className="w-full object-contain h-32" />
                                ) : (
                                    <>
                                        <ImageIcon className="w-10 h-10 text-slate-300 mb-2" />
                                        <span className="text-xs font-semibold text-emerald-600 block">Fazer Upload</span>
                                        <span className="text-xs text-slate-500">JPG, PNG (Máx 2MB)</span>
                                    </>
                                )}

                                {isUploading && (
                                    <div className="absolute inset-0 flex items-center justify-center bg-white/60">
                                        <Loader2 className="w-6 h-6 text-emerald-600 animate-spin" />
                                    </div>
                                )}

                                <input
                                    type="file"
                                    className="hidden"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    disabled={isUploading}
                                />
                            </label>
                        </div>

                        <div className="pb-4 border-b mb-4">
                            <label className="text-sm font-medium text-slate-700 block mb-2">Status do Produto</label>
                            <div className="flex items-center gap-2">
                                <input type="checkbox" id="active" {...register("active")} className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500" />
                                <label htmlFor="active" className="text-sm text-slate-700 font-medium cursor-pointer">Produto Ativo na Loja</label>
                            </div>
                        </div>

                        <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 gap-2 font-bold" disabled={isSubmitting}>
                            <Save className="w-4 h-4" /> {isSubmitting ? "Salvando..." : "Salvar Produto"}
                        </Button>
                    </div>
                </div>

            </form>
        </div>
    )
}

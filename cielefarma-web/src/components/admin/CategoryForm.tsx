"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { useRouter } from "next/navigation"
import { ChevronLeft, Save } from "lucide-react"
import { createCategoryAction, updateCategoryAction } from "@/actions/admin"

const schema = z.object({
    name: z.string().min(2, "Nome é obrigatório"),
    slug: z.string().min(2, "Slug é obrigatório"),
    description: z.string().optional().nullable(),
    active: z.boolean().default(true),
})

type CategoryFormValues = z.infer<typeof schema>

interface CategoryFormProps {
    initialData?: any
    isEdit?: boolean
}

export default function CategoryForm({ initialData, isEdit }: CategoryFormProps) {
    const router = useRouter()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState("")

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        watch
    } = useForm<any>({
        resolver: zodResolver(schema),
        defaultValues: initialData ? {
            name: initialData.name,
            slug: initialData.slug,
            description: initialData.description || "",
            active: initialData.active
        } : {
            active: true,
            name: "",
            slug: "",
            description: ""
        }
    })

    const isActive = watch("active")

    // Generate slug from name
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

    const onSubmit = async (data: CategoryFormValues) => {
        setIsSubmitting(true)
        setError("")

        try {
            const result = isEdit
                ? await updateCategoryAction(initialData.id, data)
                : await createCategoryAction(data)

            if (result.success) {
                router.push("/admin/categorias")
                router.refresh()
            } else {
                setError(result.error || `Erro ao ${isEdit ? 'atualizar' : 'criar'} categoria`)
            }
        } catch (err: any) {
            setError("Ocorreu um erro inesperado")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="space-y-6 max-w-4xl">
            <div className="flex items-center gap-4">
                <Button
                    variant="outline"
                    size="icon"
                    onClick={() => router.back()}
                    className="h-10 w-10 shrink-0"
                >
                    <ChevronLeft className="h-5 w-5" />
                </Button>
                <h1 className="text-2xl font-bold tracking-tight text-slate-800">
                    {isEdit ? "Editar Categoria" : "Nova Categoria"}
                </h1>
            </div>

            <div className="bg-white rounded-xl shadow-sm border p-6">
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="name">Nome da Categoria <span className="text-red-500">*</span></Label>
                            <Input
                                id="name"
                                {...register("name")}
                                onChange={handleNameChange}
                                placeholder="Ex: Dermocosméticos"
                            />
                            {errors.name && <p className="text-sm text-red-500">{(errors.name as any).message}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="slug">Slug (URL) <span className="text-red-500">*</span></Label>
                            <Input
                                id="slug"
                                {...register("slug")}
                                placeholder="ex: dermocosmeticos"
                                className="bg-slate-50"
                            />
                            {errors.slug && <p className="text-sm text-red-500">{(errors.slug as any).message}</p>}
                            <p className="text-xs text-slate-500">O slug é gerado automaticamente, mas pode ser editado.</p>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">Descrição</Label>
                        <Textarea
                            id="description"
                            {...register("description")}
                            placeholder="Breve descrição sobre a categoria..."
                            className="min-h-[100px]"
                        />
                        {errors.description && <p className="text-sm text-red-500">{(errors.description as any).message}</p>}
                    </div>

                    <div className="flex items-center space-x-3 bg-slate-50 p-4 rounded-lg border">
                        <Switch
                            id="active"
                            checked={isActive}
                            onCheckedChange={(checked) => setValue("active", checked)}
                        />
                        <Label htmlFor="active" className="font-medium cursor-pointer">
                            Categoria Ativa
                        </Label>
                    </div>

                    <div className="flex justify-end pt-4 border-t">
                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white min-w-[150px]"
                        >
                            {isSubmitting ? (
                                "Salvando..."
                            ) : (
                                <>
                                    <Save className="w-5 h-5 mr-2" />
                                    {isEdit ? "Salvar Alterações" : "Salvar Categoria"}
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}

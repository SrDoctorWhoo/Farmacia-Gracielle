"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useRouter } from "next/navigation"
import { ChevronLeft, Save, UploadCloud, Loader2 } from "lucide-react"
import { createBannerAction, updateBannerAction, uploadFileAction } from "@/actions/admin"

const schema = z.object({
    title: z.string().optional().nullable(),
    subtitle: z.string().optional().nullable(),
    buttonText: z.string().optional().nullable(),
    buttonLink: z.string().optional().nullable(),
    order: z.string().default("0"),
    active: z.boolean().default(true),
    image: z.string().min(1, "A imagem é obrigatória"),
})

type BannerFormValues = z.infer<typeof schema>

interface BannerFormProps {
    initialData?: any
    isEdit?: boolean
}

export default function BannerForm({ initialData, isEdit }: BannerFormProps) {
    const router = useRouter()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isUploading, setIsUploading] = useState(false)
    const [error, setError] = useState("")
    const [previewImage, setPreviewImage] = useState<string | null>(initialData?.image || null)

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        watch
    } = useForm<any>({
        resolver: zodResolver(schema),
        defaultValues: initialData ? {
            ...initialData,
            order: initialData.order.toString()
        } : {
            active: true,
            order: "0",
            image: ""
        }
    })

    const isActive = watch("active")

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setPreviewImage(URL.createObjectURL(file))
            setIsUploading(true)
            setError("")

            try {
                const formData = new FormData()
                formData.append("file", file)

                const result = await uploadFileAction(formData)

                if (result.success && result.url) {
                    setValue("image", result.url, { shouldValidate: true })
                } else {
                    setError("Erro ao enviar imagem: " + (result.error || "Erro desconhecido"))
                }
            } catch (err: any) {
                setError("Ocorreu um erro ao enviar a imagem.")
            } finally {
                setIsUploading(false)
            }
        }
    }

    const onSubmit = async (data: BannerFormValues) => {
        setIsSubmitting(true)
        setError("")

        try {
            const payload = {
                ...data,
                order: parseInt(data.order, 10)
            }

            const result = isEdit
                ? await updateBannerAction(initialData.id, payload)
                : await createBannerAction(payload)

            if (result.success) {
                router.push("/admin/banners")
                router.refresh()
            } else {
                setError(result.error || `Erro ao ${isEdit ? 'atualizar' : 'criar'} banner`)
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
                    {isEdit ? "Editar Banner" : "Novo Banner"}
                </h1>
            </div>

            <div className="bg-white rounded-xl shadow-sm border p-6">
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                    <div className="space-y-4">
                        <Label className="text-base font-semibold text-slate-800">Capa do Banner <span className="text-red-500">*</span></Label>
                        <p className="text-sm text-slate-500">Recomendado: 1920x600px, máx 2MB. Formatos JPG, PNG ou WebP.</p>

                        <div className={`w-full h-64 border-2 border-dashed border-slate-300 rounded-xl overflow-hidden relative group hover:border-emerald-500 transition-colors bg-slate-50 flex flex-col items-center justify-center ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}>

                            {previewImage ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                            ) : (
                                <div className="text-center p-6 flex flex-col items-center">
                                    <div className="w-16 h-16 bg-white border rounded-full flex items-center justify-center text-emerald-600 mb-4 shadow-sm group-hover:scale-110 transition-transform">
                                        <UploadCloud className="w-8 h-8" />
                                    </div>
                                    <p className="font-semibold text-slate-700">Clique para fazer upload</p>
                                    <p className="text-sm text-slate-500 mt-1">ou arraste a imagem até aqui</p>
                                </div>
                            )}

                            {isUploading && (
                                <div className="absolute inset-0 flex items-center justify-center bg-white/60">
                                    <Loader2 className="w-10 h-10 text-emerald-600 animate-spin" />
                                </div>
                            )}

                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                disabled={isUploading}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                        </div>
                        {errors.image && <p className="text-sm text-red-500">{(errors.image as any).message}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t">
                        <div className="space-y-2">
                            <Label htmlFor="title">Título Principal (Opcional)</Label>
                            <Input
                                id="title"
                                {...register("title")}
                                placeholder="Ex: Oferta de Verão"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="subtitle">Subtítulo (Opcional)</Label>
                            <Input
                                id="subtitle"
                                {...register("subtitle")}
                                placeholder="Ex: Até 50% OFF em Protetores Solares"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="buttonText">Texto do Botão (Opcional)</Label>
                            <Input
                                id="buttonText"
                                {...register("buttonText")}
                                placeholder="Ex: Aproveitar Ofertas"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="buttonLink">Link do Botão (Opcional)</Label>
                            <Input
                                id="buttonLink"
                                {...register("buttonLink")}
                                placeholder="Ex: /produtos?categoria=dermocosmeticos"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="order">Ordem de Exibição</Label>
                            <Input
                                id="order"
                                type="number"
                                {...register("order")}
                                placeholder="0"
                                className="w-32"
                            />
                            <p className="text-xs text-slate-500">Menores números aparecem primeiro no carrossel.</p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-3 bg-slate-50 p-4 rounded-lg border">
                        <Switch
                            id="active"
                            checked={isActive}
                            onCheckedChange={(checked) => setValue("active", checked)}
                        />
                        <Label htmlFor="active" className="font-medium cursor-pointer">
                            Banner Ativo e Visível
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
                                    {isEdit ? "Salvar Alterações" : "Salvar Banner"}
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}

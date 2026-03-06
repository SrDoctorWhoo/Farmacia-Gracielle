import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Plus, Edit, Trash2, Image as ImageIcon, GripVertical } from "lucide-react"
import Image from "next/image"

export default async function AdminBannersPage() {
    const banners = await prisma.banner.findMany({
        orderBy: { order: 'asc' }
    })

    return (
        <div className="space-y-6 max-w-5xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold tracking-tight text-slate-800">Banners da Home</h1>
                <Link href="/admin/banners/novo">
                    <Button className="font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all h-10 px-5">
                        <Plus className="w-5 h-5 mr-2" />
                        Novo Banner
                    </Button>
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                {/* Helper Note component */}
                <div className="p-4 border-b bg-amber-50/50 flex items-center justify-between text-amber-800 text-sm">
                    <p>
                        Os banners ativos serão exibidos no carrossel da página inicial. A ordem de exibição é definida abaixo.
                    </p>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-600">
                        <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b">
                            <tr>
                                <th className="px-6 py-4 font-semibold w-16 text-center">Ordem</th>
                                <th className="px-6 py-4 font-semibold w-32">Imagem</th>
                                <th className="px-6 py-4 font-semibold">Conteúdo</th>
                                <th className="px-6 py-4 font-semibold text-center">Status</th>
                                <th className="px-6 py-4 font-semibold text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {banners.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                                        Nenhum banner cadastrado ainda.
                                    </td>
                                </tr>
                            ) : banners.map((banner) => (
                                <tr key={banner.id} className="hover:bg-slate-50 transition-colors group">
                                    <td className="px-6 py-4 text-center">
                                        <div className="flex items-center justify-center text-slate-400 gap-1 cursor-grab active:cursor-grabbing">
                                            <GripVertical className="w-4 h-4" />
                                            <span className="font-bold text-slate-600">{banner.order}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="relative h-16 w-24 bg-slate-100 rounded-md overflow-hidden border">
                                            {banner.image ? (
                                                <Image src={banner.image} alt={banner.title || "Banner"} fill className="object-cover" />
                                            ) : (
                                                <div className="flex h-full items-center justify-center text-slate-300">
                                                    <ImageIcon className="w-6 h-6" />
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="space-y-1">
                                            <p className="font-semibold text-slate-800">{banner.title || <span className="text-slate-400 italic">Sem título</span>}</p>
                                            {banner.subtitle && <p className="text-xs text-slate-500 line-clamp-1">{banner.subtitle}</p>}
                                            {(banner.buttonText || banner.buttonLink) && (
                                                <p className="text-xs text-blue-600 truncate mt-1">
                                                    ↳ Botão: {banner.buttonText || "Clique Aqui"} → {banner.buttonLink || "#"}
                                                </p>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        {banner.active ? (
                                            <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-full border border-emerald-200">Visível</span>
                                        ) : (
                                            <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full border border-slate-200">Oculto</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 flex items-center justify-end gap-2 h-full py-auto">
                                        <Link href={`/admin/banners/${banner.id}/editar`}>
                                            <button className="h-8 w-8 rounded-md bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-blue-100 hover:text-blue-600 transition-colors" title="Editar">
                                                <Edit className="w-4 h-4" />
                                            </button>
                                        </Link>
                                        <button className="h-8 w-8 rounded-md bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-red-100 hover:text-red-600 transition-colors" title="Excluir">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

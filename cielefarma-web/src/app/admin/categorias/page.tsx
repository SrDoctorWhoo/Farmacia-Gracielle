import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Search, Plus, Edit, Trash2 } from "lucide-react"

export default async function AdminCategoriasPage({
    searchParams
}: {
    searchParams: Promise<{ q?: string }>
}) {
    const { q } = await searchParams
    const query = q || ""

    const categories = await prisma.category.findMany({
        where: {
            name: { contains: q, mode: 'insensitive' }
        },
        orderBy: { name: 'asc' },
        include: {
            _count: {
                select: { products: true }
            }
        }
    })

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold tracking-tight text-slate-800">Categorias</h1>
                <Link href="/admin/categorias/nova">
                    <Button className="font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all h-10 px-5">
                        <Plus className="w-5 h-5 mr-2" />
                        Nova Categoria
                    </Button>
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                {/* Toolbar */}
                <div className="p-4 border-b bg-slate-50/50 flex flex-col sm:flex-row gap-4 justify-between items-center">
                    <div className="relative w-full sm:w-96">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-4 w-4 text-slate-400" />
                        </div>
                        <form action="/admin/categorias">
                            <input
                                type="text"
                                name="q"
                                defaultValue={q}
                                placeholder="Buscar categoria..."
                                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-700 placeholder:font-normal"
                            />
                        </form>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-600">
                        <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Nome</th>
                                <th className="px-6 py-4 font-semibold">Slug</th>
                                <th className="px-6 py-4 font-semibold text-center">Produtos Relacionados</th>
                                <th className="px-6 py-4 font-semibold text-center">Status</th>
                                <th className="px-6 py-4 font-semibold text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {categories.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                                        {q ? "Nenhuma categoria encontrada para esta busca." : "Nenhuma categoria cadastrada ainda."}
                                    </td>
                                </tr>
                            ) : categories.map((category) => (
                                <tr key={category.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-semibold text-slate-800">{category.name}</td>
                                    <td className="px-6 py-4 font-mono text-xs text-slate-500">{category.slug}</td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-blue-800 bg-blue-100 rounded-full">{category._count.products}</span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        {category.active ? (
                                            <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-full border border-emerald-200">Ativa</span>
                                        ) : (
                                            <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full border border-slate-200">Inativa</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 flex items-center justify-end gap-2">
                                        <Link href={`/admin/categorias/${category.id}/editar`}>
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

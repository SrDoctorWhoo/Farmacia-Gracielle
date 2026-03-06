import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Search, Plus, Edit, Trash2, Package } from "lucide-react"

export default async function AdminProdutosPage({
    searchParams
}: {
    searchParams: Promise<{ q?: string }>
}) {
    const { q } = await searchParams
    const query = q || ""

    const products = await prisma.product.findMany({
        where: {
            name: { contains: query, mode: "insensitive" }
        },
        include: {
            category: true,
        },
        orderBy: { createdAt: 'desc' }
    })

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold tracking-tight text-slate-800">Produtos</h1>
                <Link href="/admin/produtos/novo">
                    <Button className="font-semibold shadow-sm bg-emerald-600 hover:bg-emerald-700">
                        <Plus className="w-4 h-4 mr-2" /> Novo Produto
                    </Button>
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-sm border p-4 flex flex-col sm:flex-row justify-between gap-4 items-center">
                <form action="/admin/produtos" method="GET" className="relative w-full sm:w-80">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                        name="q"
                        defaultValue={query}
                        placeholder="Buscar por nome..."
                        className="pl-10 h-9 w-full rounded-md border text-sm px-3 focus:outline-emerald-500"
                    />
                </form>
                <div className="text-sm text-slate-500 font-medium whitespace-nowrap">
                    {products.length} produtos encontrados
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-600">
                        <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b">
                            <tr>
                                <th className="px-6 py-4 font-semibold w-16">Imagem</th>
                                <th className="px-6 py-4 font-semibold">Nome</th>
                                <th className="px-6 py-4 font-semibold">Categoria</th>
                                <th className="px-6 py-4 font-semibold text-right">Preço</th>
                                <th className="px-6 py-4 font-semibold text-center">Estoque</th>
                                <th className="px-6 py-4 font-semibold text-center">Status</th>
                                <th className="px-6 py-4 font-semibold text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {products.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                                        Nenhum produto encontrado.
                                    </td>
                                </tr>
                            ) : products.map((product) => (
                                <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-3">
                                        {product.image ? (
                                            <img src={product.image} alt={product.name} className="w-10 h-10 rounded-md object-contain border bg-white" />
                                        ) : (
                                            <div className="w-10 h-10 rounded-md border bg-slate-100 flex items-center justify-center text-slate-400">
                                                <Package className="w-5 h-5" />
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-6 py-3 font-medium text-slate-900">{product.name}</td>
                                    <td className="px-6 py-3">{product.category.name}</td>
                                    <td className="px-6 py-3 text-right whitespace-nowrap font-medium text-slate-700">
                                        R$ {(product.promotionalPrice || product.price).toString().replace('.', ',')}
                                    </td>
                                    <td className="px-6 py-3 text-center">
                                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${product.stock > 10 ? 'bg-emerald-100 text-emerald-700' : product.stock > 0 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                                            {product.stock}
                                        </span>
                                    </td>
                                    <td className="px-6 py-3 text-center">
                                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${product.active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                                            {product.active ? 'Ativo' : 'Inativo'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-3 flex items-center justify-end gap-2">
                                        <Link href={`/admin/produtos/${product.id}`}>
                                            <button className="h-8 w-8 rounded-md bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition-colors" title="Editar">
                                                <Edit className="w-4 h-4" />
                                            </button>
                                        </Link>
                                        <button className="h-8 w-8 rounded-md bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-100 transition-colors" title="Excluir">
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

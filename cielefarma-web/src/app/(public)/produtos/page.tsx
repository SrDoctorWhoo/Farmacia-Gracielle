import { prisma } from "@/lib/prisma"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Search, Filter, ShoppingCart, Loader } from "lucide-react"

export default async function ProdutosPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string; categoria?: string }>
}) {
    const { q, categoria } = await searchParams
    const query = q || ""
    const categorySlug = categoria || ""

    // Fetch products
    const products = await prisma.product.findMany({
        where: {
            active: true,
            name: { contains: query, mode: "insensitive" },
            ...(categorySlug ? { category: { slug: categorySlug } } : {}),
        },
        include: {
            category: true,
        },
        orderBy: { createdAt: 'desc' }
    })

    // Fetch categories for sidebar
    const categories = await prisma.category.findMany({
        where: { active: true }
    })

    return (
        <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="w-full md:w-64 shrink-0 space-y-6">
                <div className="bg-white p-4 rounded-xl border">
                    <h3 className="font-semibold mb-4 text-emerald-800 flex items-center gap-2">
                        <Filter className="w-4 h-4" /> Categorias
                    </h3>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <Link href="/produtos" className={`block py-1 hover:text-emerald-600 ${!categorySlug ? 'text-emerald-600 font-medium' : 'text-slate-600'}`}>
                                Todos os Produtos
                            </Link>
                        </li>
                        {categories.map((cat) => (
                            <li key={cat.id}>
                                <Link
                                    href={`/produtos?categoria=${cat.slug}`}
                                    className={`block py-1 hover:text-emerald-600 ${categorySlug === cat.slug ? 'text-emerald-600 font-medium' : 'text-slate-600'}`}
                                >
                                    {cat.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 space-y-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-xl border">
                    <h1 className="text-xl font-bold text-slate-800">
                        {categorySlug
                            ? categories.find(c => c.slug === categorySlug)?.name
                            : query ? `Resultados para "${query}"` : "Todos os Produtos"}
                    </h1>
                    <form className="flex w-full sm:w-auto relative" action="/produtos" method="GET">
                        {categorySlug && <input type="hidden" name="categoria" value={categorySlug} />}
                        <input
                            type="text"
                            name="q"
                            defaultValue={query}
                            placeholder="Buscar produto..."
                            className="w-full sm:w-64 h-10 px-4 pr-10 rounded-md border text-sm focus:outline-emerald-600"
                        />
                        <button type="submit" className="absolute right-3 top-2.5 text-slate-400">
                            <Search className="w-5 h-5" />
                        </button>
                    </form>
                </div>

                {products.length === 0 ? (
                    <div className="bg-white p-12 rounded-xl border text-center text-slate-500">
                        <Loader className="w-8 h-8 mx-auto mb-4 text-emerald-200 animate-spin" />
                        <p className="text-lg">Nenhum produto encontrado.</p>
                        <Link href="/produtos" className="text-emerald-600 hover:underline mt-2 inline-block">Limpar filtros</Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <div key={product.id} className="bg-white rounded-xl border overflow-hidden hover:shadow-lg transition-all group flex flex-col">
                                <Link href={`/produtos/${product.slug}`} className="block relative aspect-square bg-slate-50 p-4">
                                    {product.image ? (
                                        <img src={product.image} alt={product.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-slate-300">Sem Imagem</div>
                                    )}
                                    {product.promotionalPrice && (
                                        <div className="absolute top-2 right-2 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded">
                                            OFERTA
                                        </div>
                                    )}
                                </Link>
                                <div className="p-4 flex flex-col flex-1">
                                    <p className="text-xs text-muted-foreground mb-1">{product.category.name}</p>
                                    <Link href={`/produtos/${product.slug}`} className="font-semibold text-slate-800 line-clamp-2 hover:text-emerald-600 mb-2">
                                        {product.name}
                                    </Link>

                                    <div className="mt-auto pt-4">
                                        {product.promotionalPrice ? (
                                            <div>
                                                <span className="text-sm text-slate-400 line-through mr-2">R$ {product.price.toString()}</span>
                                                <span className="text-xl font-bold text-emerald-600">R$ {product.promotionalPrice.toString()}</span>
                                            </div>
                                        ) : (
                                            <div className="text-xl font-bold text-emerald-600">R$ {product.price.toString()}</div>
                                        )}

                                        <Button className="w-full mt-4 gap-2">
                                            <ShoppingCart className="w-4 h-4" /> Comprar
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { AddToCartButton } from "@/components/public/AddToCartButton"
import { ShoppingCart, CheckCircle, Truck, MessageCircle } from "lucide-react"

export default async function ProductDetailsPage({
    params
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const product = await prisma.product.findUnique({
        where: { slug },
        include: { category: true }
    })

    if (!product || !product.active) {
        notFound()
    }

    const price = product.promotionalPrice || product.price

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-12 mb-8">
                <div className="grid md:grid-cols-2 gap-12">

                    {/* Image Gallery */}
                    <div className="aspect-square bg-slate-50 rounded-xl border flex items-center justify-center p-8 relative">
                        {product.promotionalPrice && (
                            <div className="absolute top-4 right-4 bg-emerald-500 text-white text-sm font-bold px-3 py-1 rounded">
                                OFERTA
                            </div>
                        )}
                        {product.image ? (
                            <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                        ) : (
                            <div className="text-slate-300 flex flex-col items-center">
                                <ShoppingCart className="h-16 w-16 mb-2 opacity-50" />
                                <span>Imagem Indisponível</span>
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col">
                        <p className="text-emerald-600 font-medium mb-2 uppercase tracking-wider text-xs">{product.category.name}</p>
                        <h1 className="text-3xl font-bold text-slate-900 mb-4">{product.name}</h1>

                        <p className="text-slate-600 mb-6">{product.shortDescription || "Medicamento de qualidade garantida pela CIELEFARMA."}</p>

                        <div className="mb-6 pb-6 border-b">
                            {product.promotionalPrice && (
                                <p className="text-slate-400 line-through text-lg">De R$ {product.price.toString()}</p>
                            )}
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-extrabold text-emerald-600">
                                    R$ {price.toString()}
                                </span>
                                <span className="text-slate-500 text-sm">à vista</span>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <AddToCartButton
                                product={{
                                    id: product.id,
                                    name: product.name,
                                    price: Number(price),
                                    image: product.image
                                }}
                            />
                            <Button size="lg" variant="outline" className="flex-1 text-emerald-600 border-emerald-600 hover:bg-emerald-50">
                                <MessageCircle className="mr-2 h-5 w-5" /> Comprar por WhatsApp
                            </Button>
                        </div>

                        <div className="space-y-4 text-sm text-slate-600 bg-slate-50 p-4 rounded-lg">
                            <div className="flex items-center gap-3">
                                <CheckCircle className="h-5 w-5 text-emerald-500" />
                                <span>Produto original garantido</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Truck className="h-5 w-5 text-emerald-500" />
                                <span>Entrega rápida para todo o Brasil</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-12">
                <h2 className="text-2xl font-bold mb-6 text-slate-800">Descrição do Produto</h2>
                <div className="prose prose-emerald max-w-none text-slate-600">
                    <p>{product.description || "Nenhuma descrição detalhada disponível."}</p>
                </div>
            </div>
        </div>
    )
}

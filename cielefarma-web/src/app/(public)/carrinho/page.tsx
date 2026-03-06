"use client"

import { useCartStore } from "@/store/cartStore"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react"

export default function CarrinhoPage() {
    const { items, updateQuantity, removeItem, totalPrice } = useCartStore()

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
                <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mb-6">
                    <ShoppingBag className="h-12 w-12 text-emerald-300" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Seu carrinho está vazio</h2>
                <p className="text-slate-500 mb-8 max-w-md">
                    Explore nossos produtos e aproveite as melhores ofertas em medicamentos e dermocosméticos.
                </p>
                <Link href="/produtos">
                    <Button size="lg" className="font-bold">
                        Ver Produtos
                    </Button>
                </Link>
            </div>
        )
    }

    const subtotal = totalPrice()
    const shipping = subtotal > 199 ? 0 : 15.90
    const total = subtotal + shipping

    return (
        <div className="container mx-auto px-4 py-12 max-w-6xl">
            <h1 className="text-3xl font-bold text-slate-800 mb-8">Meu Carrinho</h1>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Lista de Itens */}
                <div className="lg:w-2/3 bg-white rounded-2xl shadow-sm border p-6">
                    <div className="hidden md:grid grid-cols-12 text-sm font-semibold text-slate-500 mb-4 pb-4 border-b">
                        <div className="col-span-6">Produto</div>
                        <div className="col-span-3 text-center">Quantidade</div>
                        <div className="col-span-2 text-right">Subtotal</div>
                        <div className="col-span-1"></div>
                    </div>

                    <div className="space-y-6">
                        {items.map((item) => (
                            <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 py-4 border-b last:border-0 last:pb-0">
                                <div className="col-span-1 md:col-span-6 flex items-center gap-4">
                                    <div className="w-20 h-20 bg-slate-50 rounded-lg flex items-center justify-center border shrink-0">
                                        {item.imageUrl ? (
                                            <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-contain" />
                                        ) : (
                                            <ShoppingBag className="w-8 h-8 text-slate-300" />
                                        )}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-800 line-clamp-2">{item.name}</h3>
                                        <p className="text-emerald-600 font-bold mt-1">R$ {item.price.toFixed(2).replace('.', ',')}</p>
                                    </div>
                                </div>

                                <div className="col-span-1 md:col-span-3 flex items-center md:justify-center">
                                    <div className="flex items-center border rounded-md">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="px-3 py-1 hover:bg-slate-50 text-slate-500"
                                        >
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="px-3 py-1 hover:bg-slate-50 text-slate-500"
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                <div className="col-span-1 md:col-span-2 text-left md:text-right font-bold text-slate-800">
                                    R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                                </div>

                                <div className="col-span-1 text-right">
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Resumo */}
                <div className="lg:w-1/3">
                    <div className="bg-white rounded-2xl shadow-sm border p-6 sticky top-24">
                        <h2 className="text-xl font-bold text-slate-800 mb-6 border-b pb-4">Resumo do Pedido</h2>

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-slate-600">
                                <span>Subtotal</span>
                                <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                            </div>
                            <div className="flex justify-between text-slate-600">
                                <span>Frete Estimado</span>
                                {shipping === 0 ? (
                                    <span className="text-emerald-600 font-medium">Grátis</span>
                                ) : (
                                    <span>R$ {shipping.toFixed(2).replace('.', ',')}</span>
                                )}
                            </div>
                        </div>

                        <div className="border-t pt-4 mb-8">
                            <div className="flex justify-between items-end">
                                <span className="font-bold text-slate-800">Total</span>
                                <span className="text-3xl font-bold text-emerald-600">
                                    R$ {total.toFixed(2).replace('.', ',')}
                                </span>
                            </div>
                            <p className="text-xs text-slate-500 mt-1 text-right">em até 3x sem juros</p>
                        </div>

                        <Link href="/checkout">
                            <Button size="lg" className="w-full font-bold text-lg h-14">
                                Finalizar Compra <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>

                        <Link href="/produtos" className="block text-center text-sm text-emerald-600 font-medium mt-6 hover:underline">
                            Continuar Comprando
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

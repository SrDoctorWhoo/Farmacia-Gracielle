"use client"

import { useCartStore } from "@/store/cartStore"
import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"

export function AddToCartButton({
    product
}: {
    product: { id: string, name: string, price: number, image: string | null }
}) {
    const { addItem } = useCartStore()

    const handleAddToCart = () => {
        addItem({
            id: crypto.randomUUID(),
            productId: product.id,
            name: product.name,
            price: product.price,
            imageUrl: product.image || undefined,
            quantity: 1,
        })
        // Optional: show a toast here
        alert("Produto adicionado ao carrinho!")
    }

    return (
        <Button size="lg" className="flex-1 text-lg font-bold" onClick={handleAddToCart}>
            <ShoppingCart className="mr-2 h-5 w-5" /> Adicionar ao Carrinho
        </Button>
    )
}

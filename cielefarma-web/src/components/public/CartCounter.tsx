"use client"
import { useCartStore } from "@/store/cartStore"
import { useEffect, useState } from "react"

export function CartCounter() {
    const [mounted, setMounted] = useState(false)
    const totalItems = useCartStore((state) => state.totalItems())

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted || totalItems === 0) return null

    return (
        <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-emerald-600 text-[10px] font-bold text-white flex items-center justify-center">
            {totalItems}
        </span>
    )
}

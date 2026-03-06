import { prisma } from "@/lib/prisma"
import ProductForm from "@/components/admin/ProductForm"

export default async function NovoProdutoPage() {
    const categories = await prisma.category.findMany({
        select: {
            id: true,
            name: true
        },
        orderBy: {
            name: 'asc'
        }
    })

    return <ProductForm categories={categories} />
}

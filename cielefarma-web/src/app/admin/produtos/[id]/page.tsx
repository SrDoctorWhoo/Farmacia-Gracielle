import { prisma } from "@/lib/prisma"
import ProductForm from "@/components/admin/ProductForm"
import { notFound } from "next/navigation"

export default async function EditarProdutoPage({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const product = await prisma.product.findUnique({
        where: { id }
    })

    if (!product) {
        notFound()
    }

    const categories = await prisma.category.findMany({
        select: {
            id: true,
            name: true
        },
        orderBy: {
            name: 'asc'
        }
    })

    return (
        <ProductForm
            categories={categories}
            initialData={product}
            isEdit={true}
        />
    )
}

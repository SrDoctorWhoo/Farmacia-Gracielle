import { prisma } from "@/lib/prisma"
import BannerForm from "@/components/admin/BannerForm"
import { notFound } from "next/navigation"

export default async function AdminEditarBannerPage({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const banner = await prisma.banner.findUnique({
        where: { id }
    })

    if (!banner) {
        notFound()
    }

    return (
        <BannerForm
            initialData={banner}
            isEdit={true}
        />
    )
}

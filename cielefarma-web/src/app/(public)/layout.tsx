import type { Metadata } from "next"
import { Navbar } from "@/components/public/Navbar"
import { Footer } from "@/components/public/Footer"

export const metadata: Metadata = {
    title: {
        template: "%s | CIELEFARMA",
        default: "CIELEFARMA - A Sua Farmácia Online",
    },
    description: "Encontre medicamentos, vitaminas e dermocosméticos na CIELEFARMA. Qualidade e cuidado para sua saúde.",
}

export default function PublicLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 bg-muted/10">{children}</main>
            <Footer />
        </div>
    )
}

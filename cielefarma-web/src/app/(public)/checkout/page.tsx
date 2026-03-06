"use client"

import { useCartStore } from "@/store/cartStore"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ShieldCheck, Truck, CreditCard, ChevronRight } from "lucide-react"

const schema = z.object({
    name: z.string().min(3, "Nome obrigatório"),
    email: z.string().email("Email inválido"),
    phone: z.string().min(10, "Telefone inválido"),
    cpf: z.string().min(11, "CPF inválido"),
    zipCode: z.string().min(8, "CEP inválido"),
    street: z.string().min(3, "Rua obrigatória"),
    number: z.string().min(1, "Número obrigatório"),
    complement: z.string().optional(),
    district: z.string().min(2, "Bairro obrigatório"),
    city: z.string().min(2, "Cidade obrigatória"),
    state: z.string().min(2, "Estado obrigatório"),
    paymentMethod: z.enum(["CREDIT_CARD", "PIX", "BOLETO"]),
})

type CheckoutForm = z.infer<typeof schema>

export default function CheckoutPage() {
    const { items, totalPrice, clearCart } = useCartStore()
    const router = useRouter()
    const [isSubmitting, setIsSubmitting] = useState(false)

    const { register, handleSubmit, formState: { errors } } = useForm<CheckoutForm>({
        resolver: zodResolver(schema),
        defaultValues: {
            paymentMethod: "CREDIT_CARD"
        }
    })

    // Prevent accessing checkout with empty cart
    if (items.length === 0) {
        if (typeof window !== "undefined") {
            router.push("/carrinho")
        }
        return null
    }

    const subtotal = totalPrice()
    const shipping = subtotal > 199 ? 0 : 15.90
    const total = subtotal + shipping

    async function onSubmit(data: CheckoutForm) {
        setIsSubmitting(true)

        // Server action to create order could go here
        // Example: await createOrderAction({ ...data, items, total })

        setTimeout(() => {
            clearCart()
            setIsSubmitting(false)
            alert("Pedido realizado com sucesso!")
            router.push("/minha-conta/pedidos")
        }, 2000)
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl">
            <div className="flex items-center gap-2 text-sm text-slate-500 mb-8">
                <span className="cursor-pointer hover:text-emerald-600" onClick={() => router.push("/carrinho")}>Carrinho</span>
                <ChevronRight className="w-4 h-4" />
                <span className="font-semibold text-slate-800">Pagamento</span>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Form */}
                <div className="lg:w-2/3 space-y-8">
                    <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="space-y-8">

                        {/* Dados Pessoais */}
                        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                                <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm">1</span>
                                Dados Pessoais
                            </h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-slate-700">Nome Completo</label>
                                    <Input {...register("name")} error={errors.name?.message} />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-700">CPF</label>
                                    <Input placeholder="000.000.000-00" {...register("cpf")} error={errors.cpf?.message} />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-700">Email</label>
                                    <Input type="email" placeholder="seu@email.com" {...register("email")} error={errors.email?.message} />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-700">Celular</label>
                                    <Input placeholder="(11) 99999-9999" {...register("phone")} error={errors.phone?.message} />
                                </div>
                            </div>
                        </div>

                        {/* Entrega */}
                        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                                <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm">2</span>
                                Endereço de Entrega
                            </h2>
                            <div className="grid md:grid-cols-3 gap-4 mb-4">
                                <div className="col-span-1">
                                    <label className="text-sm font-medium text-slate-700">CEP</label>
                                    <Input placeholder="00000-000" {...register("zipCode")} error={errors.zipCode?.message} />
                                </div>
                                <div className="col-span-2">
                                    <label className="text-sm font-medium text-slate-700">Rua/Avenida</label>
                                    <Input {...register("street")} error={errors.street?.message} />
                                </div>
                            </div>
                            <div className="grid md:grid-cols-3 gap-4 mb-4">
                                <div>
                                    <label className="text-sm font-medium text-slate-700">Número</label>
                                    <Input {...register("number")} error={errors.number?.message} />
                                </div>
                                <div className="col-span-2">
                                    <label className="text-sm font-medium text-slate-700">Complemento (Ap, Bloco)</label>
                                    <Input {...register("complement")} />
                                </div>
                            </div>
                            <div className="grid md:grid-cols-3 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-slate-700">Bairro</label>
                                    <Input {...register("district")} error={errors.district?.message} />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-700">Cidade</label>
                                    <Input {...register("city")} error={errors.city?.message} />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-slate-700">Estado</label>
                                    <Input placeholder="SP" {...register("state")} error={errors.state?.message} />
                                </div>
                            </div>

                            <div className="mt-6 p-4 bg-slate-50 border rounded-lg flex items-start gap-3">
                                <Truck className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
                                <div>
                                    <p className="font-semibold text-slate-800">Frete Normal - {shipping === 0 ? "Grátis" : `R$ ${shipping.toFixed(2).replace('.', ',')}`}</p>
                                    <p className="text-sm text-slate-500">Entrega estimada em 2 a 5 dias úteis.</p>
                                </div>
                            </div>
                        </div>

                        {/* Pagamento */}
                        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                                <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm">3</span>
                                Forma de Pagamento
                            </h2>

                            <div className="grid sm:grid-cols-3 gap-4">
                                <label className="relative border rounded-lg p-4 cursor-pointer hover:border-emerald-600 focus-within:border-emerald-600 focus-within:ring-1 focus-within:ring-emerald-600 flex flex-col items-center justify-center text-center gap-2 bg-slate-50">
                                    <input type="radio" value="CREDIT_CARD" {...register("paymentMethod")} className="absolute opacity-0" />
                                    <CreditCard className="w-6 h-6 text-slate-600" />
                                    <span className="font-semibold text-sm">Cartão de Crédito</span>
                                </label>
                                <label className="relative border rounded-lg p-4 cursor-pointer hover:border-emerald-600 focus-within:border-emerald-600 focus-within:ring-1 focus-within:ring-emerald-600 flex flex-col items-center justify-center text-center gap-2 bg-slate-50">
                                    <input type="radio" value="PIX" {...register("paymentMethod")} className="absolute opacity-0" />
                                    <div className="font-bold text-emerald-600 px-1">PIX</div>
                                    <span className="font-semibold text-sm">Área PIX</span>
                                </label>
                                <label className="relative border rounded-lg p-4 cursor-pointer hover:border-emerald-600 focus-within:border-emerald-600 focus-within:ring-1 focus-within:ring-emerald-600 flex flex-col items-center justify-center text-center gap-2 bg-slate-50">
                                    <input type="radio" value="BOLETO" {...register("paymentMethod")} className="absolute opacity-0" />
                                    <div className="w-6 h-4 border-2 border-slate-600 rounded-sm"></div>
                                    <span className="font-semibold text-sm">Boleto Bancário</span>
                                </label>
                            </div>

                            {errors.paymentMethod && <p className="text-sm text-red-500 mt-2">{errors.paymentMethod.message}</p>}

                            <p className="text-xs text-slate-500 mt-6 text-center">
                                * Ambiente 100% seguro. Seus dados estão protegidos.
                            </p>
                        </div>

                    </form>
                </div>

                {/* Resumo Final */}
                <div className="lg:w-1/3">
                    <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-6 sticky top-24">
                        <h2 className="text-xl font-bold text-slate-800 mb-6 pb-4 border-b">Resumo do Pedido</h2>

                        <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                            {items.map(item => (
                                <div key={item.id} className="flex justify-between text-sm">
                                    <div className="flex gap-2">
                                        <span className="font-medium text-slate-500">{item.quantity}x</span>
                                        <span className="text-slate-800 line-clamp-1 max-w-[150px]">{item.name}</span>
                                    </div>
                                    <span className="font-medium text-slate-800">R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}</span>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-3 mb-6 pt-4 border-t border-dashed">
                            <div className="flex justify-between text-sm text-slate-600">
                                <span>Subtotal</span>
                                <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                            </div>
                            <div className="flex justify-between text-sm text-slate-600">
                                <span>Frete</span>
                                <span>R$ {shipping.toFixed(2).replace('.', ',')}</span>
                            </div>
                        </div>

                        <div className="pt-4 border-t mb-8">
                            <div className="flex justify-between items-end">
                                <span className="font-bold text-slate-800">Total</span>
                                <span className="text-3xl font-bold text-emerald-600">
                                    R$ {total.toFixed(2).replace('.', ',')}
                                </span>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            form="checkout-form"
                            size="lg"
                            className="w-full font-bold h-14 bg-emerald-600 hover:bg-emerald-700"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Processando..." : "Finalizar Pedido"}
                        </Button>

                        <div className="flex items-center justify-center gap-2 mt-4 text-xs text-slate-500">
                            <ShieldCheck className="w-4 h-4 text-emerald-600" />
                            Compra Segura
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

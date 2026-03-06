import Link from "next/link"

export function Footer() {
    return (
        <footer className="border-t bg-muted/40">
            <div className="container mx-auto px-4 py-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-xl font-bold text-emerald-600 mb-4">CIELEFARMA</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                            Cuidando da sua saúde com carinho, responsabilidade e os melhores produtos do mercado.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-foreground">Departamentos</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/produtos?categoria=medicamentos" className="hover:text-emerald-600 transition-colors">Medicamentos</Link></li>
                            <li><Link href="/produtos?categoria=dermocosmeticos" className="hover:text-emerald-600 transition-colors">Dermocosméticos</Link></li>
                            <li><Link href="/produtos?categoria=vitaminas" className="hover:text-emerald-600 transition-colors">Vitaminas</Link></li>
                            <li><Link href="/manipulados" className="hover:text-emerald-600 transition-colors">Manipulados</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-foreground">Institucional</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/sobre" className="hover:text-emerald-600 transition-colors">Sobre Nós</Link></li>
                            <li><Link href="/contato" className="hover:text-emerald-600 transition-colors">Fale Conosco</Link></li>
                            <li><Link href="/politicas" className="hover:text-emerald-600 transition-colors">Políticas de Privacidade</Link></li>
                            <li><Link href="/termos" className="hover:text-emerald-600 transition-colors">Termos de Uso</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-foreground">Atendimento</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>Endereço: Rua Exemplo, 123 - São Paulo/SP</li>
                            <li>Telefone: (11) 9999-9999</li>
                            <li>WhatsApp: (11) 99999-9999</li>
                            <li>Email: contato@cielefarma.com.br</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-10 border-t pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-muted-foreground">
                    <p>© {new Date().getFullYear()} CIELEFARMA. CNPJ: 00.000.000/0000-00. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    )
}

# 🏥 CIELEFARMA - Farmácia de Manipulação

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=flat-square&logo=prisma)
![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat-square&logo=tailwind-css)
![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?style=flat-square&logo=docker)

Bem-vindo ao repositório oficial da **CIELEFARMA**, uma plataforma completa de comércio eletrônico e gestão para farmácias de manipulação. O sistema foi desenvolvido com as tecnologias mais modernas do ecossistema JavaScript, focando em performance, segurança e uma experiência de usuário premium.

---

## 🚀 Funcionalidades Principais

### 🌐 Loja Pública (Storefront)
- **Catálogo de Produtos**: Navegação fluida por categorias e busca inteligente.
- **Detalhes de Produtos**: Informações técnicas, galeria de imagens e integração com WhatsApp.
- **Envio de Receitas**: Upload seguro de prescrições médicas para orçamento direto com farmacêuticos.
- **Carrinho e Checkout**: Fluxo de compra otimizado com gestão de estado via Zustand.

### 🔐 Área do Cliente (Minha Conta)
- **Histórico de Pedidos**: Acompanhamento em tempo real do status da compra.
- **Gestão de Receitas**: Visualização de orçamentos e status de análise farmacêutica.
- **Perfil e Endereços**: Gestão completa de dados cadastrais.

### 🛠️ Painel Administrativo (Admin Console)
- **Dashboard em Tempo Real**: Métricas de vendas, receitas recebidas e novos clientes.
- **Gestão de Produtos (CRUD)**: Controle total de estoque, preços promocionais e fotos.
- **Gestão de Categorias**: Organização dinâmica da árvore de produtos.
- **Gestão de Banners**: Controle do carrossel da home com upload de imagens.
- **Moderação de Receitas**: Interface para farmacêuticos analisarem documentos e enviarem orçamentos.

---

## 💻 Stack Tecnológica

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Linguagem**: [TypeScript](https://www.typescriptlang.org/)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Banco de Dados**: [PostgreSQL](https://www.postgresql.org/)
- **Estilização**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Gestão de Estado**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Autenticação**: [NextAuth.js v5](https://next-auth.js.org/)
- **Formulários**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Infraestrutura**: [Docker](https://www.docker.com/)

---

## 🛠️ Como Iniciar o Projeto

### Pré-requisitos
- Node.js 20+
- Docker e Docker Compose

### 1. Clonar o Repositório
```bash
git clone https://github.com/SrDoctorWhoo/Farmacia-Gracielle.git
cd Farmacia-Gracielle
```

### 2. Configurar Variáveis de Ambiente
Crie um arquivo `.env` dentro da pasta `cielefarma-web`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/cielefarma"
NEXTAUTH_SECRET="seu-secret-aqui"
NEXTAUTH_URL="http://localhost:3000"
```

### 3. Subir o Banco de Dados (Docker)
```bash
docker-compose up -d
```

### 4. Instalar Dependências e Iniciar
```bash
cd cielefarma-web
npm install
npx prisma generate
npx prisma db push
npm run dev
```

---

## 📋 Observações sobre Next.js 15
Este projeto foi atualizado para ser 100% compatível com as mudanças do **Next.js 15**. Todas as páginas que utilizam `params` e `searchParams` tratam essas propriedades como **Promises**, garantindo a estabilidade em ambientes de produção e evitando erros de validação do Prisma.

---

## 📄 Licença
Este projeto é privado e de uso exclusivo da CIELEFARMA.

---
*Desenvolvido com ❤️ pela equipe CIELEFARMA.*

import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Create initial Admin User
  const adminPassword = await bcrypt.hash('admin123', 10)
  
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@cielefarma.com.br' },
    update: {},
    create: {
      name: 'Admin Cielefarma',
      email: 'admin@cielefarma.com.br',
      password: adminPassword,
      role: 'ADMIN',
      phone: '11999999999',
    },
  })

  console.log({ adminUser })

  // Create initial Settings
  const settings = await prisma.setting.create({
    data: {
      pharmacyName: 'CIELEFARMA',
      email: 'contato@cielefarma.com.br',
      phone: '(11) 9999-9999',
      whatsapp: '5511999999999',
      address: 'Rua Exemplo, 123 - Centro - São Paulo/SP',
      openingHours: 'Seg a Sex: 08h às 18h | Sáb: 08h às 12h',
    },
  })

  console.log({ settings })

  // Categories
  const catMedicamentos = await prisma.category.upsert({
    where: { slug: 'medicamentos' },
    update: {},
    create: {
      name: 'Medicamentos',
      slug: 'medicamentos',
    }
  })

  const catCosmeticos = await prisma.category.upsert({
    where: { slug: 'dermocosmeticos' },
    update: {},
    create: {
      name: 'Dermocosméticos',
      slug: 'dermocosmeticos',
    }
  })

  const catVitaminas = await prisma.category.upsert({
    where: { slug: 'vitaminas' },
    update: {},
    create: {
      name: 'Vitaminas e Suplementos',
      slug: 'vitaminas',
    }
  })

  console.log('Categories created')

  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })

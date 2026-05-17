
import { PrismaClient, Prisma } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  const rootPassword = await bcrypt.hash('Admin12345!', 12)
  const ownerPassword = await bcrypt.hash('Owner12345!', 12)
  const clientPassword = await bcrypt.hash('Client12345!', 12)
  const agentPassword = await bcrypt.hash('Agent12345!', 12)

  await prisma.pricingSettings.upsert({
    where: { id: 'pricing-default' },
    update: {
      exchangeRateUsdToVes: new Prisma.Decimal('40'),
      exchangeRateSource: 'MANUAL',
      markupPercentage: new Prisma.Decimal('0.40'),
      rentalPlatformFeePercentage: new Prisma.Decimal('0.15'),
      saleListingMonthlyFeeUsd: new Prisma.Decimal('5'),
      saleListingMonthlyFeeVes: new Prisma.Decimal('200'),
      marketingPlatformFeePercentage: new Prisma.Decimal('0.30'),
      autoUpdateEnabled: false,
      saleListingBillingEnabled: true,
      rentalFeeEnabled: true,
      lastUpdatedAt: new Date()
    },
    create: {
      id: 'pricing-default',
      exchangeRateUsdToVes: new Prisma.Decimal('40'),
      exchangeRateSource: 'MANUAL',
      markupPercentage: new Prisma.Decimal('0.40'),
      rentalPlatformFeePercentage: new Prisma.Decimal('0.15'),
      saleListingMonthlyFeeUsd: new Prisma.Decimal('5'),
      saleListingMonthlyFeeVes: new Prisma.Decimal('200'),
      marketingPlatformFeePercentage: new Prisma.Decimal('0.30'),
      autoUpdateEnabled: false,
      saleListingBillingEnabled: true,
      rentalFeeEnabled: true,
      lastUpdatedAt: new Date()
    }
  })

  const rootUser = await prisma.user.upsert({
    where: { email: 'root@luna.com' },
    update: {
      name: 'Root LUNA',
      role: 'ROOT',
      kycStatus: 'APPROVED',
      passwordHash: rootPassword,
      isActive: true
    },
    create: {
      name: 'Root LUNA',
      email: 'root@luna.com',
      passwordHash: rootPassword,
      role: 'ROOT',
      kycStatus: 'APPROVED',
      isActive: true
    }
  })

  const ownerUser = await prisma.user.upsert({
    where: { email: 'propietario@luna.com' },
    update: {
      name: 'Propietario Demo',
      role: 'OWNER',
      kycStatus: 'APPROVED',
      passwordHash: ownerPassword,
      isActive: true
    },
    create: {
      name: 'Propietario Demo',
      email: 'propietario@luna.com',
      passwordHash: ownerPassword,
      role: 'OWNER',
      kycStatus: 'APPROVED',
      isActive: true
    }
  })

  const clientUser = await prisma.user.upsert({
    where: { email: 'cliente@luna.com' },
    update: {
      name: 'Cliente Demo',
      role: 'CLIENT',
      passwordHash: clientPassword,
      isActive: true
    },
    create: {
      name: 'Cliente Demo',
      email: 'cliente@luna.com',
      passwordHash: clientPassword,
      role: 'CLIENT',
      isActive: true
    }
  })

  const agentUser = await prisma.user.upsert({
    where: { email: 'agente@luna.com' },
    update: {
      name: 'Agente Demo',
      role: 'AGENT',
      passwordHash: agentPassword,
      isActive: true
    },
    create: {
      name: 'Agente Demo',
      email: 'agente@luna.com',
      passwordHash: agentPassword,
      role: 'AGENT',
      isActive: true
    }
  })

  await prisma.marketingWallet.upsert({
    where: { userId: ownerUser.id },
    update: {
      balanceUsd: new Prisma.Decimal('70'),
      totalDepositedUsd: new Prisma.Decimal('100'),
      totalSpentUsd: new Prisma.Decimal('30')
    },
    create: {
      userId: ownerUser.id,
      balanceUsd: new Prisma.Decimal('70'),
      totalDepositedUsd: new Prisma.Decimal('100'),
      totalSpentUsd: new Prisma.Decimal('30')
    }
  })

  await prisma.kycVerification.upsert({
    where: { id: 'kyc-owner-demo' },
    update: {
      status: 'APPROVED',
      reviewedById: rootUser.id,
      reviewedAt: new Date()
    },
    create: {
      id: 'kyc-owner-demo',
      userId: ownerUser.id,
      documentType: 'CÉDULA',
      documentUrl: '/images/properties/property-1.jpg',
      selfieUrl: '/images/properties/property-1.jpg',
      status: 'APPROVED',
      reviewedById: rootUser.id,
      reviewedAt: new Date()
    }
  })

  const properties = [
    {
      title: 'Apartamento premium en Lechería',
      slug: 'apartamento-premium-lecheria',
      description: 'Apartamento elegante en Lechería con vista al mar y servicios exclusivos.',
      city: 'Lechería',
      propertyType: 'APARTMENT',
      operationType: 'SHORT_RENT',
      status: 'ACTIVE',
      ownerBasePriceUsd: '80',
      publicPriceUsd: '92',
      platformFeePercentage: '0.15',
      platformFeeUsd: '12',
      ownerNetUsd: '80',
      isVerified: true,
      has3DTour: true,
      allowWhatsappContact: false,
      saleListingMonthlyFeeUsd: null,
      whatsappContact: null
    },
    {
      title: 'Casa moderna en Caracas',
      slug: 'casa-moderna-caracas',
      description: 'Casa moderna con acabados premium y ubicación estratégica en Caracas.',
      city: 'Caracas',
      propertyType: 'HOUSE',
      operationType: 'SALE',
      status: 'ACTIVE',
      ownerBasePriceUsd: '350000',
      publicPriceUsd: null,
      platformFeePercentage: null,
      platformFeeUsd: null,
      ownerNetUsd: null,
      isVerified: true,
      has3DTour: false,
      allowWhatsappContact: true,
      saleListingMonthlyFeeUsd: '5',
      saleListingMonthlyFeeVes: '200',
      whatsappContact: '+584121234567'
    },
    {
      title: 'Apartamento en Pampatar',
      slug: 'apartamento-pampatar-margarita',
      description: 'Apartamento cómodo en Pampatar ideal para alquiler corto plazo.',
      city: 'Pampatar',
      propertyType: 'APARTMENT',
      operationType: 'SHORT_RENT',
      status: 'ACTIVE',
      ownerBasePriceUsd: '65',
      publicPriceUsd: '74.75',
      platformFeePercentage: '0.15',
      platformFeeUsd: '9.75',
      ownerNetUsd: '65',
      isVerified: true,
      has3DTour: true,
      allowWhatsappContact: false,
      saleListingMonthlyFeeUsd: null,
      whatsappContact: null
    },
    {
      title: 'Galpón comercial en Valencia',
      slug: 'galpon-comercial-valencia',
      description: 'Galpón comercial con acceso de carga y excelente ubicación en Valencia.',
      city: 'Valencia',
      propertyType: 'WAREHOUSE',
      operationType: 'SALE',
      status: 'ACTIVE',
      ownerBasePriceUsd: '420000',
      publicPriceUsd: null,
      platformFeePercentage: null,
      platformFeeUsd: null,
      ownerNetUsd: null,
      isVerified: true,
      has3DTour: false,
      allowWhatsappContact: true,
      saleListingMonthlyFeeUsd: '5',
      saleListingMonthlyFeeVes: '200',
      whatsappContact: '+584141234567'
    },
    {
      title: 'Terreno en Barquisimeto',
      slug: 'terreno-barquisimeto',
      description: 'Terreno amplio en Barquisimeto listo para desarrollos residenciales o comerciales.',
      city: 'Barquisimeto',
      propertyType: 'LAND',
      operationType: 'SALE',
      status: 'PENDING_REVIEW',
      ownerBasePriceUsd: '95000',
      publicPriceUsd: null,
      platformFeePercentage: null,
      platformFeeUsd: null,
      ownerNetUsd: null,
      isVerified: false,
      has3DTour: false,
      allowWhatsappContact: true,
      saleListingMonthlyFeeUsd: '5',
      saleListingMonthlyFeeVes: '200',
      whatsappContact: '+584161234567'
    },
    {
      title: 'Local comercial en Maracaibo',
      slug: 'local-comercial-maracaibo',
      description: 'Local comercial de alto tránsito con capacidad para exhibición y venta.',
      city: 'Maracaibo',
      propertyType: 'COMMERCIAL',
      operationType: 'COMMERCIAL_RENT',
      status: 'ACTIVE',
      ownerBasePriceUsd: '1200',
      publicPriceUsd: '1380',
      platformFeePercentage: '0.15',
      platformFeeUsd: '180',
      ownerNetUsd: '1200',
      isVerified: true,
      has3DTour: false,
      allowWhatsappContact: false,
      saleListingMonthlyFeeUsd: null,
      whatsappContact: null
    }
  ]

  for (const property of properties) {
    await prisma.property.upsert({
      where: { slug: property.slug },
      update: {
        title: property.title,
        description: property.description,
        city: property.city,
        propertyType: property.propertyType,
        operationType: property.operationType,
        status: property.status,
        ownerBasePriceUsd: new Prisma.Decimal(property.ownerBasePriceUsd),
        publicPriceUsd: property.publicPriceUsd ? new Prisma.Decimal(property.publicPriceUsd) : null,
        priceVesSnapshot: property.saleListingMonthlyFeeVes ? new Prisma.Decimal('0') : null,
        platformFeePercentage: property.platformFeePercentage ? new Prisma.Decimal(property.platformFeePercentage) : null,
        platformFeeUsd: property.platformFeeUsd ? new Prisma.Decimal(property.platformFeeUsd) : null,
        ownerNetUsd: property.ownerNetUsd ? new Prisma.Decimal(property.ownerNetUsd) : null,
        saleListingMonthlyFeeUsd: property.saleListingMonthlyFeeUsd ? new Prisma.Decimal(property.saleListingMonthlyFeeUsd) : null,
        saleListingMonthlyFeeVes: property.saleListingMonthlyFeeVes ? new Prisma.Decimal(property.saleListingMonthlyFeeVes) : null,
        allowWhatsappContact: property.allowWhatsappContact,
        whatsappContact: property.whatsappContact,
        isVerified: property.isVerified,
        has3DTour: property.has3DTour
      },
      create: {
        ownerId: ownerUser.id,
        title: property.title,
        slug: property.slug,
        description: property.description,
        city: property.city,
        propertyType: property.propertyType,
        operationType: property.operationType,
        status: property.status,
        ownerBasePriceUsd: new Prisma.Decimal(property.ownerBasePriceUsd),
        publicPriceUsd: property.publicPriceUsd ? new Prisma.Decimal(property.publicPriceUsd) : null,
        priceVesSnapshot: property.saleListingMonthlyFeeVes ? new Prisma.Decimal('0') : null,
        platformFeePercentage: property.platformFeePercentage ? new Prisma.Decimal(property.platformFeePercentage) : null,
        platformFeeUsd: property.platformFeeUsd ? new Prisma.Decimal(property.platformFeeUsd) : null,
        ownerNetUsd: property.ownerNetUsd ? new Prisma.Decimal(property.ownerNetUsd) : null,
        saleListingMonthlyFeeUsd: property.saleListingMonthlyFeeUsd ? new Prisma.Decimal(property.saleListingMonthlyFeeUsd) : null,
        saleListingMonthlyFeeVes: property.saleListingMonthlyFeeVes ? new Prisma.Decimal(property.saleListingMonthlyFeeVes) : null,
        allowWhatsappContact: property.allowWhatsappContact,
        whatsappContact: property.whatsappContact,
        isVerified: property.isVerified,
        has3DTour: property.has3DTour,
        images: {
          create: [
            {
              url: `/images/properties/${property.slug}-1.jpg`,
              alt: `${property.title} imagen 1`,
              order: 0
            },
            {
              url: `/images/properties/${property.slug}-2.jpg`,
              alt: `${property.title} imagen 2`,
              order: 1
            }
          ]
        }
      }
    })
  }

  console.log('Seed completado: usuarios, propiedades y configuración base creada.')
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

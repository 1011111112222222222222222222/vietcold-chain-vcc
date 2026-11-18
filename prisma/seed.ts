import { PrismaClient } from '@prisma/client';
import { INITIAL_PRODUCTS } from '../src/lib/products-data';
import { RETAIL_PRODUCTS } from '../src/lib/retail-products';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding on PostgreSQL...');

  // Staff/admin accounts are NOT seeded here. Use: npm run admin:create (encrypted admin_accounts table)

  // 2. Seed B2B Catalog Products
  for (const p of INITIAL_PRODUCTS) {
    const imagesList = [p.images.main];
    if (p.images.detail) imagesList.push(p.images.detail);
    if (p.images.pack) imagesList.push(p.images.pack);

    await prisma.product.upsert({
      where: { id: p.id },
      update: {
        slug: p.slug,
        category: p.category,
        titleVi: p.title.vi,
        titleEn: p.title.en,
        subtitleVi: p.subtitle.vi,
        subtitleEn: p.subtitle.en,
        shortDescVi: p.subtitle.vi,
        shortDescEn: p.subtitle.en,
        moq: p.moq,
        shelfLife: p.shelfLife.vi,
        temperature: p.storageTemp.vi,
        packaging: p.packaging.vi,
        images: imagesList,
        isFeatured: p.featured,
        specs: {
          moisture: p.moisture,
          shelfLife: p.shelfLife,
          packaging: p.packaging,
          storageTemp: p.storageTemp,
          ingredients: p.ingredients,
          techProcess: p.techProcess,
          certifications: p.certifications,
        },
      },
      create: {
        id: p.id,
        slug: p.slug,
        category: p.category,
        titleVi: p.title.vi,
        titleEn: p.title.en,
        subtitleVi: p.subtitle.vi,
        subtitleEn: p.subtitle.en,
        shortDescVi: p.subtitle.vi,
        shortDescEn: p.subtitle.en,
        moq: p.moq,
        shelfLife: p.shelfLife.vi,
        temperature: p.storageTemp.vi,
        packaging: p.packaging.vi,
        images: imagesList,
        isFeatured: p.featured,
        specs: {
          moisture: p.moisture,
          shelfLife: p.shelfLife,
          packaging: p.packaging,
          storageTemp: p.storageTemp,
          ingredients: p.ingredients,
          techProcess: p.techProcess,
          certifications: p.certifications,
        },
      },
    });
  }
  console.log(`✅ Seeded ${INITIAL_PRODUCTS.length} B2B Catalog Products`);

  // 3. Seed Retail Shop Products
  for (const rp of RETAIL_PRODUCTS) {
    const primaryOption = rp.options[0] || { price: 95000, originalPrice: 120000, weight: '50g' };
    
    await prisma.product.upsert({
      where: { id: rp.id },
      update: {
        slug: rp.slug,
        category: 'retail_' + rp.category,
        titleVi: rp.name.vi,
        titleEn: rp.name.en,
        subtitleVi: rp.subtitle.vi,
        subtitleEn: rp.subtitle.en,
        badgeVi: rp.badge?.vi || (rp.isBestSeller ? 'Bán chạy' : null),
        badgeEn: rp.badge?.en || (rp.isBestSeller ? 'Best Seller' : null),
        shortDescVi: rp.subtitle.vi,
        shortDescEn: rp.subtitle.en,
        fullDescVi: rp.description.vi,
        fullDescEn: rp.description.en,
        images: rp.images && rp.images.length > 0 ? rp.images : [rp.image],
        isRetail: true,
        retailPrice: primaryOption.price,
        retailOriginalPrice: primaryOption.originalPrice,
        retailWeight: primaryOption.weight,
        retailStock: 250,
        isFeatured: Boolean(rp.isBestSeller),
        specs: {
          options: rp.options,
          highlights: rp.highlights,
          ingredients: rp.ingredients,
          expiry: rp.expiry,
          rating: rp.rating,
          soldCount: rp.soldCount,
        },
      },
      create: {
        id: rp.id,
        slug: rp.slug,
        category: 'retail_' + rp.category,
        titleVi: rp.name.vi,
        titleEn: rp.name.en,
        subtitleVi: rp.subtitle.vi,
        subtitleEn: rp.subtitle.en,
        badgeVi: rp.badge?.vi || (rp.isBestSeller ? 'Bán chạy' : null),
        badgeEn: rp.badge?.en || (rp.isBestSeller ? 'Best Seller' : null),
        shortDescVi: rp.subtitle.vi,
        shortDescEn: rp.subtitle.en,
        fullDescVi: rp.description.vi,
        fullDescEn: rp.description.en,
        images: rp.images && rp.images.length > 0 ? rp.images : [rp.image],
        isRetail: true,
        retailPrice: primaryOption.price,
        retailOriginalPrice: primaryOption.originalPrice,
        retailWeight: primaryOption.weight,
        retailStock: 250,
        isFeatured: Boolean(rp.isBestSeller),
        specs: {
          options: rp.options,
          highlights: rp.highlights,
          ingredients: rp.ingredients,
          expiry: rp.expiry,
          rating: rp.rating,
          soldCount: rp.soldCount,
        },
      },
    });
  }
  console.log(`✅ Seeded ${RETAIL_PRODUCTS.length} Retail Shop Products`);

  console.log('🎉 Seeding successfully finished!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

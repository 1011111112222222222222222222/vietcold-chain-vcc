import { PrismaClient } from '@prisma/client';
import { SEED_B2B_PRODUCTS, SEED_CMS_CONTENT } from './seed-data';
import { RETAIL_PRODUCTS } from '../src/lib/retail-products';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding on PostgreSQL...');

  // 1. Seed B2B Catalog Products
  for (const p of SEED_B2B_PRODUCTS) {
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
        fullDescVi: p.description?.vi || null,
        fullDescEn: p.description?.en || null,
        moq: p.moq,
        shelfLife: p.shelfLife?.vi || null,
        temperature: p.storageTemp?.vi || null,
        packaging: p.packaging?.vi || null,
        images: imagesList,
        isFeatured: Boolean(p.featured),
        isRetail: Boolean(p.retailPrice),
        retailPrice: Number(p.retailPrice) || null,
        retailOriginalPrice: Number(p.originalPrice) || null,
        retailWeight: p.retailUnit || null,
        specs: {
          moisture: p.moisture,
          shelfLife: p.shelfLife,
          packaging: p.packaging,
          storageTemp: p.storageTemp,
          ingredients: p.ingredients,
          techProcess: p.techProcess,
          certifications: p.certifications,
          highlights: p.highlights,
          usageGuide: p.usageGuide,
          options: p.retailOptions,
        },
        data: p as any,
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
        fullDescVi: p.description?.vi || null,
        fullDescEn: p.description?.en || null,
        moq: p.moq,
        shelfLife: p.shelfLife?.vi || null,
        temperature: p.storageTemp?.vi || null,
        packaging: p.packaging?.vi || null,
        images: imagesList,
        isFeatured: Boolean(p.featured),
        isRetail: Boolean(p.retailPrice),
        retailPrice: Number(p.retailPrice) || null,
        retailOriginalPrice: Number(p.originalPrice) || null,
        retailWeight: p.retailUnit || null,
        specs: {
          moisture: p.moisture,
          shelfLife: p.shelfLife,
          packaging: p.packaging,
          storageTemp: p.storageTemp,
          ingredients: p.ingredients,
          techProcess: p.techProcess,
          certifications: p.certifications,
          highlights: p.highlights,
          usageGuide: p.usageGuide,
          options: p.retailOptions,
        },
        data: p as any,
      },
    });
  }
  console.log(`✅ Seeded ${SEED_B2B_PRODUCTS.length} B2B Catalog Products into PostgreSQL`);

  // 2. Seed Retail Shop Products
  for (const rp of RETAIL_PRODUCTS) {
    const primaryOption = rp.options[0] || { price: 95000, originalPrice: 120000, weight: '50g' };
    const hasConflict = SEED_B2B_PRODUCTS.some((b) => b.slug === rp.slug && b.id !== rp.id);
    const retailSlug = hasConflict ? `retail-${rp.slug}` : rp.slug;

    await prisma.product.upsert({
      where: { id: rp.id },
      update: {
        slug: retailSlug,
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
        } as any,
      },
      create: {
        id: rp.id,
        slug: retailSlug,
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
        } as any,
      },
    });
  }
  console.log(`✅ Seeded ${RETAIL_PRODUCTS.length} Retail Shop Products into PostgreSQL`);

  // 3. Seed Global Site CMS Settings into PostgreSQL
  try {
    await prisma.siteSetting.upsert({
      where: { id: 'global_cms' },
      update: { content: SEED_CMS_CONTENT as any },
      create: { id: 'global_cms', content: SEED_CMS_CONTENT as any },
    });
    console.log('✅ Seeded Global Site CMS Settings into PostgreSQL');
  } catch (err) {
    console.warn('Could not seed site settings:', err);
  }

  console.log('🎉 PostgreSQL Seeding successfully finished!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

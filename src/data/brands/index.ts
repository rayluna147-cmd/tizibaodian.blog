import type { BrandRecord } from './schema';

// Dynamically import every JSON brand record in src/data/brands/records/
// Supports unlimited brands — simply add a new .json file following BrandRecord schema.
const brandModules = import.meta.glob<{ default: BrandRecord }>('./records/*.json', {
  eager: true,
});

const allLoadedBrands: BrandRecord[] = Object.values(brandModules)
  .map((mod) => mod.default)
  .sort((a, b) => {
    // Published first, then by commercialPriority / slotIndex / brandId
    if (a.status !== b.status) {
      if (a.status === 'published') return -1;
      if (b.status === 'published') return 1;
    }
    const prioA = a.commercialPriority ?? a.slotIndex ?? 9999;
    const prioB = b.commercialPriority ?? b.slotIndex ?? 9999;
    if (prioA !== prioB) return prioA - prioB;
    return a.brandId.localeCompare(b.brandId);
  });

export function getAllBrands(): BrandRecord[] {
  return allLoadedBrands;
}

export function getPublishedBrands(): BrandRecord[] {
  return allLoadedBrands.filter((b) => b.status === 'published');
}

export function getDraftBrands(): BrandRecord[] {
  return allLoadedBrands.filter((b) => b.status === 'draft');
}

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return allLoadedBrands.find((b) => b.slug === slug);
}

export function getBrandStats() {
  const total = allLoadedBrands.length;
  const published = allLoadedBrands.filter((b) => b.status === 'published').length;
  const draft = allLoadedBrands.filter((b) => b.status === 'draft').length;
  const archived = allLoadedBrands.filter((b) => b.status === 'archived').length;
  return { total, published, draft, archived };
}

export * from './schema';

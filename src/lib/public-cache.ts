import { revalidateTag } from 'next/cache';

export function invalidateSpeciesCache() {
  revalidateTag('species');
}

export function invalidateArticlesCache() {
  revalidateTag('articles');
}

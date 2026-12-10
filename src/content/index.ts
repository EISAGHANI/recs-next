import { ARTICLES } from './articles';
import { COUNTRIES } from './countries';
import { SECTORS } from './sectors';
import { SERVICES } from './services';

export * from './articles';
export * from './careers';
export * from './company';
export * from './countries';
export * from './navigation';
export * from './sectors';
export * from './services';
export * from './work';
export type * from './types';

export const getServiceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const getSectorBySlug = (slug: string) => SECTORS.find((s) => s.slug === slug);
export const getCountryBySlug = (slug: string) => COUNTRIES.find((c) => c.slug === slug);
export const getArticleBySlug = (slug: string) => ARTICLES.find((a) => a.slug === slug);

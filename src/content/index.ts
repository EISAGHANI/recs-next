import { COUNTRIES } from './countries';

export * from './company';
export * from './countries';
export * from './documents';
export * from './navigation';
export * from './privacy';
export * from './sectors';
export * from './services';
export * from './team';
export type * from './types';

export const getCountryBySlug = (slug: string) => COUNTRIES.find((c) => c.slug === slug);

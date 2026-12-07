import { getCollection, type CollectionKey } from 'astro:content';
import { entryLang, type Lang } from '../i18n';

/** Entradas de una colección en un idioma, sin borradores. */
export async function byLang<C extends CollectionKey>(collection: C, lang: Lang) {
  const all = await getCollection(collection, (e: { id: string; data: { draft?: boolean } }) => {
    return entryLang(e.id) === lang && !(import.meta.env.PROD && e.data.draft);
  });
  return all;
}

export async function services(lang: Lang) {
  return (await byLang('services', lang)).sort((a, b) => a.data.order - b.data.order);
}

export async function consulting(lang: Lang) {
  return (await byLang('consulting', lang)).sort((a, b) => a.data.order - b.data.order);
}

export async function cases(lang: Lang) {
  return (await byLang('cases', lang)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function posts(lang: Lang) {
  return (await byLang('blog', lang)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

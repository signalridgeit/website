import { getCollection } from 'astro:content';

export async function articles() {
  const items = await getCollection('blog', ({data}) => !data.draft);
  return items.sort((a,b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id));
}

export function published(date: Date) {
  return date.toLocaleDateString('en-US', { dateStyle:'long', timeZone:'UTC' });
}

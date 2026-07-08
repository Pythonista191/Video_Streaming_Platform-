export function serializeCatalogItem(item: { id: string; title: string; category: string }) {
  return {
    id: item.id,
    title: item.title,
    category: item.category
  };
}

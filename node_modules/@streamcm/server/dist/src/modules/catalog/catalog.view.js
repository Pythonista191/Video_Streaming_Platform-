export function serializeCatalogItem(item) {
    return {
        id: item.id,
        title: item.title,
        category: item.category
    };
}

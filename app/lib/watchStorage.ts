import type { WatchItem } from "../types/watch";

const STORAGE_KEY = "watchItems";

export function getWatchItems(): WatchItem[] {
  if (typeof window === "undefined") return [];

  const savedItems = localStorage.getItem(STORAGE_KEY);
  if (!savedItems) return [];

  try {
    const parsedItems = JSON.parse(savedItems);
    return Array.isArray(parsedItems) ? parsedItems : [];
  } catch {
    return [];
  }
}

export function saveWatchItems(items: WatchItem[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function addWatchItem(item: WatchItem) {
  const items = getWatchItems();
  items.push(item);
  saveWatchItems(items);
}

export function updateWatchItem(updatedItem: WatchItem) {
  const items = getWatchItems();
  const updatedItems = items.map((item) =>
    item.id === updatedItem.id ? updatedItem : item
  );
  saveWatchItems(updatedItems);
}

export function deleteWatchItem(id: number) {
  const items = getWatchItems();
  const updatedItems = items.filter((item) => item.id !== id);
  saveWatchItems(updatedItems);
}

export function getWatchItemById(id: number | string) {
  const items = getWatchItems();
  return items.find((item) => String(item.id) === String(id)) || null;
}
import { useEffect, useRef } from 'react';

// Keeps a Rive list property in sync with an array of plain objects.
// Every item needs a stable `id`. One view model instance is created per id
// and reused, so Rive only animates what really changed.
export function useRiveListSync({
  items,              // [{ id, ...fields }] in the order you want them shown
  itemViewModel,      // the ViewModel for one item, e.g. "Player"
  viewModelInstance,  // the instance that owns the list property
  listPath,           // name of the list property, e.g. "players"
  applyFields,        // (instance, item) => writes item values into the instance
}) {
  const byId = useRef(new Map()); // id -> ViewModelInstance
  const order = useRef([]);       // ids in the order they sit in the Rive list
  const owner = useRef(null);     // the instance the maps belong to

  useEffect(() => {
    if (!itemViewModel || !viewModelInstance) return;
    const list = viewModelInstance.list(listPath);
    if (!list) return;

    // A new parent instance (e.g. the file reloaded) starts with a fresh list.
    if (owner.current !== viewModelInstance) {
      owner.current = viewModelInstance;
      byId.current = new Map();
      order.current = [];
    }

    const map = byId.current;
    const wanted = new Set(items.map((item) => item.id));

    // 1. Remove items that are no longer in the array
    for (const [id, instance] of map) {
      if (!wanted.has(id)) {
        list.removeInstance(instance);
        map.delete(id);
        order.current = order.current.filter((x) => x !== id);
      }
    }

    // 2. Add new items, update existing ones
    for (const item of items) {
      let instance = map.get(item.id);
      if (!instance) {
        instance = itemViewModel.instance(); // always a new instance per item
        applyFields(instance, item);
        list.addInstance(instance);
        map.set(item.id, instance);
        order.current.push(item.id);
      } else {
        applyFields(instance, item);
      }
    }

    // 3. Reorder with swap so the Rive list matches the array order
    items.forEach((item, target) => {
      const current = order.current.indexOf(item.id);
      if (current !== target) {
        list.swap(current, target);
        const o = order.current;
        [o[current], o[target]] = [o[target], o[current]];
      }
    });
  }, [items, itemViewModel, viewModelInstance, listPath, applyFields]);
}

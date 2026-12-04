/* Persistence and migration helpers for inventory state. */
(function (root) {
  "use strict";

  function getDefaultUnit(item) {
    if (item.unit) return item.unit;
    if (item.category === "fresh_garnishes") {
      const id = item.id.toLowerCase();
      if (id.includes("lemon") || id.includes("lime") || id.includes("orange") || id.includes("peach")) return "pcs";
      if (id.includes("mint") || id.includes("rosemary")) return "bunch";
      if (id.includes("ice")) return "bag";
      return "pack";
    }
    if (item.subCategory && item.subCategory.includes("Sodas")) return "can";
    if (item.subCategory && item.subCategory.includes("Juices")) return "carton";
    return "bottle";
  }

  function getDefaultQuantity(item) {
    if (item.quantity !== undefined) return item.quantity;
    if (!item.inStock) return 0;
    if (item.category === "fresh_garnishes") {
      const id = item.id.toLowerCase();
      if (id.includes("lemon") || id.includes("lime") || id.includes("orange")) return 6;
    }
    if (item.subCategory && item.subCategory.includes("Sodas")) return 6;
    return 1;
  }

  function isValidInventoryRecord(item, categories) {
    const stringLimits = { subCategory: 80, brand: 100, spiritFamily: 80, spiritStyle: 100, notes: 500, unit: 30, proof: 40, aliasOf: 120 };
    const validRefrigeration = item && (
      item.refrigerate === undefined ||
      item.refrigerate === false ||
      item.refrigerate === true || // Legacy saved-data compatibility; normalized below.
      item.refrigerate === "must" ||
      item.refrigerate === "preferred"
    );
    return Boolean(item && typeof item === "object" && !Array.isArray(item) &&
      typeof item.id === "string" && item.id.trim() && item.id.length <= 120 &&
      !["__proto__", "constructor", "prototype"].includes(item.id.trim()) &&
      typeof item.name === "string" && item.name.trim() && item.name.length <= 120 &&
      Object.prototype.hasOwnProperty.call(categories, item.category) &&
      Object.entries(stringLimits).every(([key, limit]) => item[key] === undefined || item[key] === null || (typeof item[key] === "string" && item[key].length <= limit)) &&
      (item.inStock === undefined || typeof item.inStock === "boolean") &&
      (item.incoming === undefined || typeof item.incoming === "boolean") &&
      (item.premium === undefined || typeof item.premium === "boolean") &&
      validRefrigeration &&
      (item.abv === undefined || (typeof item.abv === "number" && Number.isFinite(item.abv)) || (typeof item.abv === "string" && item.abv.length <= 40)) &&
      (item.quantity === undefined || (Number.isFinite(Number(item.quantity)) && Number(item.quantity) >= 0 && Number(item.quantity) <= 9999)) &&
      (item.unit === undefined || typeof item.unit === "string"));
  }

  function normalizeInventoryRecord(item) {
    const normalized = {
      id: item.id.trim(),
      name: item.name.trim(),
      category: item.category,
      inStock: item.inStock === true,
      incoming: item.incoming === true,
      quantity: item.quantity === undefined ? (item.inStock ? 1 : 0) : Math.max(0, Number(item.quantity)),
      unit: typeof item.unit === "string" && item.unit.trim() ? item.unit.trim() : getDefaultUnit(item),
      refrigerate: item.refrigerate === true ? "preferred" : item.refrigerate === false ? false : item.refrigerate
    };
    ["subCategory", "brand", "spiritFamily", "spiritStyle", "notes", "proof", "aliasOf"].forEach(key => {
      if (typeof item[key] === "string") normalized[key] = item[key];
    });
    if (typeof item.premium === "boolean") normalized.premium = item.premium;
    if (typeof item.abv === "number" || typeof item.abv === "string") normalized.abv = item.abv;
    return normalized;
  }

  function mergeInventoryRecords(savedRecords, defaultInventory, removedIds) {
    const savedById = new Map(savedRecords.map(item => [item.id, item]));
    const merged = defaultInventory.map(def => {
      const saved = savedById.get(def.id);
      if (!saved) return { ...def, quantity: getDefaultQuantity(def), unit: getDefaultUnit(def) };

      const inStock = saved.inStock !== undefined ? saved.inStock : def.inStock;
      const incoming = saved.incoming !== undefined ? saved.incoming : def.incoming;
      let quantity = saved.quantity !== undefined ? saved.quantity : getDefaultQuantity(def);
      if (inStock && quantity <= 0) quantity = 1;
      if (!inStock && !incoming && quantity > 0) quantity = 0;

      return {
        ...def,
        ...saved,
        id: def.id,
        inStock,
        incoming,
        quantity,
        unit: saved.unit || getDefaultUnit(def),
        refrigerate: saved.refrigerate !== undefined ? saved.refrigerate : def.refrigerate
      };
    });

    const defaultIds = new Set(defaultInventory.map(item => item.id));
    savedRecords.forEach(item => {
      if (!defaultIds.has(item.id) && item.id !== "overproof-rum" && !removedIds.includes(item.id)) {
        merged.push(normalizeInventoryRecord(item));
      }
    });
    return merged;
  }

  function loadInventory({ storage, storageKey, updateKey, defaultInventory, categories, overrides, removedIds }) {
    try {
      const saved = storage.getItem(storageKey);
      if (saved) {
        const decoded = JSON.parse(saved);
        if (!Array.isArray(decoded) || decoded.length > 2000) throw new Error("Saved inventory must be an array of at most 2,000 records");
        const parsed = decoded.filter(item => isValidInventoryRecord(item, categories)).map(normalizeInventoryRecord);
        if (parsed.length !== decoded.length) console.warn("Skipped invalid saved inventory records");
        const merged = mergeInventoryRecords(parsed, defaultInventory, removedIds);

        if (!storage.getItem(updateKey)) {
          merged.forEach(item => {
            if (overrides[item.id]) Object.assign(item, overrides[item.id]);
          });
          storage.setItem(storageKey, JSON.stringify(merged));
          storage.setItem(updateKey, "true");
        }
        return merged;
      }
    } catch (error) {
      console.warn("Error loading inventory from localStorage", error);
    }
    return defaultInventory.map(def => ({
      ...def,
      quantity: getDefaultQuantity(def),
      unit: getDefaultUnit(def)
    }));
  }

  function saveInventory(storage, storageKey, inventory) {
    try {
      return storage.setItem(storageKey, JSON.stringify(inventory));
    } catch (error) {
      console.warn("Error saving inventory", error);
      return false;
    }
  }

  root.BoonBarInventoryStore = {
    getDefaultUnit,
    getDefaultQuantity,
    isValidInventoryRecord,
    normalizeInventoryRecord,
    mergeInventoryRecords,
    loadInventory,
    saveInventory
  };
  if (typeof module !== "undefined" && module.exports) module.exports = root.BoonBarInventoryStore;
})(typeof window !== "undefined" ? window : globalThis);

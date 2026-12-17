/* Versioned full-app backup format with support for legacy inventory arrays. */
(function (root) {
  "use strict";

  const FORMAT = "boons-home-bar-backup";
  const VERSION = 1;
  const MAX_INVENTORY_RECORDS = 2000;
  const MAX_CUSTOM_DRINKS = 500;
  const MAX_DRINK_STATUSES = 5000;

  function isPlainObject(value) {
    return Boolean(value && typeof value === "object" && !Array.isArray(value));
  }

  function createBackup(snapshot) {
    return {
      format: FORMAT,
      version: VERSION,
      exportedAt: new Date().toISOString(),
      data: {
        inventory: snapshot.inventory,
        customDrinks: snapshot.customDrinks,
        drinkStatuses: snapshot.drinkStatuses,
        preferences: snapshot.preferences
      }
    };
  }

  function parseBackup(payload, helpers) {
    const legacy = Array.isArray(payload);
    if (!legacy && (!isPlainObject(payload) || payload.format !== FORMAT || payload.version !== VERSION || !isPlainObject(payload.data))) {
      return { ok: false, error: "Unsupported backup format or version." };
    }

    const data = legacy ? { inventory: payload } : payload.data;
    const { inventory, customDrinks, drinkStatuses, preferences } = data;
    if (!Array.isArray(inventory) || inventory.length === 0 || inventory.length > MAX_INVENTORY_RECORDS ||
        !inventory.every(item => helpers.isValidInventoryRecord(item))) {
      return { ok: false, error: "Backup inventory must contain valid inventory records." };
    }
    const inventoryIds = inventory.map(item => item.id.trim());
    if (new Set(inventoryIds).size !== inventoryIds.length) {
      return { ok: false, error: "Backup inventory contains duplicate item IDs." };
    }

    const normalizedInventory = inventory.map(helpers.normalizeInventoryRecord);
    if (legacy) return { ok: true, legacy: true, data: { inventory: normalizedInventory } };

    if (!Array.isArray(customDrinks) || customDrinks.length > MAX_CUSTOM_DRINKS ||
        !customDrinks.every(helpers.isValidCustomDrink)) {
      return { ok: false, error: "Backup custom recipes are invalid." };
    }
    const drinkIds = customDrinks.map(drink => drink.id.trim());
    if (new Set(drinkIds).size !== drinkIds.length) {
      return { ok: false, error: "Backup contains duplicate custom recipe IDs." };
    }
    if (!isPlainObject(drinkStatuses) || Object.keys(drinkStatuses).length > MAX_DRINK_STATUSES ||
        Object.keys(drinkStatuses).some(id => id.length > 120) ||
        !Object.values(drinkStatuses).every(status =>
          isPlainObject(status) && Object.entries(status).every(([key, value]) =>
            ["tried", "constructed", "favorite"].includes(key) && typeof value === "boolean"
          )
        )) {
      return { ok: false, error: "Backup drink progress is invalid." };
    }

    const validThemes = ["auto", "morning", "afternoon", "twilight", "evening", "night", "latenight", "graveyard"];
    if (!isPlainObject(preferences) || !["both", "oz", "ml"].includes(preferences.unitPreference) ||
        !validThemes.includes(preferences.theme) || typeof preferences.filtersCollapsed !== "boolean" ||
        (preferences.guestName !== undefined && (typeof preferences.guestName !== "string" || preferences.guestName.length > 40))) {
      return { ok: false, error: "Backup preferences are invalid." };
    }

    const cleanStatuses = {};
    Object.entries(drinkStatuses).forEach(([id, status]) => {
      if (id.length > 120 || id === "__proto__" || id === "constructor" || id === "prototype") return;
      cleanStatuses[id] = {};
      if (typeof status.tried === "boolean") cleanStatuses[id].tried = status.tried;
      if (typeof status.constructed === "boolean") cleanStatuses[id].constructed = status.constructed;
      if (typeof status.favorite === "boolean") cleanStatuses[id].favorite = status.favorite;
    });

    return {
      ok: true,
      legacy: false,
      data: {
        inventory: normalizedInventory,
        customDrinks: helpers.normalizeCustomDrinks(customDrinks),
        drinkStatuses: cleanStatuses,
        preferences: {
          unitPreference: preferences.unitPreference,
          theme: preferences.theme,
          filtersCollapsed: preferences.filtersCollapsed,
          guestName: typeof preferences.guestName === "string" ? preferences.guestName.trim().slice(0, 40) : ""
        }
      }
    };
  }

  root.BoonBarAppBackup = { createBackup, parseBackup };
  if (typeof module !== "undefined" && module.exports) module.exports = root.BoonBarAppBackup;
})(typeof window !== "undefined" ? window : globalThis);

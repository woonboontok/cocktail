/* Curated guide to spirits, liqueurs, and fortified wines that should or could be enjoyed neat. */
(function (root) {
  const NEAT_GLASS_SVGS = {
    glencairn: `<path class="neat-glass-liquid" d="M23 33c0 7 4 11 9 11s9-4 9-11c0-3-1-5-2-7H25c-1 2-2 4-2 7Z"/><path class="neat-glass-outline" d="M24 14h16l-2 10c2 3 3 6 3 9 0 7-4 11-9 11s-9-4-9-11c0-3 1-6 3-9l-2-10ZM26 44l-2 8h16l-2-8M21 52h22"/><path class="neat-glass-detail" d="M25 27h14"/>`,
    "glencairn-stem": `<path class="neat-glass-liquid" d="M23 26c0 7 4 10 9 10s9-3 9-10c0-2-1-4-2-5H25c-1 1-2 3-2 5Z"/><path class="neat-glass-outline" d="M25 10h14l-2 9c2 2 4 4 4 7 0 6-4 10-9 10s-9-4-9-10c0-3 2-5 4-7l-2-9ZM32 36v14M22 52h20"/><path class="neat-glass-detail" d="M25 22h14"/>`,
    snifter: `<path class="neat-glass-liquid" d="M18 28c0 8 6 13 14 13s14-5 14-13c0-2-1-4-2-5H20c-1 1-2 3-2 5Z"/><path class="neat-glass-outline" d="M22 14h20c3 4 4 8 4 14 0 8-6 13-14 13s-14-5-14-13c0-6 1-10 4-14ZM32 41v9M22 52h20"/><path class="neat-glass-detail" d="M20 24h24"/>`,
    copita: `<path class="neat-glass-liquid" d="M24 25c0 6 3.5 9 8 9s8-3 8-9c0-2-0.8-3.5-1.5-4.5h-13C24.8 21.5 24 23 24 25Z"/><path class="neat-glass-outline" d="M25 12h14l-1.5 7c1.8 2 2.5 4 2.5 6 0 6-3.5 9-8 9s-8-3-8-9c0-2 0.7-4 2.5-6L25 12ZM32 34v16M23 52h18"/><path class="neat-glass-detail" d="M25 21h14"/>`,
    wine: `<path class="neat-glass-liquid" d="M20 22c0 8 5 13 12 13s12-5 12-13H20Z"/><path class="neat-glass-outline" d="M19 11h26c0 14-5 24-13 24S19 25 19 11ZM32 35v15M22 52h20"/><path class="neat-glass-detail" d="M20 21h24"/>`,
    cordial: `<path class="neat-glass-liquid" d="M23 21c0 6 4 10 9 10s9-4 9-10H23Z"/><path class="neat-glass-outline" d="M22 13h20c0 10-4 18-10 18s-10-8-10-18ZM32 31v19M23 52h18"/><path class="neat-glass-detail" d="M23 20h18"/>`,
    shot: `<path class="neat-glass-liquid" d="M23 27h18l-2 17H25Z"/><path class="neat-glass-outline" d="M20 18h24l-3 32H23Z"/><path class="neat-glass-detail" d="M22 26h20"/>`,
    bowl: `<path class="neat-glass-liquid" d="M15 29h34c-2 9-8 14-17 14s-15-5-17-14Z"/><path class="neat-glass-outline" d="M12 24h40c-2 13-9 20-20 20S14 37 12 24ZM22 44l-2 6h24l-2-6"/><path class="neat-glass-detail" d="M15 29h34"/>`
  };

  function getGlasswareSpec(entry, item) {
    const id = item.id;
    if (["jw-black-label", "rittenhouse-rye", "jd-bonded-rye", "jim-beam-black", "jameson-irish-whiskey", "moonshine-original"].includes(id)) {
      return { shape: "glencairn", label: "Glencairn / Stemmed Glencairn" };
    }
    if (["four-pillars-navy-strength-gin", "monkey-47-dry-gin", "the-botanist-gin", "pisco", "giffard-cachaca-thoquino"].includes(id)) {
      return { shape: "glencairn-stem", label: "Glencairn with Stem" };
    }
    if (["otard-xo-gold-cognac", "hennessy-vsop-cognac", "mount-gay-black-barrel", "drambuie", "grand-marnier"].includes(id)) {
      return { shape: "snifter", label: "Tulip Snifter" };
    }
    if (["codigo-1530-reposado-cristalino", "teremana-tequila-anejo", "topanito-mezcal-artesanal-espadin", "teremana-tequila"].includes(id)) {
      return { shape: "copita", label: "Copita / Stemmed Glencairn" };
    }
    if (["choya-rokkonshojo-sake", "lillet-blanc", "martini-rosso", "martini-extra-dry"].includes(id)) {
      return { shape: "wine", label: "Chilled Wine Glass" };
    }
    if (["makgeolli"].includes(id)) {
      return { shape: "bowl", label: "Ceramic Bowl" };
    }
    if (["kawashima-sake", "tsipouro-tyrnavou", "baijiu", "soju", "jagermeister"].includes(id)) {
      return { shape: "shot", label: "Ochoko / Tasting Cup" };
    }
    return { shape: "cordial", label: "Cordial / Digestif Glass" };
  }

  function getWaterDripSpec(item) {
    switch (item.id) {
      case "rittenhouse-rye":
      case "jd-bonded-rye":
        return { required: true, label: "Add 2–4 drops spring water (Barsoul drip bottle)" };
      case "jw-black-label":
        return { required: true, label: "Add 2–3 drops spring water (Barsoul drip bottle)" };
      case "four-pillars-navy-strength-gin":
        return { required: true, label: "Add 3–5 drops spring water (Barsoul drip bottle)" };
      case "jim-beam-black":
      case "jameson-irish-whiskey":
      case "moonshine-original":
      case "topanito-mezcal-artesanal-espadin":
        return { required: false, label: "Optional: 1–2 drops spring water (Barsoul drip bottle)" };
      default:
        return null;
    }
  }

  const NEAT_SIPPER_ENTRIES = [
    // --- SHOULD BE ENJOYED NEAT ---
    {
      inventoryId: "otard-xo-gold-cognac",
      tier: "should",
      group: "Spirits",
      serve: "Room temp in a tulip or snifter glass",
      whyNeat: "Long-aged XO Cognac with layered dried fruit, toasted oak, and candied orange peel that are best savoured undiluted."
    },
    {
      inventoryId: "hennessy-vsop-cognac",
      tier: "should",
      group: "Spirits",
      serve: "Room temp in a snifter or rocks glass",
      whyNeat: "Balanced VSOP Cognac with orchard fruit, vanilla, and gentle oak warmth—built for slow after-dinner sipping."
    },
    {
      inventoryId: "jw-black-label",
      tier: "should",
      group: "Spirits",
      serve: "Neat or with 2–3 drops of spring water",
      whyNeat: "12-year blended Scotch with dark fruit, malt, and gentle peat smoke; a tiny drop of water opens the aromatics."
    },
    {
      inventoryId: "rittenhouse-rye",
      tier: "should",
      group: "Spirits",
      serve: "Neat or with a few drops of water",
      whyNeat: "100-proof bottled-in-bond straight rye with peppery spice, caramel, and oak structure that rewards neat tasting."
    },
    {
      inventoryId: "jd-bonded-rye",
      tier: "should",
      group: "Spirits",
      serve: "Neat or with a few drops of water",
      whyNeat: "Bold 50% ABV rye with cracked black pepper and baking spice; high proof carries rich flavour without mixers."
    },
    {
      inventoryId: "jim-beam-black",
      tier: "should",
      group: "Spirits",
      serve: "Neat in a rocks glass",
      whyNeat: "Extra-aged Kentucky bourbon with approachable caramel, vanilla, and toasted oak."
    },
    {
      inventoryId: "jameson-irish-whiskey",
      tier: "should",
      group: "Spirits",
      serve: "Neat in a rocks or tasting glass",
      whyNeat: "Triple-distilled Irish whiskey—soft, honeyed, and smooth enough to sip effortlessly neat."
    },
    {
      inventoryId: "mount-gay-black-barrel",
      tier: "should",
      group: "Spirits",
      serve: "Room temp in a snifter or rocks glass",
      whyNeat: "Double-cask Barbados rum finished in charred bourbon barrels; delivers toffee, warm spice, and oak depth neat."
    },
    {
      inventoryId: "codigo-1530-reposado-cristalino",
      tier: "should",
      group: "Spirits",
      serve: "Neat in a copita or tulip glass",
      whyNeat: "Oak-aged reposado tequila filtered to crystal clarity—silky agave, vanilla, and oak meant for sipping, not shooting."
    },
    {
      inventoryId: "teremana-tequila-anejo",
      tier: "should",
      group: "Spirits",
      serve: "Neat in a rocks or tasting glass",
      whyNeat: "Rich roasted agave mellowed in oak barrels with warm vanilla and spice."
    },
    {
      inventoryId: "topanito-mezcal-artesanal-espadin",
      tier: "should",
      group: "Spirits",
      serve: "Neat in a copita (with an orange slice on the side)",
      whyNeat: "Artisanal 52% ABV Espadín mezcal is traditionally sipped in tiny 'besitos' (little kisses) to appreciate smoke, minerality, and agave."
    },
    {
      inventoryId: "choya-rokkonshojo-sake",
      tier: "should",
      group: "Fortified & Fermented",
      serve: "Chilled neat (8–12°C) in a wine glass or ochoko",
      whyNeat: "Fragrant Junmai Ginjo sake—chilling neat preserves its delicate floral and orchard-fruit aromatics."
    },
    {
      inventoryId: "kawashima-sake",
      tier: "should",
      group: "Fortified & Fermented",
      serve: "Neat chilled or gently warmed (40–45°C)",
      whyNeat: "Traditional Junmai rice sake with clean umami and a dry finish; shines neat alongside food."
    },
    {
      inventoryId: "amaro-nonino",
      tier: "should",
      group: "Fortified & Fermented",
      serve: "Neat at cool room temp after dinner",
      whyNeat: "Grappa-based alpine amaro with bitter orange, saffron, and honeyed herbs—one of Italy's finest neat digestifs."
    },
    {
      inventoryId: "fernet-branca",
      tier: "should",
      group: "Fortified & Fermented",
      serve: "Neat in a small digestif glass",
      whyNeat: "Intensely herbal 27-botanical digestif (mint, myrrh, gentian); classically poured neat as a post-meal palate reset."
    },
    {
      inventoryId: "amaro-averna",
      tier: "should",
      group: "Fortified & Fermented",
      serve: "Neat or chilled neat with an orange peel",
      whyNeat: "Velvety Sicilian amaro balancing bitter citrus peel, caramel, and Mediterranean herbs."
    },
    {
      inventoryId: "drambuie",
      tier: "should",
      group: "Liqueurs",
      serve: "Neat in a snifter after dinner",
      whyNeat: "Aged Scotch whisky infused with heather honey and warm spices—originally crafted as a neat after-dinner liqueur."
    },
    {
      inventoryId: "grand-marnier",
      tier: "should",
      group: "Liqueurs",
      serve: "Room temp in a snifter",
      whyNeat: "Built on fine Cognac and bitter orange essence; drinks like an orange-kissed brandy neat."
    },
    {
      inventoryId: "green-chartreuse",
      tier: "should",
      group: "Liqueurs",
      serve: "Neat or chilled neat in a small cordial glass",
      whyNeat: "55% ABV monastic elixir of 130 herbs and plants—extraordinary complexity when sipped slowly neat."
    },
    {
      inventoryId: "yellow-chartreuse",
      tier: "should",
      group: "Liqueurs",
      serve: "Chilled neat in a cordial glass",
      whyNeat: "Softer, honey-and-saffron sibling to Green Chartreuse; gentle and aromatic neat after dinner."
    },
    {
      inventoryId: "tsipouro-tyrnavou",
      tier: "should",
      group: "Spirits",
      serve: "Chilled neat in a small glass with meze",
      whyNeat: "Greek grape pomace distillate traditionally sipped neat at the table with savoury plates."
    },
    {
      inventoryId: "baijiu",
      tier: "should",
      group: "Spirits",
      serve: "Room temp in tiny ceremonial cups",
      whyNeat: "52% ABV strong-aroma Chinese grain spirit meant to be sipped neat in small pours alongside rich dishes."
    },

    // --- COULD BE ENJOYED NEAT ---
    {
      inventoryId: "monkey-47-dry-gin",
      tier: "could",
      group: "Spirits",
      serve: "Neat or slightly chilled in a tasting glass",
      whyNeat: "47 botanicals—including lingonberries and spruce—give it rare aromatic depth for a gin worth nosing and sipping neat."
    },
    {
      inventoryId: "the-botanist-gin",
      tier: "could",
      group: "Spirits",
      serve: "Chilled neat in a small glass",
      whyNeat: "22 hand-foraged Islay botanicals make this unusually soft, floral, and clean on its own."
    },
    {
      inventoryId: "four-pillars-navy-strength-gin",
      tier: "could",
      group: "Spirits",
      serve: "Neat with a few drops of cold water",
      whyNeat: "At 58.8% ABV it packs intense native finger lime, ginger, and turmeric—a splash of water unlocks a vivid neat tasting."
    },
    {
      inventoryId: "teremana-tequila",
      tier: "could",
      group: "Spirits",
      serve: "Neat in a copita or rocks glass",
      whyNeat: "Clean 100% highlands agave blanco with bright citrus and pepper; pleasant to sip neat if you enjoy pure agave."
    },
    {
      inventoryId: "pisco",
      tier: "could",
      group: "Spirits",
      serve: "Cool room temp in a tulip glass",
      whyNeat: "Unaged, aromatic Quebranta grape spirit distilled to proof—sipped neat in Peru to showcase pure grape character."
    },
    {
      inventoryId: "giffard-cachaca-thoquino",
      tier: "could",
      group: "Spirits",
      serve: "Neat in a small tasting glass",
      whyNeat: "Fresh-cut sugarcane spirit with grassy, floral notes; enjoyable neat as an introduction to agricole-style spirits."
    },
    {
      inventoryId: "moonshine-original",
      tier: "could",
      group: "Spirits",
      serve: "Neat or with 1–2 drops of spring water",
      whyNeat: "At 93 proof (46.5% ABV), this unaged grain spirit delivers clean sweet-corn aroma, warm grain texture, and a surprisingly smooth finish worth tasting neat."
    },
    {
      inventoryId: "frangelico",
      tier: "could",
      group: "Liqueurs",
      serve: "Neat or chilled neat after dinner",
      whyNeat: "Sweet roasted hazelnut, vanilla, and cocoa—works as a nutty, low-ABV dessert pour."
    },
    {
      inventoryId: "disaronno-amaretto",
      tier: "could",
      group: "Liqueurs",
      serve: "Neat or chilled neat",
      whyNeat: "Classic sweet almond-and-apricot kernel digestif for a dessert-style neat pour."
    },
    {
      inventoryId: "kahlua",
      tier: "could",
      group: "Liqueurs",
      serve: "Neat or chilled neat",
      whyNeat: "Rich roasted coffee and sugarcane sweetness; easy to sip as an after-dinner coffee treat."
    },
    {
      inventoryId: "baileys-irish-cream",
      tier: "could",
      group: "Liqueurs",
      serve: "Chilled neat straight from the fridge",
      whyNeat: "Velvety Irish whiskey and cream liqueur—best poured cold and neat like a liquid dessert."
    },
    {
      inventoryId: "jagermeister",
      tier: "could",
      group: "Liqueurs",
      serve: "Freezer-chilled neat (-18°C)",
      whyNeat: "56 herbs and spices mellow out when served ice-cold neat as a brisk herbal digestif."
    },
    {
      inventoryId: "lillet-blanc",
      tier: "could",
      group: "Fortified & Fermented",
      serve: "Well chilled neat with an orange twist",
      whyNeat: "French wine aperitif with candied orange and honey—traditionally sipped chilled before dinner."
    },
    {
      inventoryId: "martini-rosso",
      tier: "could",
      group: "Fortified & Fermented",
      serve: "Chilled neat with an orange slice",
      whyNeat: "Sweet red Italian vermouth is a classic low-ABV European aperitivo when served cold on its own."
    },
    {
      inventoryId: "martini-extra-dry",
      tier: "could",
      group: "Fortified & Fermented",
      serve: "Well chilled neat with a lemon twist",
      whyNeat: "Crisp, herbal dry vermouth makes a light, brisk pre-dinner sipper when thoroughly chilled."
    },
    {
      inventoryId: "soju",
      tier: "could",
      group: "Spirits",
      serve: "Chilled neat in small shot glasses",
      whyNeat: "Ultra-smooth 25% ABV Korean grain spirit traditionally poured cold and neat alongside meals."
    },
    {
      inventoryId: "makgeolli",
      tier: "could",
      group: "Fortified & Fermented",
      serve: "Gently swirled, chilled neat in a bowl",
      whyNeat: "Lightly sparkling, tangy unfiltered rice wine (6% ABV) meant to be enjoyed chilled and unadulterated."
    }
  ];

  function create(deps) {
    let container = null;
    let tierFilter = "all";
    let stockFilter = "in-stock";
    let groupFilter = "all";
    let triedFilter = "all";

    const escapeHTML = deps.escapeHTML;
    const getInventory = deps.getInventory;
    const getDrinkStatus = deps.getDrinkStatus || (() => ({}));
    const toggleDrinkStatus = deps.toggleDrinkStatus || (() => {});
    const getDisplayName = deps.getDisplayName || (item => item.name);

    function isNeatTried(itemId) {
      return Boolean(getDrinkStatus(`neat:${itemId}`).tried);
    }

    function isNeatFavorite(itemId) {
      return Boolean(getDrinkStatus(`neat:${itemId}`).favorite);
    }

    function getStatusBadge(item) {
      if (!item) return { label: "Not in catalog", cls: "neat-badge-missing" };
      if (item.inStock && item.incoming) return { label: "In Stock (+ Incoming)", cls: "neat-badge-stock" };
      if (item.inStock) return { label: "In Stock", cls: "neat-badge-stock" };
      if (item.incoming) return { label: "Incoming", cls: "neat-badge-incoming" };
      return { label: "To Buy", cls: "neat-badge-buy" };
    }

    function matchesStock(item) {
      if (!item) return false;
      if (stockFilter === "all") return true;
      if (stockFilter === "in-stock") return Boolean(item.inStock);
      if (stockFilter === "incoming") return Boolean(item.incoming);
      return true;
    }

    function getNeatInstructions(entry, item) {
      const abv = Number(item.abv || 0);
      if (item.id === "topanito-mezcal-artesanal-espadin" || item.id === "codigo-1530-reposado-cristalino" || item.id === "teremana-tequila-anejo" || item.id === "teremana-tequila") {
        return "Pour 30–45 ml into a copita or stemmed Glencairn. Nose gently above the rim (don't inhale deeply), take tiny 'besito' sips, and let the agave coat your palate before swallowing. Use 1–2 drops of spring water from your Barsoul drip bottle only if 52% ABV feels hot.";
      }
      if (item.id === "choya-rokkonshojo-sake" || item.id === "kawashima-sake") {
        return "Pour 60–90 ml into a chilled white-wine glass or ochoko cup. Swirl lightly to lift rice and floral aromas, then sip slowly alongside light savoury bites.";
      }
      if (item.id === "makgeolli") {
        return "Gently invert or swirl the bottle to suspend the rice sediment, chill well, pour into a ceramic bowl or wide tumbler, and drink fresh.";
      }
      if (item.id === "four-pillars-navy-strength-gin") {
        return "Pour 30 ml into a stemmed Glencairn, nose lightly, and take a tiny first sip. Add 3–5 drops of spring water from your Barsoul drip bottle to tame the 58.8% ABV and unlock finger lime, ginger, and turmeric.";
      }
      if (item.id === "jw-black-label" || item.id === "rittenhouse-rye" || item.id === "jd-bonded-rye" || item.id === "jim-beam-black" || item.id === "jameson-irish-whiskey") {
        const drops = abv >= 50 ? "2–4 drops" : "1–3 drops";
        return `Pour 30–45 ml into a Glencairn (or stemmed Glencairn). Nose with lips slightly parted, taste a small first sip neat, then add ${drops} of spring water from your Barsoul drip bottle to open the oak, spice, and fruit aromatics.`;
      }
      if (abv >= 50) {
        return "Pour 30–45 ml neat. Nose with your lips slightly parted so alcohol vapour doesn't numb your senses. Sip in small drops, and optionally add 2–3 drops of spring water from your Barsoul drip bottle to open the aromatics.";
      }
      if (entry.serve.toLowerCase().includes("chilled") || entry.serve.toLowerCase().includes("fridge") || entry.serve.toLowerCase().includes("freezer")) {
        return "Chill the bottle (and glass) beforehand—no ice needed. Pour 45–60 ml (or 30 ml for high-proof digestifs) and sip slowly while cold.";
      }
      if (entry.group === "Liqueurs" || entry.group === "Fortified & Fermented") {
        return "Pour 30–45 ml into a small cordial, digestif, or snifter glass after a meal. Sip slowly in small tastes so the herbal, citrus, or roasted notes unfold without overwhelming sweetness.";
      }
      return "Pour 30–45 ml into a tulip snifter or Glencairn at room temperature. Swirl gently, nose briefly, and take small sips—letting the spirit coat your palate for a few seconds before swallowing.";
    }

    function renderCard(entry, item) {
      const name = getDisplayName(item);
      const status = getStatusBadge(item);
      const abvText = item.abv ? `${item.abv}% ABV` : (item.proof || "—");
      const reserveBadge = item.premium ? `<span class="neat-badge-reserve">✦ Reserve</span>` : "";
      const tierLabel = entry.tier === "should" ? "Should Sip Neat" : "Could Sip Neat";
      const tierCls = entry.tier === "should" ? "neat-tier-should" : "neat-tier-could";
      const howTo = entry.howTo || getNeatInstructions(entry, item);
      const glassSpec = getGlasswareSpec(entry, item);
      const glassSvg = `<svg class="neat-glass-svg" viewBox="0 0 64 64" role="img" aria-label="${escapeHTML(glassSpec.label)}">${NEAT_GLASS_SVGS[glassSpec.shape] || NEAT_GLASS_SVGS.glencairn}</svg>`;
      const waterSpec = getWaterDripSpec(item);
      const waterBadge = waterSpec
        ? `<div class="neat-water-pill ${waterSpec.required ? "is-required" : "is-optional"}">💧 ${escapeHTML(waterSpec.label)}</div>`
        : "";
      const tried = isNeatTried(item.id);
      const favorite = isNeatFavorite(item.id);

      return `
        <article class="neat-card ${item.inStock ? "is-in-stock" : "is-out-of-stock"}${tried ? " is-tried" : ""}${favorite ? " is-favorite" : ""}">
          <div class="neat-card-top">
            <span class="neat-tier-pill ${tierCls}">${tierLabel}</span>
            <span class="neat-status-badge ${status.cls}">${escapeHTML(status.label)}</span>
          </div>
          <div class="neat-card-header-row">
            <div class="neat-card-glass-box" title="${escapeHTML(glassSpec.label)}">
              ${glassSvg}
              <span class="neat-glass-name">${escapeHTML(glassSpec.label)}</span>
            </div>
            <div class="neat-card-title-col">
              <h3 class="neat-card-title">${escapeHTML(name)}</h3>
              <div class="neat-card-meta">
                <span>${escapeHTML(entry.group)}</span>
                <span>•</span>
                <span>${escapeHTML(abvText)}</span>
                ${reserveBadge}
              </div>
            </div>
          </div>
          ${waterBadge}
          <p class="neat-card-serve"><strong>Best serve:</strong> ${escapeHTML(entry.serve)}</p>
          <p class="neat-card-why">${escapeHTML(entry.whyNeat)}</p>
          <p class="neat-card-howto"><strong>How to enjoy:</strong> ${escapeHTML(howTo)}</p>
          <div class="neat-card-actions">
            <button type="button" class="status-action neat-tried-btn ${favorite ? "active" : ""}" data-neat-favorite="${escapeHTML(item.id)}" aria-pressed="${favorite}">
              ${favorite ? "★ Favorited" : "☆ Favorite"}
            </button>
            <button type="button" class="status-action neat-tried-btn ${tried ? "active" : ""}" data-neat-tried="${escapeHTML(item.id)}" aria-pressed="${tried}">
              ${tried ? "✓ Tried neat" : "Mark as tried"}
            </button>
          </div>
        </article>
      `;
    }

    function renderSection(title, subtitle, entries) {
      if (!entries.length) return "";
      return `
        <section class="neat-section-block">
          <div class="neat-section-heading">
            <h2>${escapeHTML(title)} <span>(${entries.length})</span></h2>
            <p>${escapeHTML(subtitle)}</p>
          </div>
          <div class="neat-grid">
            ${entries.map(({ entry, item }) => renderCard(entry, item)).join("")}
          </div>
        </section>
      `;
    }

    function render() {
      if (!container) return;
      const inventory = getInventory() || [];
      const byId = new Map(inventory.map(item => [item.id, item]));

      const hydrated = NEAT_SIPPER_ENTRIES
        .map(entry => ({ entry, item: byId.get(entry.inventoryId) }))
        .filter(({ item }) => Boolean(item));

      const inStockCount = hydrated.filter(({ item }) => item.inStock).length;
      const shouldInStock = hydrated.filter(({ entry, item }) => entry.tier === "should" && item.inStock).length;
      const couldInStock = hydrated.filter(({ entry, item }) => entry.tier === "could" && item.inStock).length;
      const triedCount = hydrated.filter(({ item }) => isNeatTried(item.id)).length;
      const favoriteCount = hydrated.filter(({ item }) => isNeatFavorite(item.id)).length;

      const filtered = hydrated.filter(({ entry, item }) => {
        if (tierFilter !== "all" && entry.tier !== tierFilter) return false;
        if (groupFilter !== "all" && entry.group !== groupFilter) return false;
        if (!matchesStock(item)) return false;
        if (triedFilter === "favorites" && !isNeatFavorite(item.id)) return false;
        if (triedFilter === "tried" && !isNeatTried(item.id)) return false;
        if (triedFilter === "untried" && isNeatTried(item.id)) return false;
        return true;
      });

      const shouldEntries = filtered.filter(({ entry }) => entry.tier === "should");
      const couldEntries = filtered.filter(({ entry }) => entry.tier === "could");

      const emptyHtml = filtered.length ? "" : `
        <div class="neat-empty">
          <h3>No bottles match these filters</h3>
          <p>Try switching the stock filter to <strong>All Bottles</strong> or clearing the category filter.</p>
        </div>
      `;

      container.innerHTML = `
        <div class="neat-page">
          <header class="neat-header">
            <div class="neat-header-copy">
              <span class="neat-eyebrow">Pure Pour Guide</span>
              <h2>Spirits &amp; Liqueurs to Enjoy Neat</h2>
              <p>Identify which bottles on your shelf are crafted to be sipped undiluted—and which expressive gins, liqueurs, and aperitifs also reward a neat pour.</p>
            </div>
            <div class="neat-kpis">
              <div class="neat-kpi"><strong>${shouldInStock}</strong><span>Should Sip Neat (In Stock)</span></div>
              <div class="neat-kpi"><strong>${couldInStock}</strong><span>Could Sip Neat (In Stock)</span></div>
              <div class="neat-kpi"><strong>${inStockCount}</strong><span>Total Ready to Pour</span></div>
              <div class="neat-kpi"><strong>${triedCount} / ${hydrated.length}</strong><span>Tried Neat</span></div>
              <div class="neat-kpi"><strong>${favoriteCount}</strong><span>Favorites</span></div>
            </div>
          </header>

          <section class="neat-guide" aria-label="How to enjoy a drink neat">
            <div class="neat-guide-heading">
              <h3>How to Enjoy a Drink Neat</h3>
              <p>“Neat” means poured straight from the bottle with no ice, mixers, or dilution. Follow these four steps to get the most flavour without palate burn:</p>
            </div>
            <div class="neat-guide-steps">
              <div class="neat-guide-step">
                <span class="neat-step-num">1</span>
                <div>
                  <strong>Pour Small &amp; Match the Glass</strong>
                  <p>Start with 30–45 ml (1–1.5 oz). Use your Glencairn or stemmed Glencairn for whisky and aromatic spirits, a snifter for Cognac/aged rum, a copita for agave, and chilled wine or cordial glasses for sake and digestifs.</p>
                </div>
              </div>
              <div class="neat-guide-step">
                <span class="neat-step-num">2</span>
                <div>
                  <strong>Nose Gently, Lips Parted</strong>
                  <p>Swirl lightly and hold the glass a few centimetres from your nose with your mouth slightly open. Short, gentle sniffs let you catch fruit, oak, and herbs without stinging alcohol vapour.</p>
                </div>
              </div>
              <div class="neat-guide-step">
                <span class="neat-step-num">3</span>
                <div>
                  <strong>Take Tiny “Coating” Sips</strong>
                  <p>Sip just enough to wet your tongue (especially for 45–58.8% ABV pours). Let it rest for 3–5 seconds so your palate adjusts before swallowing—the second sip always tastes smoother than the first.</p>
                </div>
              </div>
              <div class="neat-guide-step">
                <span class="neat-step-num">4</span>
                <div>
                  <strong>Water Drops (Barsoul Drip Bottle)</strong>
                  <p>Taste the spirit neat first, then use your Barsoul spring-water drip bottle to add 2–4 drops to whiskies or high-proof spirits (50%+ ABV) to tame alcohol heat and unlock hidden aromas.</p>
                </div>
              </div>
            </div>
          </section>

          <div class="neat-controls" role="region" aria-label="Neat sippers filters">
            <div class="neat-filter-group">
              <span class="neat-filter-label">Tier</span>
              <div class="neat-pills">
                <button type="button" class="neat-pill ${tierFilter === "all" ? "active" : ""}" data-neat-tier="all">All</button>
                <button type="button" class="neat-pill ${tierFilter === "should" ? "active" : ""}" data-neat-tier="should">Should Be Neat</button>
                <button type="button" class="neat-pill ${tierFilter === "could" ? "active" : ""}" data-neat-tier="could">Could Be Neat</button>
              </div>
            </div>

            <div class="neat-filter-group">
              <span class="neat-filter-label">Stock</span>
              <div class="neat-pills">
                <button type="button" class="neat-pill ${stockFilter === "in-stock" ? "active" : ""}" data-neat-stock="in-stock">In Stock</button>
                <button type="button" class="neat-pill ${stockFilter === "incoming" ? "active" : ""}" data-neat-stock="incoming">Incoming</button>
                <button type="button" class="neat-pill ${stockFilter === "all" ? "active" : ""}" data-neat-stock="all">All Bottles</button>
              </div>
            </div>

            <div class="neat-filter-group">
              <span class="neat-filter-label">Type</span>
              <div class="neat-pills">
                <button type="button" class="neat-pill ${groupFilter === "all" ? "active" : ""}" data-neat-group="all">All Types</button>
                <button type="button" class="neat-pill ${groupFilter === "Spirits" ? "active" : ""}" data-neat-group="Spirits">Spirits</button>
                <button type="button" class="neat-pill ${groupFilter === "Liqueurs" ? "active" : ""}" data-neat-group="Liqueurs">Liqueurs</button>
                <button type="button" class="neat-pill ${groupFilter === "Fortified & Fermented" ? "active" : ""}" data-neat-group="Fortified & Fermented">Fortified &amp; Fermented</button>
              </div>
            </div>

            <div class="neat-filter-group">
              <span class="neat-filter-label">Progress</span>
              <div class="neat-pills">
                <button type="button" class="neat-pill ${triedFilter === "all" ? "active" : ""}" data-neat-progress="all">All</button>
                <button type="button" class="neat-pill ${triedFilter === "favorites" ? "active" : ""}" data-neat-progress="favorites">★ Favorites</button>
                <button type="button" class="neat-pill ${triedFilter === "tried" ? "active" : ""}" data-neat-progress="tried">Tried</button>
                <button type="button" class="neat-pill ${triedFilter === "untried" ? "active" : ""}" data-neat-progress="untried">Not Tried</button>
              </div>
            </div>
          </div>

          ${emptyHtml}
          ${renderSection("Should Be Enjoyed Neat", "Aged spirits, artisanal agave, sakes, and traditional digestifs crafted to shine undiluted.", shouldEntries)}
          ${renderSection("Could Be Enjoyed Neat", "Botanical gins, dessert liqueurs, and aperitifs that are great in cocktails but also reward a neat or chilled pour.", couldEntries)}
        </div>
      `;
    }

    function setup(target) {
      container = target;
      if (!container || container.dataset.neatReady) return;
      container.dataset.neatReady = "true";
      container.addEventListener("click", event => {
        const tierBtn = event.target.closest("[data-neat-tier]");
        if (tierBtn) {
          tierFilter = tierBtn.getAttribute("data-neat-tier");
          render();
          container.querySelector(`[data-neat-tier="${tierFilter}"]`)?.focus();
          return;
        }
        const stockBtn = event.target.closest("[data-neat-stock]");
        if (stockBtn) {
          stockFilter = stockBtn.getAttribute("data-neat-stock");
          render();
          container.querySelector(`[data-neat-stock="${stockFilter}"]`)?.focus();
          return;
        }
        const groupBtn = event.target.closest("[data-neat-group]");
        if (groupBtn) {
          groupFilter = groupBtn.getAttribute("data-neat-group");
          render();
          container.querySelector(`[data-neat-group="${groupFilter}"]`)?.focus();
          return;
        }
        const progressBtn = event.target.closest("[data-neat-progress]");
        if (progressBtn) {
          triedFilter = progressBtn.getAttribute("data-neat-progress");
          render();
          container.querySelector(`[data-neat-progress="${triedFilter}"]`)?.focus();
          return;
        }
        const favoriteBtn = event.target.closest("[data-neat-favorite]");
        if (favoriteBtn) {
          const id = favoriteBtn.getAttribute("data-neat-favorite");
          toggleDrinkStatus(`neat:${id}`, "favorite");
          container.querySelector(`[data-neat-favorite="${id}"]`)?.focus();
          return;
        }
        const triedBtn = event.target.closest("[data-neat-tried]");
        if (triedBtn) {
          const id = triedBtn.getAttribute("data-neat-tried");
          toggleDrinkStatus(`neat:${id}`, "tried");
          container.querySelector(`[data-neat-tried="${id}"]`)?.focus();
        }
      });
    }

    return { setup, render, NEAT_SIPPER_ENTRIES };
  }

  root.BoonBarNeatSippers = { create, NEAT_SIPPER_ENTRIES };
  if (typeof module !== "undefined" && module.exports) module.exports = root.BoonBarNeatSippers;
})(typeof window !== "undefined" ? window : globalThis);

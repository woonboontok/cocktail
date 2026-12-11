/* Curated guide to spirits, liqueurs, and fortified wines that should or could be enjoyed neat. */
(function (root) {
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

    const escapeHTML = deps.escapeHTML;
    const getInventory = deps.getInventory;
    const getDisplayName = deps.getDisplayName || (item => item.name);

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
        return "Pour 30–45 ml into a copita or small rocks glass. Nose gently above the rim (don't inhale deeply), take tiny 'besito' sips, and let the agave coat your palate before swallowing. Keep a glass of still water nearby.";
      }
      if (item.id === "choya-rokkonshojo-sake" || item.id === "kawashima-sake") {
        return "Pour 60–90 ml into a chilled white-wine glass or ochoko cup. Swirl lightly to lift rice and floral aromas, then sip slowly alongside light savoury bites.";
      }
      if (item.id === "makgeolli") {
        return "Gently invert or swirl the bottle to suspend the rice sediment, chill well, pour into a ceramic bowl or wide tumbler, and drink fresh.";
      }
      if (item.id === "four-pillars-navy-strength-gin") {
        return "Pour 30 ml into a tasting glass, nose lightly, and take a tiny first sip. Add 3–4 drops of cold still water to tame the 58.8% ABV and unlock finger lime, ginger, and turmeric.";
      }
      if (abv >= 50) {
        return "Pour 30–45 ml neat. Nose with your lips slightly parted so alcohol vapour doesn't numb your senses. Sip in small drops, and optionally add 2–3 drops of room-temp spring water to open the aromatics.";
      }
      if (entry.serve.toLowerCase().includes("chilled") || entry.serve.toLowerCase().includes("fridge") || entry.serve.toLowerCase().includes("freezer")) {
        return "Chill the bottle (and glass) beforehand—no ice needed. Pour 45–60 ml (or 30 ml for high-proof digestifs) and sip slowly while cold.";
      }
      if (entry.group === "Liqueurs" || entry.group === "Fortified & Fermented") {
        return "Pour 30–45 ml into a small cordial, digestif, or snifter glass after a meal. Sip slowly in small tastes so the herbal, citrus, or roasted notes unfold without overwhelming sweetness.";
      }
      return "Pour 30–45 ml into a tulip, Glencairn, or rocks glass at room temperature. Swirl gently, nose briefly, and take small sips—letting the spirit coat your palate for a few seconds before swallowing.";
    }

    function renderCard(entry, item) {
      const name = getDisplayName(item);
      const status = getStatusBadge(item);
      const abvText = item.abv ? `${item.abv}% ABV` : (item.proof || "—");
      const reserveBadge = item.premium ? `<span class="neat-badge-reserve">✦ Reserve</span>` : "";
      const tierLabel = entry.tier === "should" ? "Should Sip Neat" : "Could Sip Neat";
      const tierCls = entry.tier === "should" ? "neat-tier-should" : "neat-tier-could";
      const howTo = entry.howTo || getNeatInstructions(entry, item);

      return `
        <article class="neat-card ${item.inStock ? "is-in-stock" : "is-out-of-stock"}">
          <div class="neat-card-top">
            <span class="neat-tier-pill ${tierCls}">${tierLabel}</span>
            <span class="neat-status-badge ${status.cls}">${escapeHTML(status.label)}</span>
          </div>
          <h3 class="neat-card-title">${escapeHTML(name)}</h3>
          <div class="neat-card-meta">
            <span>${escapeHTML(entry.group)}</span>
            <span>•</span>
            <span>${escapeHTML(abvText)}</span>
            ${reserveBadge}
          </div>
          <p class="neat-card-serve"><strong>Best serve:</strong> ${escapeHTML(entry.serve)}</p>
          <p class="neat-card-why">${escapeHTML(entry.whyNeat)}</p>
          <p class="neat-card-howto"><strong>How to enjoy:</strong> ${escapeHTML(howTo)}</p>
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

      const filtered = hydrated.filter(({ entry, item }) => {
        if (tierFilter !== "all" && entry.tier !== tierFilter) return false;
        if (groupFilter !== "all" && entry.group !== groupFilter) return false;
        if (!matchesStock(item)) return false;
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
                  <p>Start with 30–45 ml (1–1.5 oz). Use a tulip, Glencairn, or snifter for aged spirits; a copita for agave; and a chilled wine or cordial glass for sake, vermouth, or digestifs.</p>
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
                  <strong>Water Drops &amp; Pacing</strong>
                  <p>Keep a glass of still water on the side to cleanse your palate. For cask- or navy-strength spirits (50%+ ABV), 2–3 drops of room-temperature water can unlock hidden aromas.</p>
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
        }
      });
    }

    return { setup, render, NEAT_SIPPER_ENTRIES };
  }

  root.BoonBarNeatSippers = { create, NEAT_SIPPER_ENTRIES };
  if (typeof module !== "undefined" && module.exports) module.exports = root.BoonBarNeatSippers;
})(typeof window !== "undefined" ? window : globalThis);

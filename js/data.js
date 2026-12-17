/**
 * HOME BAR GUIDE - COMPLETE DATASET
 * Contains Inventory (user bottles & shopping list)
 * and all Cocktails, Mocktails, and Shots.
 */

const INVENTORY_CATEGORIES = {
  spirits: "Base Spirits",
  liqueurs: "Liqueurs & Cordials",
  fortified: "Fortified Wines, Aperitifs & Digestifs",
  sparkling: "Sparkling Wines",
  mixers_sodas: "Mixers, Sodas & Juices",
  bitters_syrups: "Bitters, Syrups & Sweeteners",
  fresh_garnishes: "Fresh Produce, Dairy & Garnishes"
};

const INVENTORY_LAST_UPDATED = "17 December 2026";
const INVENTORY_SYNC_VERSION = "20261217_5";

const INVENTORY_UPDATE_REMOVE_IDS = ["irish-whiskey", "absinthe", "laphroaig-10-year", "cachaca", "gio-prosecco", "zonin-prosecco-brut", "bottega-spumante-venezia"];

const INVENTORY_UPDATE_OVERRIDES = {
  "absolut-citron": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 40, notes: "In stock: Absolut Citron Lemon Flavored Vodka 1000ml (40% ABV). Natural lemon and lime peel infusion; iconic base for Cosmopolitan and Lemon Drop Martini." },
  "prosecco": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 11, refrigerate: "preferred", notes: "In stock: Crisp dry Prosecco / Italian Sparkling Wine (750ml, ~11% ABV). Refrigerate and keep chilled for spritzes and sparkling cocktails." },
  "coarse-salt": { inStock: true, quantity: 1, unit: "pack" },
  "black-pepper": { inStock: true, quantity: 1, unit: "grinder", notes: "Freshly ground black pepper for savory cocktails and Bloody Mary." },
  "agave-syrup": { inStock: true, quantity: 1, unit: "bottle", refrigerate: "preferred" },
  "granulated-sugar": { inStock: true, quantity: 1, unit: "bag" },
  "simple-syrup": { inStock: true, quantity: 1 },
  "chang-soda-water": { inStock: true, quantity: 24, unit: "bottle", refrigerate: "preferred" },
  "whipped-cream": { inStock: true, quantity: 1 },
  "whipping-heavy-cream": { inStock: true, quantity: 1 },
  "egg-white": { inStock: true, quantity: 1 },
  "ice": { inStock: true, quantity: 1 },
  "fresh-espresso": { inStock: true, quantity: 1, unit: "on demand" },
  "cranberry-juice": { inStock: true, quantity: 1, unit: "carton" },
  "hennessy-vsop-cognac": { inStock: true, incoming: false, quantity: 1, unit: "bottle" },
  "premier-french-brandy-napoleon-special-reserve": { inStock: true, quantity: 1, unit: "bottle" },
  "otard-xo-gold-cognac": { inStock: true, quantity: 1, unit: "bottle" },
  "bacardi-superior": { inStock: true, quantity: 2, unit: "bottle" },
  "sambuca": { inStock: true, quantity: 1, unit: "bottle" },
  "goslings-black-seal-151": { inStock: true, incoming: false, quantity: 1, unit: "bottle" },
  "mount-gay-black-barrel": { inStock: true, incoming: false, quantity: 1, unit: "bottle" },
  "topanito-mezcal-artesanal-espadin": { inStock: true, incoming: false, quantity: 1, unit: "bottle" },
  "jagermeister": { inStock: true, incoming: false, quantity: 2, unit: "bottle" },
  "frangelico": { inStock: true, incoming: false, quantity: 1, unit: "bottle" },
  "orgeat-syrup": { inStock: true, incoming: false, quantity: 1, unit: "bottle" },
  "ginger-syrup": { inStock: true, incoming: false, quantity: 1, unit: "bottle", refrigerate: "preferred", notes: "In stock: Laobanniang Bentong Ginger Syrup 500ml, 1 bottle received." },
  "creme-de-cassis": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 15, refrigerate: "preferred", notes: "In stock: L'Heritier Guyot Crème de Cassis de Dijon Blackcurrants Liqueur 700ml, 15% ABV. Refrigerate after opening." },
  "coffee-beans": { inStock: true, incoming: false, quantity: 1, unit: "pack" },
  "fresh-oranges": { inStock: true, quantity: 3, unit: "fruit", notes: "3 fresh navel oranges total: 1 previously listed plus 2 added after the grocery run." },
  "maraschino-liqueur": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 32, notes: "In stock: Luxardo Maraschino Liqueur, 750ml, 32% ABV." },
  "fireball": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 33, notes: "In stock: Fireball Cinnamon Whisky, 750ml, 33% ABV." },
  "tequila-rose": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 15, refrigerate: "preferred", notes: "In stock: Tequila Rose Strawberry Cream Liqueur, 700ml (70cl), 15% ABV. Strawberry cream and Mexican tequila liqueur; keep refrigerated/chilled." },
  "fresh-limes": { inStock: true, quantity: 1, unit: "fruit" },
  "grapefruit-juice": { inStock: true, quantity: 1, unit: "bottle", refrigerate: "must", notes: "Freshly pressed with the food press and stored in a bottle before use. Keep refrigerated." },
  "pineapple-juice": { inStock: true, quantity: 1, unit: "bottle", refrigerate: "must", notes: "Freshly pressed with the food press and stored in a bottle before use. Keep refrigerated." },
  "orange-juice": { inStock: true, quantity: 1, unit: "bottle", refrigerate: "must", notes: "Freshly pressed with the food press and stored in a bottle before use. Keep refrigerated." },
  "lemon-lime-soda": { inStock: true, name: "Schweppes Manao Soda Mini - Lemon Lime", notes: "Lemon-lime-flavoured carbonated soda for cocktails and highballs." },
  "tanqueray-gin": { inStock: true, quantity: 1, unit: "bottle", abv: 43.1, notes: "Tanqueray London Dry Gin, 43.1% ABV, 1 bottle in stock." },
  "pisco": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 41.3, notes: "In stock: BarSol Pisco Primero Quebranta, 41.3% ABV, 700ml. Distilled from 100% Quebranta grapes in Ica Valley, Peru. Essential for Pisco Sour and Pisco Punch." },
  "monkey-47-dry-gin": { inStock: true, incoming: false, quantity: 2, unit: "bottle", notes: "In stock: 2 x 500ml bottles at 47% ABV. Complex Black Forest gin with citrus, spice, and herbal notes; especially expressive in a Bee's Knees, Gin & Tonic, or Negroni." },
  "teremana-tequila": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 40, notes: "Teremana Tequila Blanco, 40% ABV, 1000ml. In stock." },
  "teremana-tequila-anejo": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 40, notes: "Teremana Tequila Añejo, 40% ABV, 1000ml. In stock." },
  "codigo-1530-reposado-cristalino": { inStock: true, incoming: false, quantity: 1, unit: "bottle" },
  "tabasco-sauce": { inStock: true, quantity: 1, unit: "bottle" },
  "fever-tree-ginger-beer": { inStock: true, quantity: 6, unit: "pack" },
  "bundaberg-ginger-beer": { inStock: true },
  "ginger-beer": { inStock: true, aliasOf: "fever-tree-ginger-beer" },
  "fever-tree-indian-tonic": { inStock: true, quantity: 6, unit: "pack" },
  "tonic-water": { inStock: true, aliasOf: "fever-tree-indian-tonic" },
  "midori": { inStock: true, quantity: 1, unit: "bottle" },
  "energy-drink": { inStock: true, quantity: 4, unit: "can" },
  "jameson-irish-whiskey": { inStock: true, incoming: false, quantity: 2, unit: "bottle", abv: 40, notes: "In stock: 2 bottles (including received spare Jameson Irish Whiskey 700ml, 40% ABV)." },
  "disaronno-amaretto": { inStock: true, incoming: false, quantity: 2, unit: "bottle", abv: 28, notes: "In stock: 2 x 700ml bottles at 28% ABV. Iconic Italian almond-flavored amaretto liqueur." },
  "grand-marnier": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 40, notes: "Existing 350ml bottle in stock." },
  "grand-marnier-700ml": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 40, notes: "Received spare Grand Marnier 700ml bottle." },
  "myers-dark-rum": { inStock: true, incoming: false, quantity: 2, unit: "bottle", abv: 40, notes: "2 bottles in stock, including received spare: Myers's Original Dark Rum 750ml." },
  "worcestershire-sauce": { inStock: true, incoming: false, quantity: 1, unit: "bottle", notes: "Lea & Perrins Worcestershire Sauce 150ml. In stock." },
  "tomato-juice": { inStock: true, quantity: 1, unit: "carton", refrigerate: "must", notes: "Tomato juice (seasoned). In stock." },
  "kagome-tomato-juice-no-salt": { inStock: true, quantity: 12, unit: "bottle", refrigerate: "must", notes: "In stock: Kagome Tomato Juice No Salt Added, 12 x 200ml." },
  "fresh-rosemary": { inStock: true, quantity: 1, unit: "bunch", refrigerate: "must", notes: "Fresh rosemary herb leaves. In stock: 1 bunch, refrigerated." },
  "fresh-cucumber": { inStock: true, quantity: 2, unit: "fruit", refrigerate: "must", notes: "Two Japanese cucumbers received and stored cold. Good for cucumber mint cooler, Irish Maid, and gin freshies." },
  "jack-daniels-black-label": { inStock: false, incoming: false, quantity: 0, unit: "bottle", abv: 40, notes: "Out of stock." },
  "the-botanist-gin": { inStock: true, quantity: 1, unit: "bottle" },
  "pere-kermanns-absinthe": { inStock: true, quantity: 1, unit: "bottle" },
  "kawashima-sake": { inStock: true, quantity: 1, unit: "bottle" },
  "choya-rokkonshojo-sake": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 15, notes: "Choya Rokkonshojo Junmai Ginjo Sake, 15% ABV, 720ml. In stock." },
  "soju": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 25, notes: "Soju (Korean spirit), ~25% ABV, 360ml. In stock." },
  "jinro-fruit-soju": { inStock: true, incoming: false, quantity: 2, unit: "bottle", notes: "Two Jinro 360ml fruit-soju bottles: melon and grape flavours." },
  "yakult": { inStock: true, incoming: false, quantity: 1, unit: "pack", refrigerate: "must", notes: "In stock: Yakult Ace Lite probiotic fermented milk drink. Keep refrigerated. Use for Yakult Soju and Yakult Lemon Fizz mocktail." },
  "baijiu": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 52, notes: "Luzhou Laojiao Black Cap Baijiu, 750ml, 52% ABV. In stock." },
  "fresh-mint": { inStock: true, incoming: false, quantity: 1, unit: "bunch", refrigerate: "must", notes: "Fresh mint leaves. In stock: 1 bunch. Keep refrigerated." },
  "beer-lager": { inStock: true, incoming: false, quantity: 2, unit: "bottle", abv: 5.3, notes: "German wheat & lager beers in stock: Erdinger Weissbier and Paulaner (Hefe-Weißbier / Münchner Hell)." },
  "stella-artois": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 5, refrigerate: "preferred", notes: "In stock: Stella Artois Belgian Pilsner, 5.0% ABV. Crisp, clean pilsner for The Spaghett, Somaek, Sake Bomb, and Tequila Chelada." },
  "four-pillars-navy-strength-gin": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 58.8, notes: "In stock: Four Pillars Navy Strength Gin 700ml (58.8% ABV, $85.24). Australian craft gin distilled with native finger lime, fresh ginger, turmeric, whole oranges, and Tasmanian pepperberry." },
  "makgeolli": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 6, notes: "Makgeolli (Korean unfiltered sparkling rice wine), ~6% ABV. Keep refrigerated." },
  "drambuie": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 40, notes: "Drambuie Honeyed Scotch Liqueur, 40% ABV, 700ml. In stock." },
  "amaro-nonino": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 35, notes: "Amaro Nonino Herbal Infusion (Quintessentia), 35% ABV, 700ml. In stock." },
  "chang-lime-soda": { inStock: true, quantity: 4, unit: "bottle", refrigerate: "preferred", notes: "4 bottles of Chang Lime Soda total: 2 previously listed plus 2 added after the grocery run." },
  "maraschino-cherries": { inStock: true, incoming: false, quantity: 1, unit: "jar", refrigerate: "preferred", notes: "1 jar of maraschino cherries, added after the grocery run." },
  "cola": { inStock: true, quantity: 6, unit: "can" },
  "demerara-syrup": { inStock: true, quantity: 1, unit: "bottle" },
  "giffard-cachaca-thoquino": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 40, notes: "In stock: Giffard Cachaça Thoquino, 40% ABV, 700ml. Brazilian fresh-cut sugarcane agricole spirit; grassy, floral, and clean — the premium base for Caipirinha and Brazilian cocktails." },
  "fernet-branca": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 39, refrigerate: "preferred", notes: "In stock: Fernet-Branca Bitters Liqueur, 39% ABV, 700ml. Intensely herbal Italian digestif with 27 botanicals: mint, saffron, bitter myrrh, gentian, and rhubarb. The classic after-dinner bitter and backbone of Hanky Panky, Toronto, and Fernet con Coca." },
  "creme-de-mure": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 16, refrigerate: "preferred", notes: "In stock: Giffard Crème de Mûre (Blackberry Liqueur) 700ml (70cl), 16% ABV. Rich wild blackberry liqueur for Bramble and berry cocktails. Refrigerate after opening." },
  "creme-de-violette": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 16, refrigerate: false, notes: "In stock: Giffard Crème de Violette Liqueur 700ml (70cl), 16% ABV. Fragrant violet blossom liqueur for classic Aviation, Blue Moon, and floral cocktails. No refrigeration needed unless opened." },
  "coconut-cream": { inStock: true, incoming: false, quantity: 1, unit: "can", refrigerate: "must", notes: "In stock: Sweet rich cream of coconut / coconut cream for Piña Colada and tropical drinks. Refrigerate after opening." },
  "fresh-strawberries": { inStock: true, incoming: false, quantity: 1, unit: "pack", refrigerate: "must", notes: "Fresh strawberries; short shelf life; replenish during weekly grocery shopping. Keep refrigerated." },
  "tsipouro-tyrnavou": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 40, notes: "In stock: Tsipouro Tyrnavou, 200ml, 40% ABV." },
  "lawrenny-espresso-martini": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 18, refrigerate: "preferred", notes: "In stock: Lawrenny Espresso Martini, 1000ml, 18% ABV. Shake over ice and serve chilled." },
  "rittenhouse-rye": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 50, notes: "In stock: Rittenhouse Straight Rye Whisky 750ml, 50% ABV (100 Proof). Opened for a Manhattan." },
  "absolut-blue": { inStock: true, incoming: false, quantity: 2, unit: "bottle", abv: 40, notes: "In stock: 2 bottles. Absolut Vodka Original Blue 700ml each (40% ABV)." },
  "moonshine-original": { inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 46.5, notes: "In stock: Moonshine Original Unaged Grain Spirit 93 Proof (46.5% ABV, 700ml). Unaged white corn/grain spirit with fresh sweet-corn aroma, bold warm palate, and smooth grain finish." }
};

const INGREDIENT_GROUPS = {
  "prosecco": {
    label: "Prosecco",
    inventoryIds: ["prosecco"]
  },
  "white-rum": {
    label: "White Rum",
    inventoryIds: ["bacardi-superior"]
  },
  "dark-rum": {
    label: "Dark Rum",
    inventoryIds: ["myers-dark-rum", "mount-gay-black-barrel"]
  },
  "air-mail-rum": {
    label: "Air Mail Rum",
    inventoryIds: ["mount-gay-black-barrel", "bacardi-superior"]
  },
  "casa-blanca-rum": {
    label: "Casa Blanca Rum",
    inventoryIds: ["mount-gay-black-barrel", "bacardi-superior"]
  },
  "tonight-rum": {
    label: "Tonight Not Going Home Rum",
    inventoryIds: ["goslings-black-seal-151", "bacardi-superior", "myers-dark-rum"]
  },
  "overproof-rum": {
    label: "Overproof Rum",
    inventoryIds: ["goslings-black-seal-151"]
  },
  "cachaca": {
    label: "Cachaça",
    inventoryIds: ["giffard-cachaca-thoquino"]
  },
  "gin": {
    label: "Dry & Botanical Gin",
    inventoryIds: ["tanqueray-gin", "the-botanist-gin", "monkey-47-dry-gin", "four-pillars-navy-strength-gin"]
  },
  "vodka": {
    label: "Vodka",
    inventoryIds: ["absolut-blue", "absolut-citron", "smirnoff-red"]
  },
  "neutral-vodka": {
    label: "Neutral Vodka (Unflavored)",
    inventoryIds: ["absolut-blue", "smirnoff-red"]
  },
  "bourbon": {
    label: "Bourbon Whiskey",
    inventoryIds: ["jim-beam-black"]
  },
  "rye-whiskey": {
    label: "Rye Whiskey",
    inventoryIds: ["jd-bonded-rye", "rittenhouse-rye"]
  },
  "rye-bourbon": {
    label: "Rye / Bourbon Whiskey",
    inventoryIds: ["jd-bonded-rye", "rittenhouse-rye", "jim-beam-black", "jack-daniels-black-label"]
  },
  "shot-whiskey": {
    label: "Shot & Mixer Whiskey",
    inventoryIds: ["jameson-irish-whiskey", "jim-beam-black", "jack-daniels-black-label", "jd-bonded-rye", "rittenhouse-rye"]
  },
  "tonight-whiskey": {
    label: "Tonight Not Going Home Whiskey",
    inventoryIds: ["jd-bonded-rye", "rittenhouse-rye", "jim-beam-black", "jw-black-label", "jack-daniels-black-label"]
  },
  "french-75-spirit": {
    label: "French 75 Base Spirit",
    inventoryIds: ["tanqueray-gin", "the-botanist-gin", "monkey-47-dry-gin", "four-pillars-navy-strength-gin", "jim-beam-black", "hennessy-vsop-cognac"]
  },
  "irish-coffee-whiskey": {
    label: "Irish Whiskey / Bourbon",
    inventoryIds: ["jameson-irish-whiskey", "jim-beam-black"]
  },
  "old-fashioned-base": {
    label: "Old Fashioned Base Spirit",
    inventoryIds: [
      "jd-bonded-rye",
      "rittenhouse-rye",
      "jack-daniels-black-label",
      "jim-beam-black",
      "mount-gay-black-barrel",
      "myers-dark-rum",
      "teremana-tequila",
      "teremana-tequila-anejo",
      "codigo-1530-reposado-cristalino",
      "topanito-mezcal-artesanal-espadin",
      "hennessy-vsop-cognac",
      "otard-xo-gold-cognac",
      "premier-french-brandy-napoleon-special-reserve"
    ]
  },
  "old-fashioned-sweetener": {
    label: "Old Fashioned Sweetener",
    inventoryIds: ["simple-syrup", "demerara-syrup", "agave-syrup", "granulated-sugar"]
  },
  "long-island-topper": {
    label: "Long Island / AMF Topper",
    inventoryIds: ["cola", "lemon-lime-soda", "chang-soda-water", "schweppes-ginger-soda"]
  },
  "scotch": {
    label: "Scotch Whisky",
    inventoryIds: ["jw-black-label"]
  },
  "irish-whiskey": {
    label: "Irish Whiskey",
    inventoryIds: ["jameson-irish-whiskey"]
  },
  "moonshine": {
    label: "Moonshine / Unaged Grain Spirit",
    inventoryIds: ["moonshine-original"]
  },
  "tequila": {
    label: "Tequila",
    inventoryIds: ["teremana-tequila", "teremana-tequila-anejo", "codigo-1530-reposado-cristalino"]
  },
  "mezcal": {
    label: "Mezcal",
    inventoryIds: ["topanito-mezcal-artesanal-espadin"]
  },
  "brandy-cognac": {
    label: "Cognac / French Brandy",
    inventoryIds: ["hennessy-vsop-cognac", "otard-xo-gold-cognac", "premier-french-brandy-napoleon-special-reserve"]
  },
  "french-connection-base": {
    label: "Cognac / French Brandy (or Bourbon)",
    inventoryIds: ["hennessy-vsop-cognac", "otard-xo-gold-cognac", "premier-french-brandy-napoleon-special-reserve", "jim-beam-black"]
  },
  "sidecar-base": {
    label: "Sidecar Base Spirit",
    inventoryIds: ["hennessy-vsop-cognac", "otard-xo-gold-cognac", "premier-french-brandy-napoleon-special-reserve", "tsipouro-tyrnavou", "tanqueray-gin", "bacardi-superior", "jim-beam-black"]
  },
  "pisco": {
    label: "Pisco",
    inventoryIds: ["pisco"]
  },
  "pisco-sour-spirit": {
    label: "Pisco / Tsipouro Sour Base",
    inventoryIds: ["pisco", "tsipouro-tyrnavou"]
  },
  "tsipouro": {
    label: "Tsipouro",
    inventoryIds: ["tsipouro-tyrnavou"]
  },
  "triple-sec": {
    label: "Triple Sec / Orange Liqueur",
    inventoryIds: ["cointreau", "grand-marnier", "grand-marnier-700ml", "lumina-triple-sec", "curacao-bleu"]
  },
  "coffee-liqueur": {
    label: "Coffee Liqueur",
    inventoryIds: ["kahlua", "walcher-coffee"]
  },
  "sambuca": {
    label: "White Sambuca",
    inventoryIds: ["sambuca"]
  },
  "amaretto": {
    label: "Amaretto",
    inventoryIds: ["disaronno-amaretto"]
  },
  "hazelnut-liqueur": {
    label: "Hazelnut Liqueur",
    inventoryIds: ["frangelico", "disaronno-amaretto"]
  },
  "irish-cream": {
    label: "Irish Cream",
    inventoryIds: ["baileys-irish-cream"]
  },
  "peach-liqueur": {
    label: "Peach Liqueur",
    inventoryIds: ["hoffmann-peach"]
  },
  "cherry-liqueur": {
    label: "Cherry Liqueur",
    inventoryIds: ["cherry-heering"]
  },
  "elderflower-liqueur": {
    label: "Elderflower Liqueur",
    inventoryIds: ["st-germain"]
  },
  "coconut-rum": {
    label: "Coconut Rum",
    inventoryIds: ["malibu-rum"]
  },
  "herbal-liqueur": {
    label: "Herbal Liqueur",
    inventoryIds: ["jagermeister"]
  },
  "maraschino": {
    label: "Maraschino Liqueur",
    inventoryIds: ["maraschino-liqueur"]
  },
  "creme-de-violette": {
    label: "Crème de Violette",
    inventoryIds: ["creme-de-violette"]
  },
  "creme-de-cassis": {
    label: "Crème de Cassis",
    inventoryIds: ["creme-de-cassis"]
  },
  "creme-de-mure": {
    label: "Crème de Mûre",
    inventoryIds: ["creme-de-mure"]
  },
  "drambuie": {
    label: "Drambuie",
    inventoryIds: ["drambuie"]
  },
  "green-chartreuse": {
    label: "Green Chartreuse",
    inventoryIds: ["green-chartreuse"]
  },
  "yellow-chartreuse": {
    label: "Yellow Chartreuse",
    inventoryIds: ["yellow-chartreuse"]
  },
  "midori": {
    label: "Midori Melon Liqueur",
    inventoryIds: ["midori"]
  },
  "fireball": {
    label: "Cinnamon Whisky",
    inventoryIds: ["fireball"]
  },
  "absinthe": {
    label: "Absinthe",
    inventoryIds: ["pere-kermanns-absinthe"]
  },
  "tequila-rose": {
    label: "Strawberry Cream Liqueur",
    inventoryIds: ["tequila-rose"]
  },
  "dry-vermouth": {
    label: "Dry Vermouth",
    inventoryIds: ["martini-extra-dry"]
  },
  "sweet-vermouth": {
    label: "Sweet Vermouth",
    inventoryIds: ["martini-rosso"]
  },
  "aperol": {
    label: "Aperol",
    inventoryIds: ["aperol"]
  },
  "campari": {
    label: "Campari",
    inventoryIds: ["campari"]
  },
  "lillet-blanc": {
    label: "Lillet Blanc",
    inventoryIds: ["lillet-blanc"]
  },
  "amaro": {
    label: "Amaro",
    inventoryIds: ["amaro-nonino", "amaro-averna", "amaro-montenegro"]
  },
  "fernet-branca": {
    label: "Fernet-Branca",
    inventoryIds: ["fernet-branca"]
  },
  "ginger-beer": {
    label: "Ginger Beer",
    inventoryIds: ["fever-tree-ginger-beer", "bundaberg-ginger-beer"]
  },
  "tonic-water": {
    label: "Tonic Water",
    inventoryIds: ["fever-tree-indian-tonic"]
  },
  "fresh-lime": { label: "Fresh Lime", inventoryIds: ["fresh-limes"] },
  "fresh-lemon": { label: "Fresh Lemon", inventoryIds: ["fresh-lemons"] },
  "fresh-mint": { label: "Fresh Mint", inventoryIds: ["fresh-mint"] },
  "soda-water": { label: "Soda Water", inventoryIds: ["chang-soda-water"] },
  "simple-syrup": { label: "Simple Syrup", inventoryIds: ["simple-syrup"] },
  "demerara-syrup": { label: "Demerara Syrup", inventoryIds: ["demerara-syrup"] },
  "sake": { label: "Sake", inventoryIds: ["kawashima-sake", "choya-rokkonshojo-sake"] },
  "lime-soda": { label: "Lime Soda", inventoryIds: ["chang-lime-soda"] },
  "soju": { label: "Soju", inventoryIds: ["soju", "jinro-fruit-soju"] },
  "baijiu": { label: "Baijiu", inventoryIds: ["baijiu"] },
  "beer": { label: "Beer / Lager / Weissbier", inventoryIds: ["beer-lager", "stella-artois"] },
  "makgeolli": { label: "Makgeolli", inventoryIds: ["makgeolli"] }
};

const RECIPE_SPECIFIC_GROUPS = new Set([
  "old-fashioned-base",
  "old-fashioned-sweetener",
  "french-75-spirit",
  "french-connection-base",
  "sidecar-base",
  "tonight-rum",
  "tonight-whiskey",
  "air-mail-rum",
  "casa-blanca-rum",
  "irish-coffee-whiskey",
  "long-island-topper"
]);

const INGREDIENT_GROUP_BY_INVENTORY_ID = (() => {
  const groups = {};
  // Primary pass: canonical single-spirit/single-type ingredient groups
  Object.entries(INGREDIENT_GROUPS).forEach(([groupId, group]) => {
    if (!RECIPE_SPECIFIC_GROUPS.has(groupId)) {
      (group.inventoryIds || []).forEach(inventoryId => {
        if (!groups[inventoryId]) groups[inventoryId] = groupId;
      });
    }
  });
  // Fallback pass: recipe-specific composite groups for items not covered above
  Object.entries(INGREDIENT_GROUPS).forEach(([groupId, group]) => {
    if (RECIPE_SPECIFIC_GROUPS.has(groupId)) {
      (group.inventoryIds || []).forEach(inventoryId => {
        if (!groups[inventoryId]) groups[inventoryId] = groupId;
      });
    }
  });
  return groups;
})();

// Optimized multi-group mapping configuration (canonical groups first)
const INGREDIENT_GROUPS_BY_INVENTORY_ID = Object.entries(INGREDIENT_GROUPS).reduce((groups, [groupId, group]) => {
  group.inventoryIds.forEach(inventoryId => {
    if (!groups[inventoryId]) groups[inventoryId] = [];
    if (RECIPE_SPECIFIC_GROUPS.has(groupId)) {
      groups[inventoryId].push(groupId);
    } else {
      groups[inventoryId].unshift(groupId);
    }
  });
  return groups;
}, {});

const DEFAULT_INVENTORY = [
  // --- BASE SPIRITS (User In Stock) ---
  { id: "jd-bonded-rye", name: "Jack Daniel's Bonded Rye Tennessee Whiskey", category: "spirits", subCategory: "Whiskey › Tennessee Rye", spiritFamily: "Whiskey", spiritStyle: "Tennessee Rye", inStock: true, abv: 50, notes: "Bold 100-proof rye with cracked pepper, baking spice, and oak." },
  { id: "rittenhouse-rye", name: "Rittenhouse Straight Rye Whisky 750ml (Agent Stock)", category: "spirits", subCategory: "Whiskey › Straight Rye", spiritFamily: "Whiskey", spiritStyle: "Straight Rye", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 50, premium: false, refrigerate: false, notes: "In stock: Rittenhouse Straight Rye Whisky 750ml (Agent Stock), 50% ABV (100 Proof). Classic bartender-favorite Kentucky bottled-in-bond straight rye for Manhattan, Sazerac, and Vieux Carre." },
  { id: "jack-daniels-black-label", name: "Jack Daniel's Black Label Extra Aged Tennessee Whiskey 700ml", category: "spirits", subCategory: "Whiskey › Tennessee", spiritFamily: "Whiskey", spiritStyle: "Tennessee Whiskey", inStock: true, incoming: false, quantity: 1.5, unit: "bottle", abv: 40, notes: "One full 700ml bottle plus one existing bottle about half full (1.5 bottle-equivalents total). Classic charcoal-mellowed Tennessee whiskey with mellow oak, vanilla, and caramel notes." },
  { id: "jim-beam-black", name: "Jim Beam Black Aged Bourbon", category: "spirits", subCategory: "Whiskey › Bourbon", spiritFamily: "Whiskey", spiritStyle: "Bourbon", inStock: true, abv: 43, notes: "Extra-aged Kentucky straight bourbon. Rich caramel and vanilla." },
  { id: "jw-black-label", name: "Johnnie Walker Black Label Scotch Whisky", category: "spirits", subCategory: "Whiskey › Scotch", spiritFamily: "Whiskey", spiritStyle: "Scotch", inStock: true, abv: 40, notes: "12-year blended Scotch whisky with balanced fruit and gentle peat smoke." },
  { id: "moonshine-original", name: "Moonshine Original Unaged Grain Spirit 93 Proof (700ml)", category: "spirits", subCategory: "Whiskey › Unaged Moonshine", spiritFamily: "Whiskey", spiritStyle: "Unaged Grain Spirit", inStock: true, incoming: false, quantity: 1, unit: "bottle", proof: "93 Proof (46.5% ABV)", abv: 46.5, premium: false, refrigerate: false, notes: "In stock: Moonshine Original Unaged Grain Spirit 93 Proof (46.5% ABV, 700ml). Unaged white corn/grain spirit with fresh sweet-corn aroma, bold warm palate, and smooth grain finish." },
  { id: "hennessy-vsop-cognac", name: "Hennessy VSOP Cognac", category: "spirits", subCategory: "Brandy › Cognac", spiritFamily: "Brandy", spiritStyle: "Cognac", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 40, notes: "Rich VSOP cognac with orchard fruit, vanilla, and toasted oak." },
  { id: "premier-french-brandy-napoleon-special-reserve", name: "Premier French Brandy Napoléon Special Reserve", category: "spirits", subCategory: "Brandy › French Brandy", spiritFamily: "Brandy", spiritStyle: "French Brandy", inStock: true, abv: 40, notes: "Classic French brandy with warm spice, dried fruit, and vanilla." },
  { id: "otard-xo-gold-cognac", name: "Otard XO Gold Cognac", category: "spirits", subCategory: "Brandy › Cognac", spiritFamily: "Brandy", spiritStyle: "Cognac", inStock: true, abv: 40, premium: true, notes: "Luxurious XO cognac with orange peel, caramel, and oak depth." },
  { id: "bacardi-superior", name: "Bacardi Carta Blanca Superior White Rum", category: "spirits", subCategory: "Rum › White", spiritFamily: "Rum", spiritStyle: "White", inStock: true, quantity: 2, unit: "bottle", abv: 37.5, notes: "Clean, floral light rum (700ml). Essential for Mojito and Daiquiri." },
  { id: "myers-dark-rum", name: "Myers's Original Dark Rum 750ml", category: "spirits", subCategory: "Rum › Dark Jamaican", spiritFamily: "Rum", spiritStyle: "Dark Jamaican", inStock: true, quantity: 2, unit: "bottle", abv: 40, notes: "Rich Jamaican 100% pot-still dark rum with molasses and baking spices. 2 bottles in stock, including received spare 750ml bottle." },
  { id: "mount-gay-black-barrel", name: "Mount Gay Barbados Rum Black Barrel Double Cask Blend", category: "spirits", subCategory: "Rum › Aged Barbados", spiritFamily: "Rum", spiritStyle: "Aged Barbados", inStock: true, quantity: 1, unit: "bottle", abv: 43, premium: true, notes: "Aged Barbados rum finished in charred bourbon casks; a polished alternative for dark rum cocktails." },
  { id: "goslings-black-seal-151", name: "Goslings Black Seal 151 Overproof Rum", category: "spirits", subCategory: "Rum › Overproof 151", spiritFamily: "Rum", spiritStyle: "Overproof 151", inStock: true, quantity: 1, unit: "bottle", proof: "75.5% ABV", abv: 75.5, notes: "High-proof Bermuda dark rum for Zombie floats and other overproof-rum recipes." },
  { id: "tanqueray-gin", name: "Tanqueray London Dry Gin", category: "spirits", subCategory: "Gin › London Dry", spiritFamily: "Gin", spiritStyle: "London Dry", inStock: true, abv: 43.1, notes: "Crisp, juniper-led London Dry gin (43.1% ABV) for Negroni, Dry Martini, and French 75." },
  { id: "monkey-47-dry-gin", name: "Monkey 47 Schwarzwald Dry Gin (500ml)", category: "spirits", subCategory: "Gin › Dry Gin", spiritFamily: "Gin", spiritStyle: "Dry Gin", inStock: true, incoming: false, quantity: 2, unit: "bottle", abv: 47, premium: true, notes: "In stock: 2 x 500ml bottles at 47% ABV. Complex Black Forest gin with citrus, spice, and herbal notes; especially expressive in a Bee's Knees, Gin & Tonic, or Negroni." },
  { id: "four-pillars-navy-strength-gin", name: "Four Pillars Navy Strength Gin (700ml)", category: "spirits", subCategory: "Gin › Navy Strength", spiritFamily: "Gin", spiritStyle: "Navy Strength", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 58.8, premium: true, refrigerate: false, notes: "In stock: Four Pillars Navy Strength Gin 700ml (58.8% ABV, $85.24). Bold Australian craft gin with native finger lime, fresh ginger, turmeric, whole oranges, and Tasmanian pepperberry. Exceptional in Gimlets, Negronis, Gin & Tonics, and Southsides." },
  { id: "teremana-tequila", name: "Teremana Tequila Blanco 1000ml", category: "spirits", subCategory: "Agave › Tequila Blanco", spiritFamily: "Agave", spiritStyle: "Blanco Tequila", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 40, notes: "In stock: 1000ml Teremana Tequila Blanco at 40% ABV; crisp agave, citrus peel, and a clean finish ideal for margaritas, Palomas, and tequila-forward cocktails." },
  { id: "teremana-tequila-anejo", name: "Teremana Tequila Añejo 1000ml", category: "spirits", subCategory: "Agave › Tequila Añejo", spiritFamily: "Agave", spiritStyle: "Añejo Tequila", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 40, notes: "In stock: 1000ml Teremana Tequila Añejo at 40% ABV. Rich agave, toasted oak, and vanilla finish; ideal for sipping, Añejo Old Fashioned, and Anejo Margaritas." },
  { id: "codigo-1530-reposado-cristalino", name: "Codigo 1530 Reposado Cristalino Tequila (750ml)", category: "spirits", subCategory: "Agave › Tequila Reposado Cristalino", spiritFamily: "Agave", spiritStyle: "Reposado Cristalino", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 40, premium: true, notes: "In stock: 750ml bottle at 40% ABV. Oak-aged reposado tequila charcoal-filtered to a clear spirit; its agave, vanilla, and oak notes suit Margaritas, Palomas, and spirit-forward tequila cocktails." },
  { id: "topanito-mezcal-artesanal-espadin", name: "Topanito Mezcal Artesanal Espadín", category: "spirits", subCategory: "Agave › Mezcal", spiritFamily: "Agave", spiritStyle: "Mezcal", inStock: true, incoming: false, quantity: 1, unit: "bottle", proof: "52% ABV", abv: 52, notes: "Artisanal mezcal with smoky agave, mineral lift, and citrus." },
  { id: "smirnoff-red", name: "Smirnoff Red Vodka", category: "spirits", subCategory: "Vodka › Neutral", spiritFamily: "Vodka", spiritStyle: "Neutral", inStock: true, abv: 37.5, notes: "Ultra-clean triple-distilled neutral vodka for Moscow Mule and Kamikaze." },
  { id: "absolut-blue", name: "Absolut Vodka Original Blue", category: "spirits", subCategory: "Vodka › Neutral", spiritFamily: "Vodka", spiritStyle: "Neutral", inStock: true, incoming: false, quantity: 2, unit: "bottle", abv: 40, notes: "In stock: 2 bottles. Absolut Vodka - Blue (Original) 700ml each (40% ABV). Rich Swedish winter wheat vodka for Espresso Martini and Cosmopolitan." },
  { id: "absolut-citron", name: "Absolut Citron Vodka 1000ml", category: "spirits", subCategory: "Vodka › Flavored / Citrus", spiritFamily: "Vodka", spiritStyle: "Citrus Vodka", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 40, notes: "Swedish winter wheat vodka infused with natural citrus flavors from lemon and lime peel, with no added sugar. The definitive spirit behind Toby Cecchini's 1988 Cosmopolitan and the classic Lemon Drop." },
  { id: "jameson-irish-whiskey", name: "Jameson Irish Whiskey 700ml", category: "spirits", subCategory: "Whiskey › Irish", spiritFamily: "Whiskey", spiritStyle: "Irish", inStock: true, incoming: false, quantity: 2, unit: "bottle", abv: 40, notes: "In stock: 2 bottles (including received spare Jameson Irish Whiskey 700ml, 40% ABV)." },
  { id: "the-botanist-gin", name: "The Botanist Islay Dry Gin (1 Litre)", category: "spirits", subCategory: "Gin › Islay Dry", spiritFamily: "Gin", spiritStyle: "Islay Dry", inStock: true, quantity: 1, unit: "bottle", abv: 46, premium: true, notes: "Forager's gin from Bruichladdich Distillery, Islay. 22 hand-foraged local botanicals plus 9 classic gin botanicals. Complex, floral, and herbaceous." },
  { id: "kawashima-sake", name: "Kawashima Matsu no Hana Junmai Shu Sake 750ml", category: "spirits", subCategory: "Sake › Junmai", spiritFamily: "Sake", spiritStyle: "Junmai", inStock: true, quantity: 1, unit: "bottle", abv: 15.4, notes: "Traditional Japanese pure rice sake (Junmai). Clean, slightly earthy umami with gentle sweetness and a dry finish." },
  { id: "choya-rokkonshojo-sake", name: "Choya Rokkonshojo Junmai Ginjo Sake 720ml", category: "spirits", subCategory: "Sake › Junmai Ginjo", spiritFamily: "Sake", spiritStyle: "Junmai Ginjo", inStock: true, quantity: 1, unit: "bottle", abv: 15, premium: true, notes: "Premium Japanese Junmai Ginjo sake from Choya. Fragrant, delicate floral and fruity aroma with a smooth, refreshing, and clean finish." },
  { id: "soju", name: "Soju (Korean Spirit)", category: "spirits", subCategory: "Soju", spiritFamily: "Soju", spiritStyle: "Korean Clear Spirit", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 25, refrigerate: false, notes: "Korean distilled spirit made from grain (rice, wheat, or barley). Neutral, slightly sweet, and ultra-smooth at ~25% ABV. The world's best-selling spirit by volume. Essential for Somaek and soju cocktails." },
  { id: "jinro-fruit-soju", name: "Jinro Fruit Soju (Melon & Grape) 360ml", category: "spirits", subCategory: "Soju", spiritFamily: "Soju", spiritStyle: "Fruit-Flavoured Korean Soju", inStock: true, incoming: false, quantity: 2, unit: "bottle", refrigerate: "preferred", notes: "Two 360ml Jinro fruit-soju bottles: melon and grape flavours." },
  { id: "makgeolli", name: "Makgeolli (Korean Sparkling Rice Wine)", category: "spirits", subCategory: "Rice Wine › Makgeolli", spiritFamily: "Rice Wine", spiritStyle: "Korean Unfiltered Rice Wine", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 6, refrigerate: "must", notes: "Traditional Korean unfiltered, naturally effervescent fermented rice brew (~6% ABV). Milky white, tangy, gently sweet, and rich in probiotics. Essential for Maksa, Honey Makgeolli, and Korean pocha dining." },
  { id: "baijiu", name: "Luzhou Laojiao Black Cap Baijiu 750ml", category: "spirits", subCategory: "Baijiu", spiritFamily: "Baijiu", spiritStyle: "Chinese Strong Aroma Baijiu", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 52, notes: "Luzhou Laojiao Black Cap Baijiu, 750ml, 52% ABV. In stock." },

  // --- BASE SPIRITS (Shopping List / Expansion) ---
  { id: "pisco", name: "BarSol Pisco Primero Quebranta 700ml", category: "spirits", subCategory: "Brandy › Pisco", spiritFamily: "Brandy", spiritStyle: "Pisco", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 41.3, notes: "In stock: BarSol Pisco Primero Quebranta (41.3% ABV, 700ml). Artisanal Peruvian unaged grape brandy distilled from 100% Quebranta grapes in Bodega San Isidro, Ica Valley. Subtle floral, dried fruit, and citrus notes; the benchmark spirit for Pisco Sour, Pisco Punch, and Chilcano." },
  { id: "tsipouro-tyrnavou", name: "Tsipouro Tyrnavou 200ml", category: "spirits", subCategory: "Brandy › Tsipouro", spiritFamily: "Brandy", spiritStyle: "Tsipouro", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 40, notes: "In stock: Tsipouro Tyrnavou, 200ml, 40% ABV. Greek pomace spirit; serve neat or chilled, or use in spirit-forward cocktails." },
  { id: "giffard-cachaca-thoquino", name: "Giffard Cachaça Thoquino 700ml", category: "spirits", subCategory: "Rum › Cachaça", spiritFamily: "Rum", spiritStyle: "Cachaça", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 40, notes: "In stock: Giffard Cachaça Thoquino, 40% ABV, 700ml. Award-winning Brazilian sugarcane agricole spirit with fresh-cut grass, floral citrus peel, and clean sweetness. The definitive premium base for Caipirinha, Batida, and Brazilian Mule." },

  // --- LIQUEURS (User In Stock) ---
  { id: "disaronno-amaretto", name: "Disaronno Originale Amaretto Liqueur 700ml", category: "liqueurs", subCategory: "Nut & Spice", inStock: true, incoming: false, quantity: 2, unit: "bottle", abv: 28, notes: "In stock: 2 x 700ml bottles at 28% ABV. Iconic Italian almond-flavored amaretto liqueur." },
  { id: "kahlua", name: "Kahlúa Coffee Liqueur", category: "liqueurs", subCategory: "Coffee", inStock: true, abv: 20, notes: "Mexican Arabica coffee and sugarcane rum liqueur for White Russian and B-52." },
  { id: "walcher-coffee", name: "Walcher Premium Coffee Liqueur", category: "liqueurs", subCategory: "Coffee", inStock: true, abv: 20, notes: "Artisanal South Tyrol organic coffee liqueur with deep espresso roast." },
  { id: "lawrenny-espresso-martini", name: "Lawrenny Espresso Martini 1000ml", category: "liqueurs", subCategory: "Ready-to-Serve Cocktails › Coffee", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 18, refrigerate: "preferred", notes: "In stock: Lawrenny Espresso Martini, 1000ml, 18% ABV. Tasmanian cold-brew coffee cocktail with local bush and meadow honey, toasted wattle seed, vanilla, nutmeg, cinnamon, and cocoa. Shake over ice and serve chilled." },
  { id: "cointreau", name: "Cointreau", category: "liqueurs", subCategory: "Citrus & Orange", inStock: true, abv: 40, notes: "Premier French 40% ABV crystal triple sec. Essential for Margarita and Sidecar." },
  { id: "grand-marnier", name: "Grand Marnier 350ml", category: "liqueurs", subCategory: "Citrus & Orange", inStock: true, quantity: 1, unit: "bottle", abv: 40, notes: "Existing 350ml bottle of Cognac-based bitter orange liqueur." },
  { id: "grand-marnier-700ml", name: "Grand Marnier 700ml", category: "liqueurs", subCategory: "Citrus & Orange", inStock: true, quantity: 1, unit: "bottle", abv: 40, notes: "Received spare 700ml bottle of Cognac-based bitter orange liqueur." },
  { id: "lumina-triple-sec", name: "Lumina Triple Sec Liqueur", category: "liqueurs", subCategory: "Citrus & Orange", inStock: true, abv: 24, notes: "Sweet citrus liqueur ideal for Kamikaze and highball mixing." },
  { id: "curacao-bleu", name: "Curaçao Bleu Liqueur (élaboré en France)", category: "liqueurs", subCategory: "Citrus & Orange", inStock: true, abv: 25, notes: "Electric blue orange liqueur for Blue Lagoon and Blue Kamikaze." },
  { id: "hoffmann-peach", name: "Hoffmann Peach Liqueur", category: "liqueurs", subCategory: "Fruit & Floral", inStock: true, abv: 20, notes: "Juicy ripe peach schnapps for Sex on the Beach and Woo Woo." },
  { id: "cherry-heering", name: "Peter Heering Cherry Liqueur", category: "liqueurs", subCategory: "Fruit & Floral", inStock: true, abv: 15, notes: "Danish ruby cherry liqueur since 1818. Backbone of Singapore Sling and Blood and Sand." },
  { id: "st-germain", name: "St-Germain Elderflower Liqueur", category: "liqueurs", subCategory: "Fruit & Floral", inStock: true, abv: 15, notes: "Handpicked wild elderflowers with lychee, pear, and grapefruit notes. Key for Hugo Spritz." },
  { id: "malibu-rum", name: "Malibu Coconut Rum Liqueur", category: "liqueurs", subCategory: "Fruit & Floral", inStock: true, abv: 21, notes: "Caribbean coconut rum for tropical riffs and Surfer on Acid." },
  { id: "sambuca", name: "Vaccari Sambuca", category: "liqueurs", subCategory: "Anise & Herbal", inStock: true, quantity: 1, unit: "bottle", abv: 38, notes: "Authentic Italian anise liqueur (700ml) distilled with Mediterranean star anise. Essential for Flatliner, Slippery Nipple, and Sambuca shooters." },

  // --- LIQUEURS (Shopping List / Expansion) ---
  { id: "baileys-irish-cream", name: "Baileys Irish Cream Liqueur", category: "liqueurs", subCategory: "Cream Liqueurs", inStock: true, abv: 17, refrigerate: "preferred", notes: "Irish cream for B-52, Blowjob shot, Slippery Nipple, and Nutty Irishman." },
  { id: "maraschino-liqueur", name: "Luxardo Maraschino Liqueur 750ml", category: "liqueurs", subCategory: "Fruit & Floral", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 32, notes: "In stock: 750ml bottle at 32% ABV. Dry cherry pit and herbal liqueur for Aviation, Last Word, and Hemingway Daiquiri." },
  { id: "creme-de-violette", name: "Giffard Crème de Violette Liqueur 700ml", category: "liqueurs", subCategory: "Fruit & Floral", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 16, refrigerate: false, notes: "In stock: Giffard Crème de Violette Liqueur 700ml (70cl), 16% ABV. Fragrant violet blossom liqueur that gives Aviation and Blue Moon their signature floral aroma and periwinkle hue." },
  { id: "creme-de-cassis", name: "L'Heritier Guyot Crème de Cassis de Dijon Blackcurrants Liqueur 700ml", category: "liqueurs", subCategory: "Fruit & Floral", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 15, refrigerate: "preferred", notes: "In stock: L'Heritier Guyot Crème de Cassis de Dijon Blackcurrants Liqueur 700ml, 15% ABV. Classic French blackcurrant liqueur for Kir Royale, Kir, and berry-forward cocktails. Refrigerate after opening." },
  { id: "creme-de-mure", name: "Giffard Crème de Mûre (Blackberry Liqueur) 700ml", category: "liqueurs", subCategory: "Fruit & Floral", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 16, refrigerate: "preferred", notes: "In stock: Giffard Crème de Mûre (Blackberry Liqueur) 700ml (70cl), 16% ABV. Rich wild blackberry liqueur essential for drizzling over the Bramble and elevating berry cocktails. Refrigerate after opening." },
  { id: "drambuie", name: "Drambuie (Honeyed Scotch Liqueur)", category: "liqueurs", subCategory: "Herbal & Spice", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 40, refrigerate: false, notes: "In stock: 700ml bottle at 40% ABV. Aged Scotch whisky, Scottish heather honey, herbs, and spices. Backbone of the classic Rusty Nail." },
  { id: "green-chartreuse", name: "Green Chartreuse", category: "liqueurs", subCategory: "Herbal & Botanical", inStock: false, abv: 55, refrigerate: false, notes: "130-herb French monk elixir for Last Word." },
  { id: "yellow-chartreuse", name: "Yellow Chartreuse", category: "liqueurs", subCategory: "Herbal & Botanical", inStock: false, abv: 40, refrigerate: false, notes: "Honey-saffron herbal liqueur for Naked and Famous and Sunflower." },
  { id: "jagermeister", name: "Jägermeister Liqueur", category: "liqueurs", subCategory: "Herbal & Botanical", inStock: true, quantity: 2, unit: "bottle", abv: 35, notes: "German herbal liqueur with 56 botanicals for Jägerbombs and cocktails alike." },
  { id: "midori", name: "Midori Melon Liqueur", category: "liqueurs", subCategory: "Fruit & Floral", inStock: true, quantity: 1, unit: "bottle", abv: 20, notes: "Vivid neon-green Japanese muskmelon and yubari melon liqueur. Sweet and fragrant."},
  { id: "fireball", name: "Fireball Cinnamon Whisky 750ml", category: "liqueurs", subCategory: "Nut & Spice", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 33, notes: "In stock: 750ml bottle at 33% ABV. Cinnamon whisky for Fireball Apple Pie Shot and cinnamon whiskey cocktails." },
  { id: "pere-kermanns-absinthe", name: "Père Kermann's Absinthe 700ml", category: "liqueurs", subCategory: "Anise & Herbal", inStock: true, quantity: 1, unit: "bottle", abv: 55, refrigerate: false, notes: "Classic French-style absinthe with anise, fennel, and grand wormwood. Essential for the Sazerac rinse, Corpse Reviver No. 2, and Death in the Afternoon." },
  { id: "tequila-rose", name: "Tequila Rose Strawberry Cream Liqueur 700ml", category: "liqueurs", subCategory: "Cream Liqueurs", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 15, refrigerate: "preferred", notes: "In stock: 700ml (70cl) bottle at 15% ABV. Strawberry cream and Mexican tequila liqueur for Tequila Rose Shot and dessert cocktails." },
  { id: "frangelico", name: "Frangelico Hazelnut Liqueur", category: "liqueurs", subCategory: "Nut & Spice", inStock: true, quantity: 1, unit: "bottle", abv: 20, notes: "Hazelnut liqueur for Nutty Irishman and Duck Fart." },

  // --- FORTIFIED WINES & APERITIFS (User In Stock) ---
  { id: "lillet-blanc", name: "Lillet Blanc", category: "fortified", subCategory: "Fortified Wine", inStock: true, abv: 17, refrigerate: "preferred", notes: "French wine aperitif with candied orange and honey for Vesper and Corpse Reviver No. 2." },
  { id: "martini-extra-dry", name: "Martini Extra Dry Vermouth", category: "fortified", subCategory: "Vermouth", inStock: true, abv: 18, refrigerate: "preferred", notes: "Crisp dry Italian vermouth scented with Florentine Orris for Dry Martini." },
  { id: "martini-rosso", name: "Martini Rosso Red Vermouth", category: "fortified", subCategory: "Vermouth", inStock: true, abv: 16, refrigerate: "preferred", notes: "Sweet Italian red vermouth for Negroni, Manhattan, Boulevardier, and Americano." },
  { id: "aperol", name: "Aperol", category: "fortified", subCategory: "Aperitifs / Bitters", inStock: true, abv: 11, refrigerate: "preferred", notes: "Bittersweet orange, rhubarb, and gentian aperitivo for Aperol Spritz and Paper Plane." },
  { id: "campari", name: "Campari", category: "fortified", subCategory: "Aperitifs / Bitters", inStock: true, abv: 25, refrigerate: "preferred", notes: "Iconic red bitter aperitif with chinotto citrus and herbs for Negroni and Boulevardier." },
  { id: "amaro-nonino", name: "Amaro Nonino Quintessentia", category: "fortified", subCategory: "Digestifs / Amaro", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 35, refrigerate: "preferred", notes: "In stock: 700ml bottle at 35% ABV. Grappa-infused alpine herbal amaro with bitter orange and alpine herbs. Essential key component for the Paper Plane." },
  { id: "fernet-branca", name: "Fernet-Branca Bitters Liqueur 700ml", category: "fortified", subCategory: "Digestifs / Amaro", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 39, refrigerate: "preferred", notes: "In stock: Fernet-Branca Bitters Liqueur, 39% ABV, 700ml. Intensely herbal Italian digestif with 27 botanicals: mint, saffron, bitter myrrh, gentian, and rhubarb. The classic after-dinner bitter; backbone of the Hanky Panky, Toronto, and Fernet con Coca." },
  { id: "amaro-averna", name: "Averna Amaro Siciliano", category: "fortified", subCategory: "Digestifs / Amaro", inStock: false, abv: 29, refrigerate: "preferred", notes: "Bittersweet Sicilian amaro with orange peel, herbs, and pomegranate. Smooth and versatile digestif." },
  { id: "amaro-montenegro", name: "Amaro Montenegro", category: "fortified", subCategory: "Digestifs / Amaro", inStock: false, abv: 23, refrigerate: "preferred", notes: "Elegant Bologna amaro with 40 botanicals. Balanced, floral, and approachable digestif." },

  // --- SPARKLING WINE (User In Stock) ---
  { id: "prosecco", name: "Prosecco / Italian Sparkling Wine", category: "sparkling", subCategory: "Sparkling Wine", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 11, refrigerate: "preferred", notes: "Crisp, effervescent dry Italian Prosecco / Spumante (~11% ABV). The essential sparkling wine foundation for Aperol Spritz, French 75, Bellini, Mimosa, and Kir Royale." },

  // --- BITTERS & SYRUPS (User In Stock & Shopping List) ---
  { id: "angostura-bitters", name: "Angostura Bitters", category: "bitters_syrups", subCategory: "Bitters", inStock: true, notes: "Trinidad's world-famous aromatic cocktail bitters for Old Fashioned and Manhattan." },
  { id: "peychaud-bitters", name: "Peychaud's Bitters", category: "bitters_syrups", subCategory: "Bitters", inStock: false, notes: "Gentle anise and floral bitters for Sazerac and Vieux Carré." },
  { id: "pomegranate-grenadine", name: "Pomegranate Grenadine", category: "bitters_syrups", subCategory: "Syrups", inStock: true, refrigerate: "must", notes: "Tart-sweet real pomegranate syrup for Tequila Sunrise, Singapore Sling, and Shirley Temple." },
  { id: "raspberry-rhapsody", name: "Raspberry Rhapsody Flavored Syrup", category: "bitters_syrups", subCategory: "Syrups", inStock: true, refrigerate: "must", notes: "Sweet raspberry syrup for Clover Club, Floradora, and Lemon-Berry Fizz." },
  { id: "simple-syrup", name: "Premium Syrup (Simple Syrup, 1:1)", category: "bitters_syrups", subCategory: "Syrups", inStock: true, refrigerate: "preferred", notes: "Your premium/simple syrup. Equal parts sugar and water; foundation for sour and fizz drinks." },
  { id: "agave-syrup", name: "Agave Syrup / Agave Nectar", category: "bitters_syrups", subCategory: "Syrups", inStock: true, refrigerate: "preferred", notes: "Pure blue agave sweetener for Tommy's Margarita and Paloma." },
  { id: "orgeat-syrup", name: "Orgeat Syrup (Almond)", category: "bitters_syrups", subCategory: "Syrups", inStock: true, quantity: 1, unit: "bottle", refrigerate: "preferred", notes: "French sweet almond and orange flower syrup for Mai Tai." },
  { id: "honey-syrup", name: "Honey Syrup (3:1)", category: "bitters_syrups", subCategory: "Syrups", inStock: true, quantity: 1, unit: "bottle", refrigerate: "preferred", notes: "Liquid clover honey for Penicillin and Bee's Knees." },
  { id: "ginger-syrup", name: "Laobanniang Bentong Ginger Syrup 500ml", category: "bitters_syrups", subCategory: "Syrups", inStock: true, incoming: false, quantity: 1, unit: "bottle", refrigerate: "preferred", notes: "In stock: Laobanniang Bentong Ginger Syrup 500ml. Spicy ginger syrup for Penicillin and ginger-forward highballs." },
  { id: "granulated-sugar", name: "Granulated Sugar / Sugar Cubes", category: "bitters_syrups", subCategory: "Sweeteners", inStock: true, notes: "For muddling in Old Fashioned and rimming glasses." },
  { id: "demerara-syrup", name: "Demerara Syrup (2:1 Rich Syrup)", category: "bitters_syrups", subCategory: "Syrups", inStock: true, quantity: 1, unit: "bottle", refrigerate: "preferred", notes: "Rich 2:1 raw Demerara sugar syrup. Deeper molasses-caramel sweetness than plain simple syrup; ideal for Old Fashioned, Penicillin, and Whiskey Sours." },
  { id: "fever-tree-indian-tonic", name: "Fever-Tree Premium Indian Tonic Water", category: "mixers_sodas", subCategory: "Sodas & Carbonated", inStock: true, quantity: 6, unit: "pack", refrigerate: "preferred", notes: "Premium tonic water with botanical oils and high-quality quinine. Keep chilled in fridge for crisp, effervescent G&Ts." },
  { id: "fever-tree-ginger-beer", name: "Fever-Tree Premium Ginger Beer", category: "mixers_sodas", subCategory: "Sodas & Carbonated", inStock: true, quantity: 6, unit: "pack", refrigerate: "preferred", notes: "Brewed with a blend of three natural gingers. Keep chilled in fridge for Moscow Mules and Dark 'n' Stormy." },
  { id: "bundaberg-ginger-beer", name: "Bundaberg Ginger Beer", category: "mixers_sodas", subCategory: "Sodas & Carbonated", inStock: true, refrigerate: "preferred", notes: "Classic craft-brewed Australian ginger beer, rich and sweet. Keep chilled in fridge." },

  // --- SODAS & MIXERS (User In Stock & Shopping List) ---
  { id: "schweppes-ginger-soda", name: "Schweppes Ginger Soda", category: "mixers_sodas", subCategory: "Sodas & Carbonated", inStock: true, refrigerate: "preferred", notes: "Crisp, lively ginger soda. Keep chilled in fridge for Highballs, Dark 'n' Stormy riffs, and Gunner." },
  { id: "schweppes-ginger-ale", name: "Schweppes Ginger Ale Soda (Fulfilled by Ginger Soda)", category: "mixers_sodas", subCategory: "Sodas & Carbonated", inStock: true, aliasOf: "schweppes-ginger-soda", refrigerate: "preferred", notes: "User has Schweppes Ginger Soda in stock. Keep chilled in fridge." },
  { id: "chang-soda-water", name: "Chang Soda Water (24 × 325 ml)", category: "mixers_sodas", subCategory: "Sodas & Carbonated", inStock: true, quantity: 24, unit: "bottle", refrigerate: "preferred", notes: "24 bottles of extra-fizzy club soda. Keep 2–4 bottles chilled in fridge for instant icy highballs, Collins, and Spritzes." },
  { id: "ginger-beer", name: "Ginger Beer (Fever-Tree / Bundaberg)", category: "mixers_sodas", subCategory: "Sodas & Carbonated", inStock: true, aliasOf: "fever-tree-ginger-beer", refrigerate: "preferred", notes: "In stock (Fulfilled by Fever-Tree Premium Ginger Beer and Bundaberg Ginger Beer). Keep chilled." },
  { id: "tonic-water", name: "Tonic Water (Fever-Tree)", category: "mixers_sodas", subCategory: "Sodas & Carbonated", inStock: true, aliasOf: "fever-tree-indian-tonic", refrigerate: "preferred", notes: "In stock (Fulfilled by Fever-Tree Premium Indian Tonic Water). Keep chilled." },
  { id: "cola", name: "Coca-Cola", category: "mixers_sodas", subCategory: "Sodas & Carbonated", inStock: true, quantity: 6, unit: "can", refrigerate: "preferred", notes: "6 cans of Coca-Cola. Keep chilled in fridge for Cuba Libre, Long Island Iced Tea, and Roy Rogers." },
  { id: "chang-lime-soda", name: "Chang Lime Soda (4 Bottles)", category: "mixers_sodas", subCategory: "Sodas & Carbonated", inStock: true, quantity: 4, unit: "bottle", refrigerate: "preferred", notes: "4 bottles total: 2 previously listed plus 2 added after the grocery run. Keep chilled." },
  { id: "lemon-lime-soda", name: "Schweppes Manao Soda Mini - Lemon Lime", category: "mixers_sodas", subCategory: "Sodas & Carbonated", inStock: true, refrigerate: "preferred", notes: "Lemon-lime-flavoured carbonated soda. Keep chilled in fridge for cocktails and highballs." },
  { id: "energy-drink", name: "Energy Drink (Red Bull)", category: "mixers_sodas", subCategory: "Sodas & Carbonated", inStock: true, refrigerate: "preferred", notes: "Keep chilled in fridge for the Jägerbomb drop." },
  { id: "cranberry-juice", name: "Cranberry Juice", category: "mixers_sodas", subCategory: "Juices", inStock: true, refrigerate: "must", notes: "In stock. Tart crimson juice for Cosmopolitan, Sex on the Beach, Sea Breeze, and Woo Woo." },
  { id: "orange-juice", name: "Fresh Pressed Orange Juice", category: "mixers_sodas", subCategory: "Juices", inStock: true, quantity: 1, unit: "bottle", refrigerate: "must", notes: "Pressed with the food press and stored in a bottle before use. Keep refrigerated. For Tequila Sunrise, Mimosa, Ward 8, and Screwdriver." },
  { id: "pineapple-juice", name: "Fresh Pressed Pineapple Juice", category: "mixers_sodas", subCategory: "Juices", inStock: true, quantity: 1, unit: "bottle", refrigerate: "must", notes: "Pressed with the food press and stored in a bottle before use. Keep refrigerated. Supports Singapore Sling, Piña Colada, and Pineapple Cooler." },
  { id: "grapefruit-juice", name: "Fresh Pressed Grapefruit Juice", category: "mixers_sodas", subCategory: "Juices", inStock: true, quantity: 1, unit: "bottle", refrigerate: "must", notes: "Pressed with the food press and stored in a bottle before use. Keep refrigerated. Supports Paloma, Hemingway Daiquiri, and Sea Breeze." },
  { id: "apple-juice", name: "Apple Juice / Cider", category: "mixers_sodas", subCategory: "Juices", inStock: false, refrigerate: "must", notes: "Crisp apple juice for Spiced Apple Cider, Washington Apple, and Apple Martini." },
  { id: "mango-juice", name: "Mango Puree / Juice", category: "mixers_sodas", subCategory: "Juices", inStock: false, refrigerate: "must", notes: "Lush tropical puree for Mango Mule." },
  { id: "tomato-juice", name: "Tomato Juice (Seasoned)", category: "mixers_sodas", subCategory: "Juices", inStock: true, quantity: 1, unit: "carton", refrigerate: "must", notes: "Savory juice for Bloody Mary, Virgin Mary, and Red Snapper." },
  { id: "kagome-tomato-juice-no-salt", name: "Kagome Tomato Juice No Salt Added (12 × 200ml)", category: "mixers_sodas", subCategory: "Juices", inStock: true, quantity: 12, unit: "bottle", refrigerate: "must", notes: "In stock: 12 x 200ml bottles of Kagome Tomato Juice No Salt Added for Bloody Mary, Virgin Mary, and savory mixes." },
  { id: "coconut-cream", name: "Coconut Cream (Cream of Coconut)", category: "mixers_sodas", subCategory: "Juices & Creams", inStock: true, incoming: false, quantity: 1, unit: "can", refrigerate: "must", notes: "In stock: Sweet rich cream of coconut / coconut cream for Piña Colada and tropical drinks. Refrigerate after opening." },
  { id: "coconut-water", name: "Pure Coconut Water", category: "mixers_sodas", subCategory: "Juices", inStock: false, refrigerate: "must", notes: "Hydrating tropical water for Coconut Lime Mocktail." },
  { id: "whipping-heavy-cream", name: "Heavy Whipping Cream", category: "mixers_sodas", subCategory: "Dairy & Cream", inStock: true, refrigerate: "must", notes: "Thick liquid cream for floating atop White Russian and Irish Coffee." },
  { id: "whipped-cream", name: "Whipped Cream", category: "mixers_sodas", subCategory: "Dairy & Cream", inStock: true, refrigerate: "must", notes: "Fluffy crown for the Blowjob shot and dessert-style drinks." },
  { id: "yakult", name: "Yakult Ace Lite Probiotic Fermented Drink", category: "mixers_sodas", subCategory: "Dairy & Fermented", inStock: true, incoming: false, quantity: 1, unit: "pack", refrigerate: "must", notes: "In stock: Yakult Ace Lite probiotic fermented milk drink. Keep refrigerated. Popular mixer across East Asia (Korea, Japan, Singapore, Taiwan) for Yakult Soju and probiotic mocktails." },
  { id: "beer-lager", name: "Premium Beer (Erdinger Weissbier & Paulaner)", category: "mixers_sodas", subCategory: "Beer & Cider", inStock: true, incoming: false, quantity: 2, unit: "bottle", abv: 5.3, refrigerate: "preferred", notes: "Bavarian wheat beer and crisp lagers in stock: Erdinger Weissbier and Paulaner (Hefe-Weißbier / Münchner Hell). Ideal for Somaek, Sake Bomb, and Bavarian Russ." },
  { id: "stella-artois", name: "Stella Artois (Belgian Pilsner)", category: "mixers_sodas", subCategory: "Beer & Cider", inStock: true, incoming: false, quantity: 1, unit: "bottle", abv: 5, refrigerate: "preferred", notes: "In stock: Stella Artois Belgian Pilsner, 5.0% ABV. Crisp, clean pilsner with subtle floral Saaz hop bitterness; great for The Spaghett, Somaek, Sake Bomb, and Tequila Chelada." },

  // --- FRESH PRODUCE & GARNISHES (User In Stock & Shopping List) ---
  { id: "fresh-lemons", name: "Fresh Lemons (Juice & Twists)", category: "fresh_garnishes", subCategory: "Fresh Citrus & Herbs", inStock: true, refrigerate: "must", notes: "Essential souring agent for Whiskey Sour, French 75, Corpse Reviver, and White Lady." },
  { id: "fresh-limes", name: "Fresh Limes (Juice & Wheels)", category: "fresh_garnishes", subCategory: "Fresh Citrus & Herbs", inStock: true, quantity: 1, unit: "fruit", refrigerate: "must", notes: "Fresh limes for juice and wheels; core citrus for Margarita, Daiquiri, Moscow Mule, Mojito, Southside, and Gimlet." },
  { id: "fresh-oranges", name: "Fresh Navel Oranges (Juice, Slices & Peels)", category: "fresh_garnishes", subCategory: "Fresh Citrus & Herbs", inStock: true, quantity: 3, unit: "fruit", refrigerate: "must", notes: "3 fresh navel oranges total: 1 previously listed plus 2 added after the grocery run. Use for juice, slices, and fragrant peel oils in Old Fashioned, Negroni, Boulevardier, and Ward 8." },
  { id: "fresh-mint", name: "Fresh Spearmint", category: "fresh_garnishes", subCategory: "Fresh Citrus & Herbs", inStock: true, incoming: false, quantity: 1, unit: "bunch", refrigerate: "must", notes: "Fresh mint leaves. In stock: 1 bunch. Keep refrigerated." },
  { id: "fresh-cucumber", name: "Japanese Cucumber (Fresh Cucumber)", category: "fresh_garnishes", subCategory: "Fresh Citrus & Herbs", inStock: true, quantity: 2, unit: "fruit", refrigerate: "must", notes: "Two Japanese cucumbers received and stored cold. Crisp slices for Cucumber Mint Cooler, Irish Maid, and Gimlet." },
  { id: "fresh-rosemary", name: "Fresh Rosemary Leaves / Sprigs", category: "fresh_garnishes", subCategory: "Fresh Citrus & Herbs", inStock: true, quantity: 1, unit: "bunch", refrigerate: "must", notes: "Fresh rosemary herb leaves. In stock: 1 bunch, kept refrigerated for Rosemary Grapefruit Spritzer and savory cocktails." },
  { id: "fresh-strawberries", name: "Fresh Strawberries", category: "fresh_garnishes", subCategory: "Fresh Citrus & Herbs", inStock: true, incoming: false, quantity: 1, unit: "pack", refrigerate: "must", notes: "Fresh strawberries have a short shelf life; replenish during weekly grocery shopping. Keep refrigerated. For Virgin Strawberry Daiquiri." },
  { id: "maraschino-cherries", name: "Maraschino Cherries", category: "fresh_garnishes", inStock: true, incoming: false, quantity: 1, unit: "jar", refrigerate: "preferred", notes: "1 jar of maraschino cherries, added after the grocery run. Classic garnish for Manhattan, Shirley Temple, and Singapore Sling." },
  { id: "fresh-espresso", name: "Fresh Espresso Shots (made to order)", category: "fresh_garnishes", subCategory: "Coffee & Fresh", inStock: true, quantity: 1, unit: "on demand", notes: "Readily available fresh espresso for dense crema on Espresso Martinis and coffee drinks." },
  { id: "coffee-beans", name: "Whole Roasted Coffee Beans", category: "fresh_garnishes", subCategory: "Garnishes", inStock: true, quantity: 1, unit: "pack", notes: "Three floated beans for Espresso Martini and coffee cocktail garnishes." },
  { id: "egg-white", name: "Egg White (Fresh or Aquafaba)", category: "fresh_garnishes", subCategory: "Cocktail Texture", inStock: true, refrigerate: "must", notes: "Creates silky texture and dense meringue foam on Sours." },
  { id: "tabasco-sauce", name: "Tabasco Hot Sauce", category: "fresh_garnishes", subCategory: "Spices & Savory", inStock: true, notes: "Piquant heat for Bloody Mary, Virgin Mary, and Flatliner." },
  { id: "worcestershire-sauce", name: "Lea & Perrins Worcestershire Sauce 150ml", category: "fresh_garnishes", subCategory: "Spices & Savory", inStock: true, incoming: false, quantity: 1, unit: "bottle", notes: "Lea & Perrins Worcestershire Sauce, 150ml. Savory umami for Bloody Mary and Virgin Mary." },
  { id: "coarse-salt", name: "Coarse Kosher Salt", category: "fresh_garnishes", subCategory: "Garnishes", inStock: true, quantity: 1, unit: "pack", notes: "For glass rims on Margarita, Paloma, and Salty Dog." },
  { id: "black-pepper", name: "Black Pepper (Freshly Ground)", category: "fresh_garnishes", subCategory: "Spices & Savory", inStock: true, quantity: 1, unit: "grinder", notes: "Freshly ground black pepper for savory seasonings in Bloody Mary, Virgin Mary, and cocktails." },
  { id: "ice", name: "Ice Cubes (and crushed ice as needed)", category: "fresh_garnishes", subCategory: "Bar Essentials", inStock: true, refrigerate: "must", notes: "Available ice cubes for chilling and dilution; crush as needed for tiki and julep-style drinks." }
];

const DEFAULT_DRINKS = [
  // =========================================================================
  // COCKTAILS (1 - 60 + Blue Lagoon, Pineapple Cooler, SunFlower)
  // =========================================================================
  {
    id: "singapore-sling",
    name: "Singapore Sling",
    otherNames: "Straits Sling, Raffles Hotel Classic",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Highball / Hurricane",
    alcoholLevel: "Medium (~16% ABV)",
    alcoholScore: 3,
    tasteProfile: "Fruity, Herbal, Complex & Refreshing",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it chilled and take small sips to follow the herbal finish.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "Shaking aggressively aerates the pineapple juice, producing a luxuriant pink froth head without needing egg whites.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Tanqueray London Dry Gin", substitute: "Any dry botanical gin", inventoryId: "tanqueray-gin", ingredientGroup: "gin", preferNonPremium: true },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Peter Heering Cherry Liqueur", substitute: "Cherry brandy or Maraschino + Grenadine", inventoryId: "cherry-heering" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Cointreau", substitute: "Lumina Triple Sec or Grand Marnier", inventoryId: "cointreau" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "D.O.M. Bénédictine (or St-Germain)", substitute: "St-Germain Elderflower or herbal amaro", inventoryId: "st-germain" },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Pineapple Juice", substitute: "Fresh pineapple juice", inventoryId: "pineapple-juice" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-limes" },
      { amountOz: "0.33 oz", amountMl: "10 ml", item: "Pomegranate Grenadine", substitute: "Raspberry Rhapsody syrup", inventoryId: "pomegranate-grenadine" },
      { amountOz: "1 dash", amountMl: "1 dash", item: "Angostura Bitters", substitute: "Aromatic bitters", inventoryId: "angostura-bitters" }
    ],
    instructions: [
      "Chill a highball or hurricane glass with ice.",
      "Add gin, cherry Heering, Cointreau, herbal modifier, pineapple juice, lime juice, grenadine, and bitters into a shaker filled with ice.",
      "Shake vigorously for 15 seconds to create a dense, velvety foam head.",
      "Strain into the prepared glass over fresh ice.",
      "Garnish with a fresh pineapple wedge and a maraschino cherry on a cocktail skewer."
    ],
    tags: ["gin", "classic", "tropical", "raffles", "fruity", "refreshing"]
  },
  {
    id: "old-fashioned",
    name: "Old Fashioned",
    otherNames: "Whiskey Cocktail, Rum Old Fashioned, Mount Gay Rum Old Fashioned, Oaxaca Old Fashioned, Anejo Tequila Old Fashioned, Cristalino Tequila Old Fashioned, Brandy Old Fashioned",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Rocks / Old Fashioned",
    alcoholLevel: "High (~32% ABV)",
    alcoholScore: 5,
    tasteProfile: "Spirit-Forward, Rich, Caramel & Aromatic",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it very cold, then sip slowly as the aromas open.",
    difficulty: 2,
    popularity: 9.9,
    proTip: "Keep the classic build spirit-forward: use 2 oz rye or bourbon, 0.25 oz syrup, and 3 dashes of bitters. Never muddle fruit; express the orange peel oils over the drink.\n\nVariants use the same bitters and orange garnish, with the base spirit and syrup creating the change:\n- Mount Gay Rum Old Fashioned: use 2 oz Mount Gay Black Barrel and 0.25 oz simple syrup. Its bourbon-cask finish adds vanilla and toasted oak, while the rum brings molasses and baking spice. Demerara deepens caramel; Myers's Dark Rum makes the result richer and more molasses-forward.\n- Oaxaca Old Fashioned: split the base into 1.5 oz reposado tequila and 0.5 oz mezcal, then use agave syrup. The mezcal adds smoke and the tequila keeps the agave core.\n- Anejo Tequila Old Fashioned: use 2 oz Teremana Anejo with demerara syrup for vanilla, caramel, and toasted oak.\n- Cristalino Tequila Old Fashioned: use 2 oz Codigo 1530 Reposado Cristalino with demerara syrup for soft oak and vanilla over agave, while the filtered spirit keeps the drink clear.\n- Brandy Old Fashioned: use 2 oz Hennessy VSOP or French brandy for rounder dried-fruit and spice notes.\nUse simple syrup for a cleaner classic; demerara deepens the caramel notes, while agave syrup keeps the Oaxaca version focused on agave.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Jack Daniel's Bonded Rye (or Jim Beam Black)", substitute: "Rittenhouse Straight Rye Whisky | Jim Beam Black Bourbon | Mount Gay Barbados Rum Black Barrel (Mount Gay Rum Old Fashioned) | Myers's Dark Rum (richer rum variant) | 1.5 oz reposado tequila + 0.5 oz mezcal (Oaxaca Old Fashioned) | Teremana Anejo (Anejo Tequila Old Fashioned) | Codigo 1530 Reposado Cristalino (Cristalino Tequila Old Fashioned) | Hennessy VSOP Cognac (Brandy Old Fashioned)", inventoryId: "jd-bonded-rye", ingredientGroup: "old-fashioned-base" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Simple Syrup (or 1 sugar cube)", substitute: "Rich demerara syrup for rum and aged tequila variants | Agave syrup for the Oaxaca Old Fashioned | Brown sugar", inventoryId: "simple-syrup", ingredientGroup: "old-fashioned-sweetener" },
      { amountOz: "3 dashes", amountMl: "3 dashes", item: "Angostura Bitters", substitute: "Orange bitters + aromatic bitters", inventoryId: "angostura-bitters" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Orange Peel & Maraschino Cherry", substitute: "Expressed orange twist", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "In a rocks glass or mixing glass, combine the selected syrup and 3 healthy dashes of Angostura bitters.",
      "Add half the selected base spirit and 1 large ice cube; stir for 15 seconds to start chilling and dilution.",
      "Add the remaining spirit and fill with fresh ice. Stir smoothly for another 20 seconds.",
      "Express an orange peel over the glass, rub the rim with the peel, and drop it into the glass with a brandied cherry."
    ],
    tags: ["whiskey", "bourbon", "rye", "rum", "tequila", "mezcal", "brandy", "classic", "spirit-forward", "speakeasy", "in-stock"]
  },
  {
    id: "margarita",
    name: "Classic Margarita",
    otherNames: "Cadillac Margarita (when Grand Marnier used), Anejo Margarita",
    category: "Cocktail",
    baseSpirit: "Tequila/Mezcal",
    glassware: "Coupe or Rocks",
    alcoholLevel: "Medium-High (~24% ABV)",
    alcoholScore: 4,
    tasteProfile: "Crisp, Citrusy, Tart & Saline",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it well chilled and enjoy it before it warms.",
    difficulty: 2,
    popularity: 9.9,
    proTip: "Salt only half the rim! That allows the drinker to choose between salted and unsalted sips and prevents salt from dissolving prematurely into the drink.\n\nAnejo Margarita variant: Use 1.5 oz Teremana Anejo plus 0.5 oz blanco or reposado to keep the lime brightness while adding vanilla, caramel, and a subtler toasted-agave finish.\n\nCristalino variant: Use Codigo 1530 Reposado Cristalino for a clear, softly oaked Margarita; reduce the agave syrup slightly if your orange liqueur is sweet.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Teremana Tequila", substitute: "Any 100% blue agave blanco or reposado", inventoryId: "teremana-tequila", ingredientGroup: "tequila" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Cointreau", substitute: "Grand Marnier (Cadillac style) or Lumina Triple Sec", inventoryId: "cointreau" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Lime Juice", substitute: "Fresh pressed lime only", inventoryId: "fresh-limes" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Agave Syrup (Optional, to balance)", substitute: "Simple syrup", inventoryId: "agave-syrup" },
      { amountOz: "Rim", amountMl: "Rim", item: "Coarse Kosher Salt & Lime Wheel", substitute: "Tajin seasoning", inventoryId: "coarse-salt" }
    ],
    instructions: [
      "Run a lime wedge around half the rim of a coupe or rocks glass, then dip lightly in coarse salt.",
      "Add tequila, Cointreau, fresh lime juice, and agave syrup into a cocktail shaker with plenty of ice.",
      "Shake hard for 12 seconds until the shaker exterior is frosted.",
      "Double strain into the prepared coupe (or over fresh ice in a rocks glass).",
      "Garnish with a fresh lime wheel on the rim."
    ],
    tags: ["tequila", "reposado", "cointreau", "citrus", "sour", "party", "classic", "in-stock"]
  },
  {
    id: "oaxaca-old-fashioned",
    name: "Oaxaca Old Fashioned",
    otherNames: "Phil Ward Agave Old Fashioned, Mezcal Old Fashioned",
    category: "Cocktail",
    baseSpirit: "Tequila/Mezcal",
    glassware: "Rocks / Old Fashioned",
    alcoholLevel: "High (~34% ABV)",
    alcoholScore: 5,
    tasteProfile: "Smoky Agave, Warm Oak & Vanilla, Rich Bittersweet Herbal",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it very cold and let each slow sip open up.",
    difficulty: 3,
    popularity: 9.8,
    proTip: "Created in 2007 by Phil Ward at Death & Co in NYC, this modern classic ignited the global agave cocktail revolution. The split base of reposado tequila and artisanal mezcal bridges rich oak and vanilla with earthy campfire smoke. Always flame the orange twist over the surface to caramelize the citrus oils before dropping it in.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Codigo 1530 Reposado Cristalino Tequila", substitute: "Teremana Tequila Añejo or Teremana Blanco", inventoryId: "codigo-1530-reposado-cristalino", ingredientGroup: "tequila", preferNonPremium: false },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Topanito Mezcal Artesanal Espadín", substitute: "Artisanal Espadín Mezcal", inventoryId: "topanito-mezcal-artesanal-espadin", ingredientGroup: "mezcal", preferNonPremium: false },
      { amountOz: "1 barspoon (0.25 oz)", amountMl: "7.5 ml", item: "Agave Syrup", substitute: "Demerara syrup or rich simple syrup", inventoryId: "agave-syrup", ingredientGroup: "simple-syrup" },
      { amountOz: "2 dashes", amountMl: "2 dashes", item: "Angostura Bitters", substitute: "Aromatic bitters", inventoryId: "angostura-bitters" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Flamed Fresh Orange Peel", substitute: "Grapefruit twist", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Add reposado tequila, mezcal, agave syrup, and 2 dashes of Angostura bitters into a mixing glass filled with ice.",
      "Stir smoothly for 25 to 30 seconds until well chilled and properly diluted.",
      "Strain into a rocks glass over a large clear ice cube or fresh ice.",
      "Cut a wide strip of fresh orange peel, express its essential oils across a lit flame over the glass to toast the oils, and drop it onto the ice."
    ],
    tags: ["tequila", "reposado", "mezcal", "agave", "classic", "modern-classic", "spirit-forward", "in-stock"]
  },
  {
    id: "negroni",
    name: "Negroni",
    otherNames: "Count Negroni's Americano Con Gin",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Rocks / Old Fashioned",
    alcoholLevel: "High (~26% ABV)",
    alcoholScore: 4,
    tasteProfile: "Bittersweet, Botanical, Rich & Bold",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it very cold and let each slow sip open up.",
    difficulty: 2,
    popularity: 9.8,
    proTip: "The golden equal-parts rule: 1:1:1. Use one dense crystal-clear ice block so dilution is slow, allowing the herbal layers to evolve as you sip.\n\nNavy Strength Upgrade: Four Pillars Navy Strength Gin (58.8% ABV) stands up powerfully to Campari's bitterness and sweet vermouth, adding bright native finger lime and ginger warmth.",
    ingredients: [
      { amountOz: "1 oz", amountMl: "30 ml", item: "Monkey 47 Schwarzwald Dry Gin", substitute: "Four Pillars Navy Strength Gin | Tanqueray London Dry Gin | The Botanist Islay Dry Gin", inventoryId: "monkey-47-dry-gin", ingredientGroup: "gin" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Campari", substitute: "Aperol (for a milder, sweeter Contessa)", inventoryId: "campari" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Martini Rosso Red Vermouth", substitute: "Sweet red vermouth", inventoryId: "martini-rosso" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Orange Peel", substitute: "Orange slice", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Combine Tanqueray gin, Campari, and Martini Rosso in a mixing glass filled with ice.",
      "Stir gracefully for 25–30 seconds until well-chilled and integrated.",
      "Strain into a rocks glass over a single large clear ice cube.",
      "Express an orange peel over the glass to release citrus oils and twist gently into the glass."
    ],
    tags: ["gin", "campari", "vermouth", "bitter", "classic", "aperitivo"]
  },
  {
    id: "dry-martini",
    name: "Classic Dry Martini",
    otherNames: "The Silver Bullet",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Martini / Nick & Nora",
    alcoholLevel: "High (~34% ABV)",
    alcoholScore: 5,
    tasteProfile: "Bone-Dry, Botanical, Crisp & Clean",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it very cold, then sip slowly as the aromas open.",
    difficulty: 2,
    popularity: 9.7,
    proTip: "Pre-chill both the glass and your mixing vessel in the freezer. A lukewarm Martini is an unforgivable cocktail sin; it must be ice cold.",
    ingredients: [
      { amountOz: "2.5 oz", amountMl: "75 ml", item: "The Botanist Islay Dry Gin", substitute: "Tanqueray London Dry Gin | Monkey 47 Schwarzwald Dry Gin", inventoryId: "the-botanist-gin", ingredientGroup: "gin" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Martini Extra Dry Vermouth", substitute: "Lillet Blanc (for delicate floral dryness)", inventoryId: "martini-extra-dry" },
      { amountOz: "1 dash", amountMl: "1 dash", item: "Orange Bitters (Optional)", substitute: "Angostura orange bitters", inventoryId: "angostura-bitters" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Lemon Peel Twist or Spanish Green Olive", substitute: "Cocktail onion (Gibson)", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Store a martini or Nick & Nora glass in the freezer for at least 15 minutes before serving.",
      "Fill a mixing glass with clean, dense ice cubes.",
      "Pour in Tanqueray gin and Martini Extra Dry vermouth.",
      "Stir gently and continuously for 30–40 seconds until frosty cold.",
      "Fine strain into the chilled glass.",
      "Express a lemon peel twist over the surface and drop it in, or skewer a green olive."
    ],
    tags: ["gin", "dry", "martini", "classic", "elegant"]
  },
  {
    id: "espresso-martini",
    name: "Espresso Martini",
    otherNames: "Vodka Espresso, Hazelnut Espresso Martini (Frangelico)",
    category: "Cocktail",
    baseSpirit: "Vodka",
    glassware: "Coupe / Martini",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Roasty, Rich, Coffee Crema & Velvety",
    bestMoment: "Best for after dinner or alongside a small dessert, when you’re in an indulgent and unhurried mood. Serve it cold in the suggested glass and sip slowly, like a liquid dessert.",
    difficulty: 3,
    popularity: 9.9,
    proTip: "Freshly pulled hot espresso produces the thickest crema! The temperature contrast against ice shocks the oils into creating a luxuriant, velvety froth. Float 3 coffee beans for health, wealth, and happiness.\n\nReady-to-serve shortcut: Lawrenny Espresso Martini is a complete cocktail, not a coffee-liqueur substitute. Use its separate ready-to-serve recipe rather than combining it with these scratch ingredients.\n\nClassic 1-Ingredient Variants:\n• Hazelnut Espresso Martini: Add or swap 0.75 oz of Frangelico Hazelnut Liqueur for a toasted nutty, Nutella-like finish.\n• Mezcal Espresso Martini: Swap vodka for Topanito Mezcal for an astonishing pairing of smoke, roasted agave, and espresso.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Absolut Vodka Original Blue", substitute: "Smirnoff Red Vodka", inventoryId: "absolut-blue", ingredientGroup: "neutral-vodka" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Kahlúa Coffee Liqueur", substitute: "Frangelico Hazelnut Liqueur (Hazelnut Martini) or Walcher Coffee", inventoryId: "kahlua" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Espresso (Hot or Room Temp)", substitute: "Strong cold brew concentrate", inventoryId: "fresh-espresso" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Simple Syrup", substitute: "Agave or Demerara syrup", inventoryId: "simple-syrup" },
      { amountOz: "3 beans", amountMl: "3 beans", item: "Whole Coffee Beans (Garnish)", substitute: "Cocoa powder dusting", inventoryId: "coffee-beans" }
    ],
    instructions: [
      "Pull a fresh shot of rich espresso.",
      "Add vodka, Kahlúa (or Frangelico), simple syrup, and espresso into a cocktail shaker.",
      "Fill shaker with dense ice and shake aggressively for 15 seconds.",
      "Double strain through a fine mesh strainer into a chilled coupe or martini glass.",
      "Carefully float 3 coffee beans on the center of the dense crema foam (health, wealth, happiness)."
    ],
    tags: ["vodka", "kahlua", "frangelico", "coffee", "espresso", "modern-classic", "after-dinner", "in-stock"]
  },
  {
    id: "lawrenny-ready-espresso-martini",
    name: "Lawrenny Ready-to-Serve Espresso Martini",
    otherNames: "Lawrenny Espresso Martini",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Coupe / Martini",
    alcoholLevel: "Medium (~18% ABV before dilution)",
    alcoholScore: 3,
    tasteProfile: "Honeyed Cold Brew, Mocha, Toasted Wattle Seed & Warm Spice",
    bestMoment: "Best for an after-dinner treat or an easy round with friends, when you want rich coffee flavor without building a cocktail from separate ingredients. Shake it very cold and serve at once in a chilled coupe.",
    difficulty: 1,
    popularity: 8.8,
    proTip: "Lawrenny describes this as a complete espresso martini made with cold-brew coffee, local bush and meadow honey, toasted wattle seed, vanilla, nutmeg, cinnamon, and cocoa. The producer says to pour over ice, shake, and serve; the 90 ml measure here is a suggested single serve, not a stated producer measure.",
    ingredients: [
      { amountOz: "3 oz", amountMl: "90 ml", item: "Lawrenny Espresso Martini", substitute: "Serve as bottled; no additional vodka, coffee liqueur, espresso, or syrup needed", inventoryId: "lawrenny-espresso-martini" }
    ],
    instructions: [
      "Measure 90 ml of Lawrenny Espresso Martini into a shaker filled with ice.",
      "Shake until very cold and lightly frothy, about 10 seconds.",
      "Strain into a chilled coupe or martini glass and serve immediately."
    ],
    tags: ["lawrenny", "espresso-martini", "ready-to-serve", "coffee", "after-dinner", "in-stock"]
  },
  {
    id: "mojito",
    name: "Classic Mojito",
    otherNames: "Cuban Highball",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Highball / Collins",
    alcoholLevel: "Low-Medium (~12% ABV)",
    alcoholScore: 2,
    tasteProfile: "Crisp, Minty, Sweet & Refreshing",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it straight away while frosty and aromatic.",
    difficulty: 4,
    popularity: 9.8,
    proTip: "Press mint leaves gently—do not shred or pulverize them! Shredding releases bitter chlorophyll; a light muddle releases pure essential oils.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "White Rum", substitute: "Any crisp light rum", inventoryId: "bacardi-superior", ingredientGroup: "white-rum" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lime Juice", substitute: "Half a fresh lime cut into wedges", inventoryId: "fresh-limes", ingredientGroup: "fresh-lime" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Simple Syrup (or 2 tsp sugar)", substitute: "Granulated sugar or agave", inventoryId: "simple-syrup", ingredientGroup: "simple-syrup" },
      { amountOz: "8-10 leaves", amountMl: "8-10 leaves", item: "Fresh Spearmint Leaves", substitute: "Fresh mint sprigs", inventoryId: "fresh-mint", ingredientGroup: "fresh-mint" },
      { amountOz: "Top up", amountMl: "Top up", item: "Chang Soda Water", substitute: "Club soda", inventoryId: "chang-soda-water", ingredientGroup: "soda-water" }
    ],
    instructions: [
      "In a tall highball glass, gently press mint leaves with simple syrup and lime juice using a muddler.",
      "Add white rum and fill the glass halfway with crushed ice.",
      "Stir with a bar spoon to bring the mint and spirit together.",
      "Pack the glass to the top with more crushed ice and top with Chang Soda Water.",
      "Slap a mint sprig against your palm to awaken aromatics, and nestle it beside a lime wheel."
    ],
    tags: ["rum", "mint", "summer", "refreshing", "cuba", "classic"]
  },
  {
    id: "whiskey-sour",
    name: "Whiskey Sour",
    otherNames: "Boston Sour (with egg white), Rum Sour, New York Sour",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Coupe or Rocks",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Tart, Velvety, Citrus & Oak",
    bestMoment: "Best for after dinner or alongside a small dessert, when you’re in an indulgent and unhurried mood. Serve it cold in the suggested glass and sip slowly, like a liquid dessert.",
    difficulty: 3,
    popularity: 9.7,
    proTip: "Perform a 'dry shake' (shake all liquid ingredients without ice first) to emulsify the egg white, followed by a 'wet shake' with ice. Drop 2-3 drops of Angostura bitters atop the white foam.\n\nClassic 1-Ingredient Sour Variants:\n• Rum Sour: Swap bourbon for 2 oz Mount Gay Black Barrel Barbados Rum (or Bacardi Superior) for a bright, tropical, sugarcane-rich sour.\n• New York Sour: Gently float 0.5 oz of dry red wine over the top of the foam.\n• Amaretto Sour: Swap bourbon for Disaronno Amaretto (or use 1.5 oz amaretto + 0.75 oz bourbon).\n• White Dog Sour: Swap bourbon for 2 oz Moonshine Original Unaged Grain Spirit (93 Proof) for a crisp, sweet-corn Prohibition-style sour.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Jim Beam Black Bourbon (or JD Bonded Rye)", substitute: "Mount Gay Black Barrel Rum (for Rum Sour) or Jack Daniel's Bonded Rye", inventoryId: "jim-beam-black", ingredientGroup: "rye-bourbon" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh pressed lemon or lime juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Simple Syrup", substitute: "Agave or honey syrup", inventoryId: "simple-syrup" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Egg White (or Aquafaba)", substitute: "Omit for classic non-foamy sour", inventoryId: "egg-white" },
      { amountOz: "2 drops", amountMl: "2 drops", item: "Angostura Bitters", substitute: "Aromatic bitters on foam", inventoryId: "angostura-bitters" }
    ],
    instructions: [
      "Add spirit (bourbon or rum), citrus juice, simple syrup, and egg white to a shaker without ice.",
      "Dry shake vigorously for 10 seconds to create an emulsion.",
      "Add ice cubes and wet shake hard for 12 seconds until frosty.",
      "Fine strain into a chilled coupe or rocks glass over fresh ice.",
      "Gently place 2-3 drops of Angostura bitters atop the white foam, dragging a toothpick through to create hearts."
    ],
    tags: ["whiskey", "sour", "rum", "egg-white", "classic", "velvety", "in-stock"]
  },
  {
    id: "aperol-spritz",
    name: "Aperol Spritz",
    otherNames: "Spritz Veneziano",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Large Wine Glass",
    alcoholLevel: "Low (~11% ABV)",
    alcoholScore: 2,
    tasteProfile: "Bittersweet, Bubbly, Citrus & Aperitivo",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it very cold and let each slow sip open up.",
    difficulty: 3,
    popularity: 9.9,
    proTip: "Remember the 3-2-1 rule: 3 parts Prosecco, 2 parts Aperol, 1 splash of soda. Always add Prosecco before Aperol to avoid settling at the bottom.",
    ingredients: [
      { amountOz: "3 oz", amountMl: "90 ml", item: "Prosecco", substitute: "Any crisp dry sparkling wine or Champagne", inventoryId: "prosecco", ingredientGroup: "prosecco" },
      { amountOz: "2 oz", amountMl: "60 ml", item: "Aperol", substitute: "Campari (for a bolder, bitter Spritz)", inventoryId: "aperol", ingredientGroup: "aperol" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Chang Soda Water", substitute: "Club soda", inventoryId: "chang-soda-water", ingredientGroup: "soda-water" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Orange Slice & Green Olive", substitute: "Orange wheel", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Fill a large wine glass generously with ice cubes.",
      "Pour in Prosecco first.",
      "Add Aperol in a circular motion to naturally blend.",
      "Top with a splash of Chang Soda Water.",
      "Stir gently once with a bar spoon so you do not break the bubbles.",
      "Garnish with a fresh orange slice."
    ],
    tags: ["aperol", "prosecco", "spritz", "summer", "bubbly", "italian", "in-stock"]
  },
  {
    id: "daiquiri",
    name: "Classic Daiquiri",
    otherNames: "The Barman's Litmus Test",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Coupe",
    alcoholLevel: "Medium-High (~22% ABV)",
    alcoholScore: 3,
    tasteProfile: "Crisp, Tart, Sweet & Pure Rum",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 3,
    popularity: 9.7,
    proTip: "The ultimate bartender test of balance: exactly 2:1:0.75 (Rum, Lime, Sugar). Shake as hard as humanly possible for 10 seconds to create tiny ice shards.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "White Rum", substitute: "Any quality light rum", inventoryId: "bacardi-superior", ingredientGroup: "white-rum" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Lime Juice", substitute: "Fresh lime only", inventoryId: "fresh-limes", ingredientGroup: "fresh-lime" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Simple Syrup", substitute: "Demerara syrup or superfine sugar", inventoryId: "simple-syrup", ingredientGroup: "simple-syrup" }
    ],
    instructions: [
      "Chill a coupe glass in the freezer.",
      "Combine white rum, fresh lime juice, and simple syrup in a cocktail shaker.",
      "Fill shaker with ice and shake with maximum power for 10-12 seconds.",
      "Double strain through a fine mesh strainer into the chilled coupe.",
      "Garnish with a clean lime wheel floated or on the rim."
    ],
    tags: ["rum", "sour", "classic", "cuba", "simple", "balanced"]
  },
  {
    id: "manhattan",
    name: "Manhattan",
    otherNames: "The Queen of Cocktails",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Coupe / Nick & Nora",
    alcoholLevel: "High (~30% ABV)",
    alcoholScore: 5,
    tasteProfile: "Spicy, Herbal, Dark Cherry & Warming",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it very cold and let each slow sip open up.",
    difficulty: 2,
    popularity: 9.7,
    proTip: "Always use Rye whiskey for classic spice and bite. Bourbon can make a Manhattan overly cloying when paired with sweet vermouth.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Jack Daniel's Bonded Rye", substitute: "Rittenhouse Straight Rye Whisky | Jim Beam Black Aged Bourbon", inventoryId: "jd-bonded-rye", ingredientGroup: "rye-bourbon" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Martini Rosso Red Vermouth", substitute: "Sweet red vermouth", inventoryId: "martini-rosso" },
      { amountOz: "2 dashes", amountMl: "2 dashes", item: "Angostura Bitters", substitute: "Aromatic bitters", inventoryId: "angostura-bitters" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Expressed orange twist (or maraschino cherry)", substitute: "Maraschino cherry", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Chill a coupe or Nick & Nora glass.",
      "In a mixing glass, combine rye whiskey, Martini Rosso vermouth, and Angostura bitters.",
      "Add ice and stir smoothly for 30 seconds until ice cold.",
      "Strain into the chilled glass.",
      "Garnish with an expressed orange twist or a maraschino cherry."
    ],
    tags: ["whiskey", "rye", "vermouth", "classic", "spirit-forward"]
  },
  {
    id: "moscow-mule",
    name: "Moscow Mule",
    otherNames: "Vodka Buck, Kentucky Mule, Bourbon & Ginger, London Mule, Mexican Mule",
    category: "Cocktail",
    baseSpirit: "Vodka",
    glassware: "Copper Mug / Highball",
    alcoholLevel: "Low-Medium (~12% ABV)",
    alcoholScore: 2,
    tasteProfile: "Zesty, Spicy Ginger & Ice Cold",
    bestMoment: "Best for an evening catch-up or a relaxed pause between plans, when you’re in an easygoing and conversational mood. Serve it as directed and take time with the aroma and finish.",
    difficulty: 3,
    popularity: 9.8,
    proTip: "A copper mug conducts cold immediately, frosting the rim so every sip is shockingly refreshing. Both in-stock ginger beers shine here: Fever-Tree brings a dry, punchy fiery snap, while Bundaberg offers a richer, sweet craft-brewed depth.\n\nClassic 1-Ingredient Mule / Buck Variants:\n• Kentucky Mule (Bourbon & Ginger): Swap vodka for 2 oz Jim Beam Black Bourbon with an expressed orange peel for warm oak, caramel, and spicy ginger heat.\n• Dark 'n' Stormy (Bermuda Mule): Swap vodka for Myers's Original Dark Rum.\n• London Mule (Gin Buck): Swap vodka for Tanqueray London Dry Gin.\n• Mexican Mule: Swap vodka for Teremana Tequila or Topanito Mezcal.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Smirnoff Red Vodka (or Absolut Blue)", substitute: "Absolut Vodka Original Blue", inventoryId: "smirnoff-red", ingredientGroup: "vodka" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh pressed lime juice", inventoryId: "fresh-limes" },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Fever-Tree Premium Ginger Beer (or Bundaberg)", substitute: "Bundaberg Ginger Beer or Schweppes Ginger Ale", inventoryId: "fever-tree-ginger-beer", ingredientGroup: "ginger-beer" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Lime Wheel & Mint Sprig", substitute: "Candied ginger", inventoryId: "fresh-limes" }
    ],
    instructions: [
      "Fill a copper mug or highball glass with crushed ice.",
      "Add vodka and fresh lime juice.",
      "Top with premium fiery ginger beer (Fever-Tree or Bundaberg).",
      "Stir gently with a bar spoon to combine.",
      "Garnish with a lime wheel and a fresh sprig of slapped mint."
    ],
    tags: ["vodka", "ginger", "ginger-beer", "refreshing", "mule", "copper-mug", "in-stock"]
  },
  {
    id: "pina-colada",
    name: "Piña Colada",
    otherNames: "Puerto Rican National Cocktail",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Hurricane / Tiki Mug",
    alcoholLevel: "Medium (~14% ABV)",
    alcoholScore: 3,
    tasteProfile: "Tropical, Creamy, Coconut & Sweet",
    bestMoment: "Best for after dinner or alongside a small dessert, when you’re in an indulgent and unhurried mood. Serve it cold in the suggested glass and sip slowly, like a liquid dessert.",
    difficulty: 4,
    popularity: 9.8,
    proTip: "Float a dark rum cap (Myers's Dark Rum) over the top just before serving for a rich, aromatic molasses aroma on your first sip.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Bacardi Superior White Rum", substitute: "Malibu Coconut Rum for sweeter profile", inventoryId: "bacardi-superior", ingredientGroup: "white-rum" },
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Coconut Cream (Cream of Coconut)", substitute: "Coconut milk + simple syrup", inventoryId: "coconut-cream" },
      { amountOz: "3 oz", amountMl: "90 ml", item: "Pineapple Juice", substitute: "Fresh crushed pineapple", inventoryId: "pineapple-juice" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh lime", inventoryId: "fresh-limes" },
      { amountOz: "0.5 oz float", amountMl: "15 ml float", item: "Dark/Aged Rum (Myers's or Mount Gay Black Barrel)", substitute: "Aged dark rum float", inventoryId: "myers-dark-rum", ingredientGroup: "dark-rum", preferNonPremium: true }
    ],
    instructions: [
      "Add white rum, coconut cream, pineapple juice, lime juice, and a cup of crushed ice into a blender (or shaker).",
      "Blend until smooth and frosty (or shake aggressively for 20 seconds).",
      "Pour into a chilled hurricane glass.",
      "Float Myers's Dark Rum gently on top using the back of a spoon.",
      "Garnish with a pineapple wedge, maraschino cherry, and cocktail umbrella."
    ],
    tags: ["rum", "tiki", "tropical", "coconut", "pineapple", "summer", "in-stock"]
  },
  {
    id: "cosmopolitan",
    name: "Cosmopolitan",
    otherNames: "The Cosmo",
    category: "Cocktail",
    baseSpirit: "Vodka",
    glassware: "Coupe / Martini",
    alcoholLevel: "Medium (~20% ABV)",
    alcoholScore: 3,
    tasteProfile: "Tart, Citrusy, Crisp & Pink",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it well chilled and enjoy it before it warms.",
    difficulty: 3,
    popularity: 9.6,
    proTip: "The original 1988 modern classic created by Toby Cecchini at The Odeon in Tribeca called specifically for Absolut Citron, which provides vibrant lemon-oil brightness without sweetness. The cranberry juice is meant to provide a blush pink hue and tart acidity, not turn it into a red fruit punch.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Absolut Citron (or Absolut Vodka)", substitute: "Absolut Vodka Original Blue / Smirnoff Red", inventoryId: "absolut-citron", ingredientGroup: "vodka" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Cointreau", substitute: "Lumina Triple Sec or Grand Marnier", inventoryId: "cointreau" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh lime juice", inventoryId: "fresh-limes" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Cranberry Juice", substitute: "Tart unsweetened cranberry", inventoryId: "cranberry-juice" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Flamed Orange Peel", substitute: "Lime wheel", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Chill a martini or coupe glass.",
      "Add Absolut Citron (or vodka), Cointreau, lime juice, and cranberry juice into a shaker with ice.",
      "Shake vigorously for 12 seconds until thoroughly chilled.",
      "Double strain into the chilled glass.",
      "Flame an orange peel over the glass to express caramelized citrus oils over the pink surface."
    ],
    tags: ["vodka", "cointreau", "cranberry", "citrus", "modern-classic"]
  },
  {
    id: "lemon-drop-martini",
    name: "Lemon Drop Martini",
    otherNames: "Citrus Martini",
    category: "Cocktail",
    baseSpirit: "Vodka",
    glassware: "Martini / Coupe",
    alcoholLevel: "Medium (~22% ABV)",
    alcoholScore: 3,
    tasteProfile: "Bright Citrus, Crisp Tart Lemon, Silky Sugar Rim",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it well chilled and enjoy it before it warms.",
    difficulty: 3,
    popularity: 9.7,
    proTip: "Invented in the 1970s at Henry Africa's in San Francisco as the quintessential 'fern bar' cocktail. Absolut Citron was tailor-made for this drink: its crisp citrus oils cut through the lemon acidity without turning bitter. Always double-strain to keep citrus pulp and ice chips off the drink surface.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Absolut Citron Vodka", substitute: "Absolut Vodka Original Blue / Smirnoff Red", inventoryId: "absolut-citron", ingredientGroup: "vodka" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Cointreau (or Triple Sec)", substitute: "Lumina Triple Sec", inventoryId: "cointreau" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lime juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Simple Syrup", substitute: "Agave syrup or fine caster sugar", inventoryId: "simple-syrup" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Granulated Sugar (Rim) & Lemon Wheel", substitute: "Sugar rim", inventoryId: "granulated-sugar" }
    ],
    instructions: [
      "Run a fresh lemon wedge around half the rim of a chilled martini or coupe glass, then dip the rim into granulated sugar.",
      "Add Absolut Citron, Cointreau, fresh lemon juice, and simple syrup into a cocktail shaker with plenty of ice.",
      "Shake vigorously for 12 seconds until thoroughly chilled and frosty.",
      "Double-strain into the prepared glass.",
      "Float a thin lemon wheel on top."
    ],
    tags: ["vodka", "citrus", "lemon", "cointreau", "martini", "sweet-sour"]
  },
  {
    id: "bloody-mary",
    name: "Bloody Mary",
    otherNames: "The Morning After Remedy",
    category: "Cocktail",
    baseSpirit: "Vodka",
    glassware: "Highball / Collins",
    alcoholLevel: "Low-Medium (~12% ABV)",
    alcoholScore: 2,
    tasteProfile: "Savory, Spicy, Umami & Tomato",
    bestMoment: "Best for brunch, a hearty weekend lunch, or a late-night snack, when you’re in a bold and convivial mood. Serve it cold and take small sips between bites.",
    difficulty: 3,
    popularity: 9.4,
    proTip: "Do not shake hard with ice! Shaking thins out the tomato juice and makes it watery. 'Roll' it gently between shaker tins 4-5 times.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Smirnoff Red Vodka (or Absolut Blue)", substitute: "Absolut Vodka Original Blue", inventoryId: "smirnoff-red", ingredientGroup: "neutral-vodka" },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Tomato Juice", substitute: "Clamato juice (Bloody Caesar)", inventoryId: "tomato-juice" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "3 dashes", amountMl: "3 dashes", item: "Worcestershire Sauce", substitute: "Soy sauce + balsamic", inventoryId: "worcestershire-sauce" },
      { amountOz: "3 drops", amountMl: "3 drops", item: "Tabasco Hot Sauce", substitute: "Sriracha or black pepper", inventoryId: "tabasco-sauce" },
      { amountOz: "Pinch", amountMl: "Pinch", item: "Celery Salt & Black Pepper", substitute: "Kosher salt", inventoryId: "coarse-salt" }
    ],
    instructions: [
      "Rim a highball glass with celery salt.",
      "Add vodka, tomato juice, lemon juice, Worcestershire, Tabasco, salt, and pepper to a shaker tin with ice.",
      "Gently roll the mixture back and forth between two shaker tins to mix without aerating or watering down.",
      "Strain into the prepared glass over fresh ice.",
      "Garnish with a celery stalk, lemon wedge, and olive skewer."
    ],
    tags: ["vodka", "savory", "brunch", "spicy", "tomato"]
  },
  {
    id: "french-75",
    name: "French 75",
    otherNames: "Soixante-Quinze, French 95 (Bourbon), French 76 (Vodka)",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Champagne Flute / Coupe",
    alcoholLevel: "Medium-High (~20% ABV)",
    alcoholScore: 4,
    tasteProfile: "Effervescent, Crisp, Botanical & Citrus",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it immediately after topping so the bubbles stay lively.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "Named after the French 75mm field artillery cannon because it hits with surprising punch! Chill the flute beforehand and pour the cold Prosecco slowly down a spiral bar spoon to keep the carbonation lively.\n\nFamous 1-Ingredient Bubbly Variants:\n• French 95: Swap London Dry Gin for 1.5 oz Jim Beam Black Bourbon for a richer, oaky, caramel-and-vanilla sparkling cocktail.\n• French 76: Swap Gin for Absolut Vodka for a crisp, citrus-driven sparkling cocktail.\n• French 75 (Cognac Style): Swap Gin for Hennessy VSOP Cognac for the historic 1915 Paris original.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "The Botanist Islay Dry Gin", substitute: "Tanqueray London Dry Gin | Monkey 47 Schwarzwald Dry Gin", inventoryId: "the-botanist-gin", ingredientGroup: "gin" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Simple Syrup", substitute: "Sugar syrup", inventoryId: "simple-syrup", ingredientGroup: "simple-syrup" },
      { amountOz: "3 oz", amountMl: "90 ml", item: "Prosecco", substitute: "Dry Champagne or sparkling wine", inventoryId: "prosecco", ingredientGroup: "prosecco" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Long Lemon Spiral Twist", substitute: "Lemon peel", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Chill a champagne flute.",
      "In a shaker filled with ice, combine gin (or bourbon/cognac), fresh lemon juice, and simple syrup.",
      "Shake vigorously for 10 seconds.",
      "Strain into the chilled flute.",
      "Slowly top with cold Prosecco.",
      "Garnish with an elegant spiral lemon twist draped inside the flute."
    ],
    tags: ["gin", "bourbon", "prosecco", "champagne", "bubbly", "celebration", "classic", "in-stock"]
  },
  {
    id: "mai-tai",
    name: "Mai Tai",
    otherNames: "Trader Vic's 1944 Original",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Rocks / Double Old Fashioned",
    alcoholLevel: "High (~28% ABV)",
    alcoholScore: 4,
    tasteProfile: "Nutty, Citrusy, Molasses & Island Spice",
    bestMoment: "Best for after dinner or alongside a small dessert, when you’re in an indulgent and unhurried mood. Serve it cold in the suggested glass and sip slowly, like a liquid dessert.",
    difficulty: 4,
    popularity: 9.8,
    proTip: "Mai Tai means 'Out of this world - the best' in Tahitian. Authentic 1944 Mai Tai contains zero pineapple juice or orange juice—only rum, lime, curacao, and almond orgeat.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Bacardi Superior White Rum", substitute: "Aged amber rum", inventoryId: "bacardi-superior", ingredientGroup: "white-rum" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Dark/Aged Rum (Myers's or Mount Gay Black Barrel)", substitute: "Jamaican pot still dark rum", inventoryId: "myers-dark-rum", ingredientGroup: "dark-rum" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Cointreau (or Grand Marnier)", substitute: "Grand Marnier or Lumina Triple Sec", inventoryId: "cointreau" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Orgeat Syrup", substitute: "Disaronno Amaretto + drop of simple syrup", inventoryId: "orgeat-syrup" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lime Juice", substitute: "Fresh lime juice", inventoryId: "fresh-limes" }
    ],
    instructions: [
      "Save the spent lime shell half after juicing.",
      "In a shaker with crushed ice, combine Bacardi rum, Cointreau, orgeat, and fresh lime juice.",
      "Shake vigorously for 10 seconds.",
      "Pour unstrained (with the crushed ice) into a double rocks glass.",
      "Float Myers's Dark Rum over the top.",
      "Invert the spent lime shell onto the ice (representing an island) and plant a slapped mint bouquet next to it (representing a palm tree)."
    ],
    tags: ["rum", "tiki", "orgeat", "exotic", "classic", "tropical"]
  },
  {
    id: "boulevardier",
    name: "Boulevardier",
    otherNames: "The Bourbon Negroni",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Coupe or Rocks",
    alcoholLevel: "High (~28% ABV)",
    alcoholScore: 5,
    tasteProfile: "Bittersweet, Warm Bourbon, Cherry & Herbal",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it very cold and let each slow sip open up.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "Try a 1.5 : 1 : 1 ratio (1.5 oz Bourbon to 1 oz Campari and 1 oz Sweet Vermouth) so the whiskey shines through the assertive bitterness of Campari.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Jim Beam Black Aged Bourbon", substitute: "Rittenhouse Straight Rye Whisky | Jack Daniel's Bonded Rye", inventoryId: "jim-beam-black", ingredientGroup: "rye-bourbon" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Campari", substitute: "Aperol (sweeter, lower ABV)", inventoryId: "campari" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Martini Rosso Red Vermouth", substitute: "Sweet red vermouth", inventoryId: "martini-rosso" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Orange Peel Twist", substitute: "Brandied cherry", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Fill a mixing glass with plenty of ice.",
      "Pour in Jim Beam Black bourbon, Campari, and Martini Rosso red vermouth.",
      "Stir gracefully for 30 seconds until well-chilled and smooth.",
      "Strain into a chilled coupe or over a large rock in a lowball glass.",
      "Express orange peel oil over the surface and drop it into the glass."
    ],
    tags: ["bourbon", "whiskey", "campari", "vermouth", "speakeasy", "bittersweet"]
  },
  {
    id: "paloma",
    name: "Paloma",
    otherNames: "The National Drink of Mexico, Añejo Paloma, Smoky Mezcal Paloma",
    category: "Cocktail",
    baseSpirit: "Tequila/Mezcal",
    glassware: "Highball / Collins",
    alcoholLevel: "Low-Medium (~13% ABV)",
    alcoholScore: 2,
    tasteProfile: "Grapefruit, Citrus, Tart, Salty & Fizzy",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it immediately after topping so the bubbles stay lively.",
    difficulty: 2,
    popularity: 9.8,
    proTip: "A tiny pinch of sea salt directly inside the drink cuts through the bitterness of the grapefruit and heightens the sweet agave notes of Teremana. Salt only half the rim so you have the choice of salted or crisp sips.\n\nClassic 1-Ingredient Variants:\n• Añejo Paloma: Use 1.5 oz Teremana Añejo plus 0.5 oz blanco tequila; the oak and vanilla make the grapefruit feel richer and more layered while keeping the drink bright.\n• Cristalino Paloma: Use Código 1530 Reposado Cristalino for a smooth, lightly oaked variation that stays visually clear and lets the grapefruit remain bright.\n• Smoky Mezcal Paloma: Swap Teremana Tequila for 2 oz Topanito Mezcal Artesanal Espadín (52% ABV) for an incredible earthy campfire smoke and mineral depth that cuts through the tart grapefruit.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Teremana Tequila", substitute: "Código 1530 Reposado Cristalino, Topanito Mezcal, or Teremana Añejo", inventoryId: "teremana-tequila", ingredientGroup: "tequila" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh pressed lime", inventoryId: "fresh-limes" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Agave Syrup", substitute: "Simple syrup", inventoryId: "agave-syrup" },
      { amountOz: "3 oz", amountMl: "90 ml", item: "Pink Grapefruit Juice", substitute: "Grapefruit soda (Jarritos / Squirt)", inventoryId: "grapefruit-juice" },
      { amountOz: "Top up", amountMl: "Top up", item: "Chang Soda Water", substitute: "Club soda", inventoryId: "chang-soda-water" },
      { amountOz: "Rim", amountMl: "Rim", item: "Salt Rim & Grapefruit Wedge", substitute: "Tajin or smoked chili salt rim", inventoryId: "coarse-salt" }
    ],
    instructions: [
      "Rim half of a highball glass with coarse salt.",
      "Fill the glass with ice cubes.",
      "Add Teremana tequila (or Mezcal), fresh lime juice, and agave syrup.",
      "Add grapefruit juice and top with Chang Soda Water.",
      "Stir gently to combine, and garnish with a fresh grapefruit slice."
    ],
    tags: ["tequila", "reposado", "mezcal", "grapefruit", "mexico", "refreshing", "summer", "in-stock"]
  },
  {
    id: "dark-n-stormy",
    name: "Dark 'n' Stormy",
    otherNames: "Bermuda Highball, Spicy Storm, Rum Buck",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Highball",
    alcoholLevel: "Medium (~15% ABV)",
    alcoholScore: 3,
    tasteProfile: "Spicy Ginger, Dark Molasses, Lime & Rich Fizz",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it immediately after topping so the bubbles stay lively.",
    difficulty: 3,
    popularity: 9.7,
    proTip: "Pour ginger beer and fresh lime juice first, then gently float Myers's Dark Rum (or Mount Gay Black Barrel) over the back of a spoon to create the ominous dark storm-cloud layer. Fever-Tree's 3-ginger blend provides the fiery ginger snap that balances the sweet molasses of the dark rum. For a lighter, sweeter highball, substitute with Schweppes Ginger Ale.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Dark/Aged Rum (Myers's or Mount Gay Black Barrel)", substitute: "Mount Gay Barbados Rum Black Barrel", inventoryId: "myers-dark-rum", ingredientGroup: "dark-rum", preferNonPremium: true },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Fever-Tree Premium Ginger Beer (or Bundaberg)", substitute: "Bundaberg Ginger Beer or Schweppes Ginger Ale", inventoryId: "fever-tree-ginger-beer", ingredientGroup: "ginger-beer" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh lime wedge squeezed", inventoryId: "fresh-limes" }
    ],
    instructions: [
      "Fill a tall highball glass with clean ice cubes.",
      "Add in-stock Fever-Tree ginger beer and fresh lime juice; stir once.",
      "Using the back of a bar spoon against the inside edge of the glass, slowly float Myers's Dark Rum on top.",
      "Do not stir before serving to preserve the dramatic two-tone layer.",
      "Garnish with a lime wheel on the rim."
    ],
    tags: ["dark-rum", "rum", "ginger", "ginger-beer", "bermuda", "refreshing", "layered", "in-stock"]
  },
  {
    id: "tom-collins",
    name: "Tom Collins",
    otherNames: "The Sparkling Gin Lemonade, John Collins (Vodka), Colonel Collins (Bourbon)",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Collins / Highball",
    alcoholLevel: "Low-Medium (~12% ABV)",
    alcoholScore: 2,
    tasteProfile: "Crisp, Sparkling Lemonade & Botanical",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it immediately after topping so the bubbles stay lively.",
    difficulty: 2,
    popularity: 9.5,
    proTip: "Think of this as the ultimate adult sparkling lemonade. Shaking the Tanqueray gin, fresh lemon, and simple syrup before adding soda prevents sugar from settling at the base. Tanqueray's bold juniper easily stands up to the heavy fizz of Chang Soda Water.\n\nClassic 1-Ingredient Collins Variants:\n• John Collins (Vodka Collins): Swap gin for 2 oz Absolut Vodka for a clean, sparkling citrus cooler.\n• Colonel Collins: Swap gin for 2 oz Jim Beam Black Bourbon for a refreshing whiskey fizz.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Tanqueray London Dry Gin", substitute: "Absolut Vodka (John Collins) or Jim Beam Black (Colonel Collins)", inventoryId: "tanqueray-gin", ingredientGroup: "gin", preferNonPremium: true },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Simple Syrup", substitute: "Rich simple syrup", inventoryId: "simple-syrup", ingredientGroup: "simple-syrup" },
      { amountOz: "Top up", amountMl: "Top up", item: "Chang Soda Water", substitute: "Club soda", inventoryId: "chang-soda-water", ingredientGroup: "soda-water" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Lemon Wheel & Maraschino Cherry", substitute: "Lemon slice & mint sprig", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Combine Tanqueray gin, fresh lemon juice, and simple syrup in a shaker with ice.",
      "Shake for 10 seconds and strain into a tall Collins glass filled with fresh ice.",
      "Top with cold Chang Soda Water.",
      "Stir gently with a bar spoon to mix carbonation.",
      "Garnish with a lemon wheel and a maraschino cherry."
    ],
    tags: ["gin", "citrus", "collins", "summer", "refreshing", "in-stock"]
  },
  {
    id: "gimlet",
    name: "Classic Gimlet",
    otherNames: "The Royal Navy Sour, Vodka Gimlet",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe",
    alcoholLevel: "Medium-High (~24% ABV)",
    alcoholScore: 4,
    tasteProfile: "Zesty, Crisp, Sweet-Tart & Botanical",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 3,
    popularity: 9.5,
    proTip: "Fresh lime juice paired with simple syrup produces a far crisper, brighter cocktail than artificial bottled lime cordial. Shake hard with plenty of ice for 12 seconds to achieve proper chilling and dilution.\n\nClassic 1-Ingredient Variants:\n• Royal Navy Gimlet: Use Four Pillars Navy Strength Gin (58.8% ABV) — its finger lime and ginger botanicals make an electric, authentic Navy-proof sour.\n• Vodka Gimlet: Swap gin for 2 oz Absolut Vodka Original Blue.\n• Southside: Add 6–8 fresh mint leaves directly to the shaker.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "The Botanist Islay Dry Gin", substitute: "Four Pillars Navy Strength Gin | Tanqueray London Dry Gin | Monkey 47 Schwarzwald Dry Gin | Absolut Vodka (for a Vodka Gimlet)", inventoryId: "the-botanist-gin", ingredientGroup: "gin" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lime Juice", substitute: "Fresh squeezed lime only", inventoryId: "fresh-limes", ingredientGroup: "fresh-lime" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Simple Syrup", substitute: "Agave syrup", inventoryId: "simple-syrup", ingredientGroup: "simple-syrup" }
    ],
    instructions: [
      "Chill a coupe glass in your freezer for 5 minutes.",
      "Add Tanqueray gin, fresh lime juice, and simple syrup into a shaker filled with plenty of ice.",
      "Shake with energy for 12 seconds until ice-cold.",
      "Fine strain into the chilled coupe.",
      "Garnish with a thin lime wheel floating on top."
    ],
    tags: ["gin", "lime", "sour", "classic", "sharp", "in-stock"]
  },
  {
    id: "sazerac",
    name: "Sazerac",
    otherNames: "The Official Cocktail of New Orleans",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Rocks (No Ice)",
    alcoholLevel: "High (~35% ABV)",
    alcoholScore: 5,
    tasteProfile: "Spicy Rye, Anise, Bitter & Warm",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it very cold and let each slow sip open up.",
    difficulty: 4,
    popularity: 9.6,
    proTip: "Serve neat in a thoroughly chilled glass with no ice. The absinthe rinse should coat the glass walls before being discarded, leaving an ethereal herbal aroma.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Jack Daniel's Bonded Rye", substitute: "Rittenhouse Straight Rye Whisky | Jim Beam Black or Cognac", inventoryId: "jd-bonded-rye", ingredientGroup: "rye-bourbon" },
      { amountOz: "1 tsp", amountMl: "5 ml", item: "Absinthe (Rinse)", substitute: "White Sambuca or Herbsaint rinse", inventoryId: "pere-kermanns-absinthe", ingredientGroup: "absinthe" },
      { amountOz: "1 cube", amountMl: "1 cube", item: "Sugar Cube (or 0.25 oz Simple Syrup)", substitute: "Simple syrup", inventoryId: "simple-syrup" },
      { amountOz: "3 dashes", amountMl: "3 dashes", item: "Peychaud's Bitters", substitute: "Angostura bitters (2 dashes)", inventoryId: "peychaud-bitters" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Expressed Lemon Peel (Discarded)", substitute: "Lemon twist", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Chill an Old Fashioned rocks glass with crushed ice and water.",
      "In a mixing glass, muddle the sugar cube with Peychaud's (or Angostura) bitters and a splash of water until dissolved.",
      "Add rye whiskey and ice cubes; stir for 30 seconds.",
      "Dump the ice from the chilled rocks glass and pour in a dash of absinthe; roll to coat the inside walls and discard the excess.",
      "Strain the chilled rye into the absinthe-rinsed glass without ice.",
      "Express lemon peel oils over the drink, then discard the peel (traditional New Orleans style)."
    ],
    tags: ["rye", "new-orleans", "absinthe", "classic", "spirit-forward"]
  },
  {
    id: "sidecar",
    name: "Sidecar",
    otherNames: "The Paris Ritz Classic, White Lady (Chelsea Sidecar), Between the Sheets",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Coupe",
    alcoholLevel: "Medium-High (~26% ABV)",
    alcoholScore: 4,
    tasteProfile: "Oak, Orange, Sweet-Tart & Rich",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it as directed and take small, deliberate sips.",
    difficulty: 2,
    popularity: 9.5,
    proTip: "Sugar only half the coupe rim so the crunchy sweetness is optional. The classic 2 : 0.75 : 0.75 ratio strikes an ideal balance between rich grape spirit and tart citrus. Tsipouro Tyrnavou makes a drier, more rustic Greek pomace-spirit variation; use the same measure and adjust sweetness to taste.\n\nFamous 1-Ingredient Sour / Daisy Family Variants:\n• White Lady (Chelsea Sidecar): Swap Cognac for 1.5 oz Tanqueray London Dry Gin (and optionally add 0.5 oz egg white) for a crisp, floral, porcelain-foamed classic.\n• Between the Sheets: Split the base with 1 oz Bacardi Superior White Rum and 1 oz Cognac/Bourbon with Cointreau and lemon juice for a drier, prohibition-era twist.\n• Margarita: Swap Cognac for Tequila and lemon for fresh lime juice!",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Cognac / French Brandy (or Bourbon)", substitute: "Tsipouro Tyrnavou (Greek pomace-spirit variation), Tanqueray Gin (White Lady), Bacardi White Rum (Between the Sheets), or Jim Beam Black", inventoryId: "hennessy-vsop-cognac", ingredientGroup: "sidecar-base" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Cointreau", substitute: "Grand Marnier (Grand Sidecar) or Lumina Triple Sec", inventoryId: "cointreau", ingredientGroup: "triple-sec" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons", ingredientGroup: "fresh-lemon" },
      { amountOz: "Rim", amountMl: "Rim", item: "Granulated Sugar", substitute: "Superfine sugar rim", inventoryId: "granulated-sugar" }
    ],
    instructions: [
      "Wet half the rim of a coupe glass with a lemon wedge and dip into granulated sugar.",
      "Combine spirit (cognac, tsipouro, gin, or rum), Cointreau, and fresh lemon juice in a shaker with ice.",
      "Shake with vigor for 12 seconds until frosty.",
      "Double strain into the prepared coupe glass.",
      "Garnish with an expressed orange or lemon twist."
    ],
    tags: ["brandy", "cognac", "tsipouro", "gin", "rum", "cointreau", "sour", "classic", "paris", "in-stock"]
  },
  {
    id: "penicillin",
    name: "Penicillin",
    otherNames: "Sam Ross Modern Classic (2005)",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Rocks",
    alcoholLevel: "Medium-High (~22% ABV)",
    alcoholScore: 4,
    tasteProfile: "Malted Scotch, Spicy Ginger, Honey & Citrus",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it well chilled and enjoy it before it warms.",
    difficulty: 3,
    popularity: 9.8,
    proTip: "Johnnie Walker Black Label brings sweet malt and gentle smoke to the base. The traditional Penicillin uses a peated Scotch float, but this accessible version skips the extra bottle and lets the honey-ginger balance shine.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Johnnie Walker Black Label Scotch", substitute: "Any blended Scotch whisky", inventoryId: "jw-black-label", ingredientGroup: "scotch" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.38 oz", amountMl: "11 ml", item: "Honey Syrup (3:1 honey/water)", substitute: "Simple syrup with honey", inventoryId: "honey-syrup" },
      { amountOz: "0.38 oz", amountMl: "11 ml", item: "Spicy Ginger Syrup", substitute: "Schweppes Ginger Ale reduction or muddled fresh ginger", inventoryId: "ginger-syrup" }
    ],
    instructions: [
      "Add blended Scotch, lemon juice, honey syrup, and ginger syrup into a shaker with ice.",
      "Shake vigorously for 12 seconds.",
      "Strain over a large single ice cube in a rocks glass.",
      "Garnish with candied ginger or a fresh lemon wheel."
    ],
    tags: ["scotch", "ginger", "honey", "modern-classic", "in-stock"]
  },
  {
    id: "irish-coffee",
    name: "Irish Coffee",
    otherNames: "Buena Vista Classic",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Irish Coffee Glass / Mug",
    alcoholLevel: "Medium (~15% ABV)",
    alcoholScore: 3,
    tasteProfile: "Hot Roasty Coffee, Warming Whiskey & Sweet Cold Cream",
    bestMoment: "Best for after dinner or alongside a small dessert, when you’re in an indulgent and unhurried mood. Serve it cold in the suggested glass and sip slowly, like a liquid dessert.",
    difficulty: 4,
    popularity: 9.7,
    proTip: "Lightly whip heavy cream just until it forms soft ribbons—do NOT whip to stiff peaks. Pour it gently over the back of a warm spoon so it floats on hot coffee.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Jameson Irish Whiskey", substitute: "Jim Beam Black Aged Bourbon", inventoryId: "jameson-irish-whiskey", ingredientGroup: "irish-coffee-whiskey" },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Hot Fresh Brewed Coffee", substitute: "Fresh Americano / espresso + hot water", inventoryId: "fresh-espresso" },
      { amountOz: "1 tsp", amountMl: "5 ml", item: "Brown Sugar / Demerara Syrup", substitute: "Granulated sugar", inventoryId: "demerara-syrup" },
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Heavy Whipping Cream (Lightly whipped)", substitute: "Chilled fresh heavy cream", inventoryId: "whipping-heavy-cream" }
    ],
    instructions: [
      "Preheat an Irish coffee mug with hot boiling water; discard the water.",
      "Add brown sugar and hot coffee; stir until sugar is completely dissolved.",
      "Pour in whiskey and stir once.",
      "In a small shaker or bowl, lightly whip cold cream until thickened but still pourable.",
      "Place a warm barspoon just above the surface of the coffee and slowly pour cream over the back of the spoon to float a pristine 1/2-inch layer.",
      "Sip the hot whiskey-coffee through the cold velvety cream."
    ],
    tags: ["whiskey", "coffee", "hot", "cream", "winter", "cozy"]
  },
  {
    id: "long-island-iced-tea",
    name: "Long Island Iced Tea",
    otherNames: "LIIT, Tokyo Tea (Melon Variant), Adios Motherfucker / AMF (Blue Variant), Blue Motorcycle",
    category: "Cocktail",
    baseSpirit: "Vodka",
    glassware: "Highball / Collins / Hurricane",
    alcoholLevel: "High (~22% ABV)",
    alcoholScore: 5,
    tasteProfile: "Boozy, Sweet-Tart Citrus Lemon & Deceptively Smooth",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it as directed and take small, deliberate sips.",
    difficulty: 2,
    popularity: 9.8,
    proTip: "The classic Long Island combines four clear spirits, orange liqueur, lemon, simple syrup, and cola. Flash-shake briefly, strain over fresh ice, and use the soda mainly to finish the flavor and color.\n\nVariants keep the same four-spirit base and change the liqueur, lemon balance, and topper:\n- Tokyo Tea: replace Cointreau with 0.5 oz Midori and use lemon-lime soda instead of cola. Midori adds sweet honeydew and a vivid green color.\n- Adios Motherfucker (AMF): replace Cointreau with 0.5 oz blue Curacao, increase lemon juice from 0.75 oz to 1 oz, and top with lemon-lime soda instead of cola. Blue Curacao brings candied-orange notes and an electric blue color; the extra lemon and citrus soda make the finish brighter and tarter than the cola classic.",
    ingredients: [
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Smirnoff Red Vodka", substitute: "Absolut Vodka Original Blue", inventoryId: "smirnoff-red", ingredientGroup: "vodka" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Bacardi Superior White Rum", substitute: "Any quality light white rum", inventoryId: "bacardi-superior", ingredientGroup: "white-rum" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Tanqueray London Dry Gin", substitute: "Any dry botanical gin", inventoryId: "tanqueray-gin", ingredientGroup: "gin", preferNonPremium: true },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Teremana Tequila", substitute: "Blanco or reposado tequila", inventoryId: "teremana-tequila", ingredientGroup: "tequila", preferNonPremium: true },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Cointreau (Classic) / Midori (Tokyo Tea) / Blue Curacao (AMF)", substitute: "Cointreau for the classic | Midori for Tokyo Tea (sweet honeydew and green color) | Curacao Bleu for AMF (candied orange and blue color)", inventoryId: "cointreau", ingredientGroup: "triple-sec" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "1 oz for AMF (brighter and tarter) | Fresh house-made sour mix", inventoryId: "fresh-lemons", ingredientGroup: "fresh-lemon" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Simple Syrup", substitute: "Premium sugar syrup", inventoryId: "simple-syrup", ingredientGroup: "simple-syrup" },
      { amountOz: "Top up", amountMl: "Top up", item: "Cola (Classic) / Lemon-Lime Soda (Tokyo Tea & AMF)", substitute: "Coca-Cola for the classic | Lemon-Lime Soda for Tokyo Tea and AMF | Chang Soda Water for a drier finish | Schweppes Ginger Soda for a ginger-forward riff", inventoryId: "cola", ingredientGroup: "long-island-topper" }
    ],
    instructions: [
      "Fill a tall highball, Collins, or hurricane glass to the absolute brim with large ice blocks.",
      "Add vodka, white rum, gin, tequila, and the selected liqueur (Cointreau for classic, Midori for Tokyo Tea, or blue Curacao for AMF) to a shaker with ice.",
      "Add fresh lemon juice (0.75 oz for classic or Tokyo Tea; 1 oz for AMF) and simple syrup.",
      "Shake with maximum speed for exactly 6 to 8 seconds to drop the temperature without over-diluting the spirits.",
      "Strain into your prepared glass over the raw ice stack.",
      "Top with cola for the classic, lemon-lime soda for Tokyo Tea or AMF, or club soda for a drier finish.",
      "Garnish elegantly with a fresh lemon wheel on the rim and a maraschino cherry."
    ],
    tags: ["vodka", "rum", "gin", "tequila", "cointreau", "midori", "curacao-bleu", "party", "potent", "layered", "in-stock"]
  },
  {
    id: "tequila-sunrise",
    name: "Tequila Sunrise",
    otherNames: "The Rolling Stones Drink",
    category: "Cocktail",
    baseSpirit: "Tequila/Mezcal",
    glassware: "Highball / Hurricane",
    alcoholLevel: "Low-Medium (~12% ABV)",
    alcoholScore: 2,
    tasteProfile: "Fruity, Citrus, Sweet & Stunning Visuals",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "Do not stir after pouring the grenadine! Because grenadine has high sugar density, it sinks directly to the base and creates the iconic red-to-golden sunrise gradient.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Teremana Tequila", substitute: "Any blanco or reposado tequila", inventoryId: "teremana-tequila", ingredientGroup: "tequila" },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Fresh Orange Juice", substitute: "Sweet orange juice", inventoryId: "orange-juice" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Pomegranate Grenadine", substitute: "Raspberry Rhapsody syrup", inventoryId: "pomegranate-grenadine" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Orange Slice & Maraschino Cherry", substitute: "Cherry on pick", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Fill a highball glass with ice cubes.",
      "Pour in Teremana tequila and fresh orange juice; stir briefly to combine.",
      "Slowly pour Pomegranate Grenadine down the inside wall of the glass.",
      "Watch it settle at the bottom and gradually rise into a radiant gradient.",
      "Garnish with an orange wheel and a maraschino cherry on a skewer."
    ],
    tags: ["tequila", "reposado", "orange", "grenadine", "tropical", "visual", "sweet"]
  },
  {
    id: "amaretto-sour",
    name: "Amaretto Sour",
    otherNames: "Jeffrey Morgenthaler Style",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Rocks / Lowball",
    alcoholLevel: "Medium (~16% ABV)",
    alcoholScore: 3,
    tasteProfile: "Sweet Almond, Rich Bourbon, Tart Citrus & Silky Foam",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 3,
    popularity: 9.8,
    proTip: "The Morgenthaler secret: pairing Disaronno Amaretto with high-proof bourbon (Jim Beam Black / JD Bonded Rye) cuts the sweet almond liqueur into a magnificent, balanced masterpiece.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Disaronno Originale Amaretto", substitute: "Almond liqueur", inventoryId: "disaronno-amaretto" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Jim Beam Black Aged Bourbon", substitute: "Rittenhouse Straight Rye Whisky (100 Proof) | Jack Daniel's Bonded Rye", inventoryId: "jim-beam-black", ingredientGroup: "rye-bourbon" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Simple Syrup", substitute: "Demerara or agave", inventoryId: "simple-syrup" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Egg White", substitute: "Aquafaba or omit", inventoryId: "egg-white" }
    ],
    instructions: [
      "Add Disaronno, bourbon, fresh lemon juice, simple syrup, and egg white to a shaker without ice.",
      "Dry shake vigorously for 10 seconds to generate silky foam.",
      "Fill with ice and wet shake hard for 12 seconds.",
      "Strain over fresh ice in a rocks glass.",
      "Garnish with a brandied cherry and a lemon peel twist."
    ],
    tags: ["amaretto", "bourbon", "disaronno", "sour", "egg-white", "top-tier"]
  },
  {
    id: "white-russian",
    name: "White Russian",
    otherNames: "The Dude's Drink (The Big Lebowski), Black Russian, Mudslide",
    category: "Cocktail",
    baseSpirit: "Vodka",
    glassware: "Rocks / Old Fashioned",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Decadent Coffee, Creamy Vanilla & Smooth",
    bestMoment: "Best for after dinner or alongside a small dessert, when you’re in an indulgent and unhurried mood. Serve it cold in the suggested glass and sip slowly, like a liquid dessert.",
    difficulty: 3,
    popularity: 9.8,
    proTip: "Gently float heavy cream over the back of a spoon onto the vodka/Kahlúa base. Don't stir right away—admire the swirling marble cascade!\n\n1-Ingredient Variants:\n• Black Russian: Simply omit the heavy whipping cream (2 oz Absolut Vodka + 1 oz Kahlúa over ice) for the original 1949 dark, potent, coffee-forward nightcap.\n• Mudslide: Add 1 oz Baileys Irish Cream alongside the Kahlúa and cream for an ultra-rich dessert cocktail.\n• White Belgian: Swap cream for chocolate liqueur.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Absolut Vodka Original Blue", substitute: "Smirnoff Red Vodka", inventoryId: "absolut-blue", ingredientGroup: "neutral-vodka" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Kahlúa Coffee Liqueur", substitute: "Walcher Premium Coffee Liqueur", inventoryId: "kahlua", ingredientGroup: "coffee-liqueur" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Heavy Whipping Cream (or omit for Black Russian)", substitute: "Omit for Black Russian, or use whole milk / half-and-half / oat milk", inventoryId: "whipping-heavy-cream" }
    ],
    instructions: [
      "Fill a rocks glass with ice cubes.",
      "Pour in Absolut vodka and Kahlúa; stir briefly to chill.",
      "Carefully pour heavy cream over the back of a bar spoon so it floats on top (or omit cream for a Black Russian).",
      "Serve with a straw or enjoy watching the cream cascade down into the dark coffee layer."
    ],
    tags: ["vodka", "kahlua", "cream", "dessert", "classic", "movie", "in-stock"]
  },
  {
    id: "pink-russian",
    name: "Pink Russian",
    otherNames: "Strawberry White Russian",
    category: "Cocktail",
    baseSpirit: "Vodka",
    glassware: "Rocks / Old Fashioned",
    alcoholLevel: "Medium (~17% ABV)",
    alcoholScore: 3,
    tasteProfile: "Velvety Strawberry Cream, Roasted Coffee & Silky Vodka",
    bestMoment: "Best for after dinner or alongside a small dessert, when you’re in an indulgent and unhurried mood. Serve it cold in the suggested glass and sip slowly, like a liquid dessert.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "An official signature cocktail from the Tequila Rose distillery. Shaking aerates the strawberry cream with the rich coffee liqueur and clean vodka into an adult strawberry-cappuccino consistency. For a dramatic layered presentation, shake the vodka and Kahlúa first over ice, strain, and gently float chilled Tequila Rose and cream on top.",
    ingredients: [
      {
        amountOz: "2 oz",
        amountMl: "60 ml",
        item: "Tequila Rose Strawberry Cream Liqueur",
        substitute: "Teremana Tequila (0.5 oz) + Baileys (1.5 oz)",
        inventoryId: "tequila-rose",
        ingredientGroup: "tequila-rose"
      },
      {
        amountOz: "1 oz",
        amountMl: "30 ml",
        item: "Absolut Vodka Original Blue",
        substitute: "Smirnoff Red Vodka",
        inventoryId: "absolut-blue",
        ingredientGroup: "neutral-vodka"
      },
      {
        amountOz: "1 oz",
        amountMl: "30 ml",
        item: "Kahlúa Coffee Liqueur",
        substitute: "Walcher Premium Coffee Liqueur",
        inventoryId: "kahlua",
        ingredientGroup: "coffee-liqueur"
      },
      {
        amountOz: "0.5 oz",
        amountMl: "15 ml",
        item: "Heavy Whipping Cream (or Half-and-Half / Milk)",
        substitute: "Whole milk or oat milk",
        inventoryId: "whipping-heavy-cream"
      }
    ],
    instructions: [
      "Fill a cocktail shaker with fresh ice cubes.",
      "Add Tequila Rose, Absolut Vodka, Kahlúa coffee liqueur, and heavy cream.",
      "Shake vigorously for 20 to 30 seconds until frosted and thoroughly chilled.",
      "Strain into a rocks glass filled with fresh ice cubes.",
      "Optionally garnish with a fresh strawberry slice on the rim."
    ],
    tags: ["vodka", "tequila-rose", "kahlua", "coffee", "cream", "strawberry", "dessert", "in-stock"]
  },
  {
    id: "caipirinha",
    name: "Caipirinha",
    otherNames: "Brazil's National Cocktail",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Rocks / Lowball",
    alcoholLevel: "Medium-High (~22% ABV)",
    alcoholScore: 4,
    tasteProfile: "Grassy Cane, Tart Lime & Pure Sugar",
    bestMoment: "Best for an evening catch-up or a relaxed pause between plans, when you’re in an easygoing and conversational mood. Serve it as directed and take time with the aroma and finish.",
    difficulty: 4,
    popularity: 9.5,
    proTip: "Cut the lime into small wedges and remove the white pith from the center to eliminate bitterness before muddling vigorously with sugar.\n\nGiffard Cachaça Thoquino is an outstanding choice here: its fresh-cut sugarcane, floral citrus, and clean finish let the lime and sugar shine without competing.\n\nVariant — Caipirissima: swap cachaça for Bacardi Superior White Rum for a smoother, lighter version. Caipiroska: swap for Absolut vodka for the neutral, vodka-based version.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Giffard Cachaça Thoquino", substitute: "Bacardi Superior White Rum (Caipirissima)", inventoryId: "giffard-cachaca-thoquino", ingredientGroup: "cachaca" },
      { amountOz: "1 whole", amountMl: "1 whole", item: "Fresh Lime (Cut into 8 wedges)", substitute: "Fresh lime wedges", inventoryId: "fresh-limes" },
      { amountOz: "2 tsp", amountMl: "10 ml", item: "Granulated Sugar", substitute: "Simple syrup", inventoryId: "granulated-sugar" }
    ],
    instructions: [
      "Place lime wedges and sugar directly into a sturdy rocks glass.",
      "Muddle firmly to extract all the lime juice and dissolve the sugar crystals in the citrus oils.",
      "Fill the glass with crushed ice.",
      "Pour in cachaça (or Bacardi white rum).",
      "Stir thoroughly from the bottom up to integrate and serve with short straws."
    ],
    tags: ["cachaca", "rum", "lime", "brazil", "refreshing", "in-stock"]
  },
  {
    id: "mint-julep",
    name: "Mint Julep",
    otherNames: "Kentucky Derby Classic",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Julep Cup / Rocks",
    alcoholLevel: "High (~30% ABV)",
    alcoholScore: 4,
    tasteProfile: "Sweet Oak, Bourbon Warmth & Frosty Mint",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it very cold, then sip slowly as the aromas open.",
    difficulty: 3,
    popularity: 9.6,
    proTip: "Pack the crushed ice in high like a snowcone dome. As you hold the silver julep cup by the rim or base, frost will bloom over the exterior.",
    ingredients: [
      { amountOz: "2.5 oz", amountMl: "75 ml", item: "Jim Beam Black Aged Bourbon", substitute: "Jack Daniel's Bonded Rye", inventoryId: "jim-beam-black", ingredientGroup: "rye-bourbon" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Simple Syrup", substitute: "Rich demerara syrup", inventoryId: "simple-syrup" },
      { amountOz: "8-10 leaves", amountMl: "8-10 leaves", item: "Fresh Mint Leaves", substitute: "Fresh spearmint", inventoryId: "fresh-mint" }
    ],
    instructions: [
      "In the bottom of a julep cup or rocks glass, gently press mint leaves with simple syrup.",
      "Fill the cup halfway with crushed ice and pour in half the bourbon.",
      "Stir until the outside of the vessel begins to frost.",
      "Add more crushed ice, pour in the remaining bourbon, and pack crushed ice into a mounded dome over the top.",
      "Insert a bouquet of mint next to the straw so you inhale mint with every sip."
    ],
    tags: ["bourbon", "whiskey", "mint", "crushed-ice", "derby"]
  },
  {
    id: "aviation",
    name: "Aviation",
    otherNames: "Hugo Ensslin 1916 Classic",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe",
    alcoholLevel: "Medium-High (~25% ABV)",
    alcoholScore: 4,
    tasteProfile: "Floral, Tart, Cherry Pit & Sky Blue",
    bestMoment: "Best for an evening catch-up or a relaxed pause between plans, when you’re in an easygoing and conversational mood. Serve it freshly shaken and chilled.",
    difficulty: 2,
    popularity: 9.4,
    proTip: "Go easy on the Crème de Violette—just a quarter ounce is enough to impart the signature pale periwinkle sky color without making it taste like soap. With Giffard Crème de Violette incoming, this aviation-age marvel will soon be fully ready in your bar.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Tanqueray London Dry Gin", substitute: "Any dry botanical gin", inventoryId: "tanqueray-gin", ingredientGroup: "gin" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Maraschino Liqueur", substitute: "Peter Heering Cherry + touch of dry vermouth", inventoryId: "maraschino-liqueur", ingredientGroup: "maraschino" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Crème de Violette", substitute: "Giffard Crème de Violette", inventoryId: "creme-de-violette", ingredientGroup: "creme-de-violette" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Chill a coupe glass.",
      "Add gin, maraschino, crème de violette, and fresh lemon juice to a shaker with ice.",
      "Shake vigorously for 12 seconds.",
      "Fine strain into the chilled coupe.",
      "Garnish with a dark maraschino cherry sank to the bottom like an airplane propeller."
    ],
    tags: ["gin", "floral", "classic", "vintage", "violette"]
  },
  {
    id: "pisco-sour",
    name: "Pisco Sour",
    otherNames: "The Andean National Drink",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Coupe / Rocks",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Grape Floral, Tart Lime, Silky Egg Foam & Aromatic Bitters",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it chilled and take small sips to follow the herbal finish.",
    difficulty: 3,
    popularity: 9.5,
    proTip: "Always drop Angostura bitters directly onto the egg white foam rather than into the shaker. For a Greek pomace-spirit variation, use Tsipouro Tyrnavou in the same measure as the pisco; its profile is more rustic and can be more assertive, so taste before adding the full syrup measure.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "BarSol Pisco Primero Quebranta", substitute: "Tsipouro Tyrnavou (Greek pomace-spirit variation), Tanqueray Gin (Gin Sour), or Bacardi Rum", inventoryId: "pisco", ingredientGroup: "pisco-sour-spirit" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Lime Juice", substitute: "Fresh key lime juice", inventoryId: "fresh-limes" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Simple Syrup", substitute: "Rich simple syrup", inventoryId: "simple-syrup" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Egg White", substitute: "Aquafaba", inventoryId: "egg-white" },
      { amountOz: "3 drops", amountMl: "3 drops", item: "Angostura Bitters (on foam)", substitute: "Aromatic bitters", inventoryId: "angostura-bitters" }
    ],
    instructions: [
      "Dry shake pisco or Tsipouro Tyrnavou, lime juice, simple syrup, and egg white without ice for 10 seconds.",
      "Add ice and wet shake hard for 12 seconds until thoroughly chilled and foamy.",
      "Double strain into a chilled coupe glass.",
      "Carefully drop 3 drops of Angostura bitters on the dense white foam."
    ],
    tags: ["pisco", "tsipouro", "sour", "egg-white", "south-america", "silky", "in-stock"]
  },
  {
    id: "bramble",
    name: "Bramble",
    otherNames: "Dick Bradsell Modern Classic (1984)",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Rocks / Old Fashioned",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Tart Blackberry, Fresh Lemon, Botanical & Crushed Ice",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it straight away while frosty and aromatic.",
    difficulty: 3,
    popularity: 9.6,
    proTip: "Drizzle the Giffard Crème de Mûre over the crushed ice *after* straining the gin sour base so it bleeds beautifully through the ice into a dramatic ruby crown.\n\nTwist: Swap the gin for bourbon to make a decadent Bourbon Bramble (Blackberry Bourbon Smash).",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Tanqueray London Dry Gin", substitute: "Any dry botanical gin", inventoryId: "tanqueray-gin", ingredientGroup: "gin" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Simple Syrup", substitute: "Sugar syrup", inventoryId: "simple-syrup" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Giffard Crème de Mûre", substitute: "Blackberry liqueur or Crème de Cassis", inventoryId: "creme-de-mure", ingredientGroup: "creme-de-mure" }
    ],
    instructions: [
      "Combine Tanqueray gin, lemon juice, and simple syrup in a shaker with ice.",
      "Shake for 10 seconds and strain into a rocks glass packed with crushed ice.",
      "Slowly drizzle the blackberry liqueur (or Raspberry Rhapsody) over the crown of crushed ice.",
      "Garnish with a lemon half-wheel and fresh blackberries or raspberries."
    ],
    tags: ["gin", "berry", "bramble", "crushed-ice", "london", "modern-classic", "in-stock"]
  },
  {
    id: "french-connection",
    name: "French Connection",
    otherNames: "Cognac & Amaretto Duo",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Rocks / Snifter",
    alcoholLevel: "High (~32% ABV)",
    alcoholScore: 5,
    tasteProfile: "Warm Oak, Sweet Marzipan & Velvety Smooth",
    bestMoment: "Best for after dinner or alongside a small dessert, when you’re in an indulgent and unhurried mood. Serve it cold in the suggested glass and sip slowly, like a liquid dessert.",
    difficulty: 3,
    popularity: 9.3,
    proTip: "Equal parts or 1.5 : 1 ratio. Disaronno's sweet almond marries gorgeously with the rich oak and vanilla of Cognac (or Jim Beam Black Bourbon).",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Cognac / French Brandy (or Bourbon)", substitute: "Jim Beam Black Aged Bourbon", inventoryId: "hennessy-vsop-cognac", ingredientGroup: "french-connection-base", preferNonPremium: true },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Disaronno Originale Amaretto", inventoryId: "disaronno-amaretto" }
    ],
    instructions: [
      "Fill a rocks glass or brandy snifter with ice cubes.",
      "Pour in Cognac (or bourbon) and Disaronno amaretto.",
      "Stir gently for 20 seconds to blend and chill.",
      "Serve neat or on the rocks."
    ],
    tags: ["cognac", "bourbon", "amaretto", "duo", "after-dinner", "smooth"]
  },
  {
    id: "vesper",
    name: "Vesper Martini",
    otherNames: "James Bond's Casino Royale Cocktail",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe / Martini",
    alcoholLevel: "High (~34% ABV)",
    alcoholScore: 5,
    tasteProfile: "Crisp, Herbal Quinine, Silky & Cold as Ice",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it chilled and take small sips to follow the herbal finish.",
    difficulty: 2,
    popularity: 9.7,
    proTip: "'Three measures of Gordon's, one of vodka, half a measure of Kina Lillet. Shake it very well until it's ice-cold, then add a large thin slice of lemon peel.'",
    ingredients: [
      { amountOz: "2.5 oz", amountMl: "75 ml", item: "The Botanist Islay Dry Gin", substitute: "Tanqueray London Dry Gin | Monkey 47 Schwarzwald Dry Gin", inventoryId: "the-botanist-gin", ingredientGroup: "gin" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Absolut Vodka Original Blue", substitute: "Smirnoff Red Vodka", inventoryId: "absolut-blue", ingredientGroup: "neutral-vodka" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Lillet Blanc", substitute: "Cocchi Americano or Dry Vermouth", inventoryId: "lillet-blanc" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Wide Lemon Peel Twist", substitute: "Lemon peel", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Chill a coupe or deep martini glass until frosty.",
      "Add Tanqueray gin, Absolut vodka, and Lillet Blanc into a shaker with abundant ice.",
      "Shake aggressively for 15 seconds (Bond style!).",
      "Fine strain into the chilled glass.",
      "Express a wide, thin slice of lemon peel over the glass and drop it in."
    ],
    tags: ["gin", "vodka", "lillet", "james-bond", "classic", "potent"]
  },
  {
    id: "clover-club",
    name: "Clover Club",
    otherNames: "Philadelphia Men's Club (1880s)",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Sweet Raspberry, Tart Lemon, Botanical & Velvet Cloud",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 3,
    popularity: 9.5,
    proTip: "Use your stocked Raspberry Rhapsody flavored syrup! It creates the radiant pink hue and lush berry backbone against Tanqueray gin.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Tanqueray London Dry Gin", substitute: "Any dry botanical gin", inventoryId: "tanqueray-gin", ingredientGroup: "gin", preferNonPremium: true },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Raspberry Rhapsody Flavored Syrup", substitute: "Fresh raspberries muddled with simple syrup", inventoryId: "raspberry-rhapsody" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Egg White (or Aquafaba)", substitute: "Omit for lighter texture", inventoryId: "egg-white" }
    ],
    instructions: [
      "Add gin, lemon juice, Raspberry Rhapsody syrup, and egg white to a shaker without ice.",
      "Dry shake vigorously for 12 seconds to whip the egg white.",
      "Add ice and shake hard for 12 seconds until icy cold.",
      "Double strain into a chilled coupe glass.",
      "Garnish with 3 fresh raspberries on a cocktail skewer."
    ],
    tags: ["gin", "raspberry", "sour", "egg-white", "pink", "pre-prohibition"]
  },
  {
    id: "last-word",
    name: "Last Word",
    otherNames: "Detroit Athletic Club (1915)",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe",
    alcoholLevel: "High (~28% ABV)",
    alcoholScore: 4,
    tasteProfile: "Herbal, Piquant Lime, Maraschino Cherry & Alpine",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it chilled and take small sips to follow the herbal finish.",
    difficulty: 2,
    popularity: 9.7,
    proTip: "The ultimate equal parts masterpiece: 0.75 oz Gin, 0.75 oz Green Chartreuse, 0.75 oz Maraschino, 0.75 oz Lime. None dominates; they harmonize into alchemy.\n\nNavy Strength Tip: Four Pillars Navy Strength Gin (58.8% ABV) matches Green Chartreuse's 55% ABV proof-for-proof, keeping juniper and citrus bright against the herbal liqueur.",
    ingredients: [
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Tanqueray London Dry Gin", substitute: "Four Pillars Navy Strength Gin | Any dry gin", inventoryId: "tanqueray-gin", ingredientGroup: "gin" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Green Chartreuse", substitute: "St-Germain or Yellow Chartreuse", inventoryId: "green-chartreuse" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Luxardo Maraschino Liqueur", substitute: "Peter Heering Cherry + Cointreau", inventoryId: "maraschino-liqueur", ingredientGroup: "maraschino" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lime Juice", substitute: "Fresh lime juice", inventoryId: "fresh-limes" }
    ],
    instructions: [
      "Chill a coupe glass.",
      "Add equal parts gin, Green Chartreuse, Maraschino, and fresh lime juice into a shaker.",
      "Fill with ice and shake with high energy for 12 seconds.",
      "Fine strain into the chilled coupe.",
      "Garnish with a brandied cherry in the center."
    ],
    tags: ["gin", "chartreuse", "maraschino", "equal-parts", "prohibition", "elite"]
  },
  {
    id: "paper-plane",
    name: "Paper Plane",
    otherNames: "Sam Ross Modern Classic (2008)",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Coupe / Nick & Nora",
    alcoholLevel: "Medium-High (~22% ABV)",
    alcoholScore: 4,
    tasteProfile: "Bittersweet, Caramel Bourbon, Herbal Rhubarb & Bright Citrus",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it chilled and take small sips to follow the herbal finish.",
    difficulty: 2,
    popularity: 9.8,
    proTip: "Equal parts 4-way harmony: Bourbon, Aperol, Amaro Nonino, and Lemon Juice. Shaken cold, it is one of the most celebrated modern classics of the 21st century. With Amaro Nonino Quintessentia now in stock, you can enjoy this modern classic in its purest, intended form.",
    ingredients: [
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Jim Beam Black Aged Bourbon", substitute: "Rittenhouse Straight Rye Whisky (100 Proof) | Jack Daniel's Bonded Rye", inventoryId: "jim-beam-black", ingredientGroup: "rye-bourbon" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Aperol", substitute: "Campari (for a darker, more bitter riff)", inventoryId: "aperol" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Amaro Nonino Quintessentia", substitute: "Disaronno/Campari mix or sweet vermouth", inventoryId: "amaro-nonino", ingredientGroup: "amaro" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh pressed lemon juice", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Chill a coupe glass.",
      "Combine bourbon, Aperol, Amaro Nonino, and fresh lemon juice in a shaker.",
      "Fill with ice and shake vigorously for 12 seconds.",
      "Double strain into the chilled coupe glass.",
      "Optionally garnish with a tiny origami paper plane clipped to the rim."
    ],
    tags: ["bourbon", "aperol", "amaro-nonino", "modern-classic", "equal-parts", "bittersweet", "in-stock"]
  },
  {
    id: "naked-and-famous",
    name: "Naked and Famous",
    otherNames: "Joaquín Simó Death & Co Classic (2011)",
    category: "Cocktail",
    baseSpirit: "Tequila/Mezcal",
    glassware: "Coupe",
    alcoholLevel: "Medium-High (~22% ABV)",
    alcoholScore: 4,
    tasteProfile: "Smoky Agave, Bittersweet Aperol, Herbal Gentian & Lime",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it chilled and take small sips to follow the herbal finish.",
    difficulty: 2,
    popularity: 9.7,
    proTip: "The lovechild of the Last Word and the Paper Plane. Equal parts Mezcal, Aperol, Yellow Chartreuse, and fresh lime juice.",
    ingredients: [
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Artisanal Mezcal (or Teremana Tequila)", substitute: "Teremana Tequila (for unsmoked agave riff)", inventoryId: "topanito-mezcal-artesanal-espadin", ingredientGroup: "mezcal" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Aperol", substitute: "Campari", inventoryId: "aperol", ingredientGroup: "aperol" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Yellow Chartreuse (or St-Germain)", substitute: "St-Germain Elderflower Liqueur", inventoryId: "yellow-chartreuse", ingredientGroup: "yellow-chartreuse" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lime Juice", substitute: "Fresh lime juice", inventoryId: "fresh-limes" }
    ],
    instructions: [
      "Chill a coupe glass.",
      "Add mezcal/tequila, Aperol, Yellow Chartreuse (or St-Germain), and fresh lime juice to a shaker with ice.",
      "Shake vigorously for 12 seconds.",
      "Fine strain into the chilled coupe.",
      "No garnish needed; admire the luminous amber-orange hue."
    ],
    tags: ["mezcal", "tequila", "aperol", "death-and-co", "equal-parts"]
  },
  {
    id: "zombie",
    name: "Zombie",
    otherNames: "Donn Beach 1934 Legend",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Tiki Mug / Highball",
    alcoholLevel: "High (~32% ABV)",
    alcoholScore: 5,
    tasteProfile: "Potent Rum, Tropical Citrus, Cinnamon & Anise",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it straight away while frosty and aromatic.",
    difficulty: 4,
    popularity: 9.6,
    proTip: "Donn Beach famously limited customers to two Zombies per night because 'it makes you walk like the dead.' Pack with crushed ice to manage dilution.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Bacardi Superior White Rum", substitute: "Light Puerto Rican rum", inventoryId: "bacardi-superior", ingredientGroup: "white-rum" },
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Dark/Aged Rum (Myers's or Mount Gay Black Barrel)", substitute: "Jamaican dark rum", inventoryId: "myers-dark-rum", ingredientGroup: "dark-rum", preferNonPremium: true },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Goslings Black Seal 151 Proof Rum (Float)", substitute: "Additional Myers's Dark Rum", inventoryId: "goslings-black-seal-151", ingredientGroup: "overproof-rum" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lime Juice", substitute: "Fresh lime", inventoryId: "fresh-limes" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Grapefruit Juice", substitute: "Pink grapefruit juice", inventoryId: "grapefruit-juice" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Pomegranate Grenadine", substitute: "Raspberry Rhapsody syrup", inventoryId: "pomegranate-grenadine" },
      { amountOz: "1 dash", amountMl: "1 dash", item: "Angostura Bitters", substitute: "Aromatic bitters", inventoryId: "angostura-bitters" }
    ],
    instructions: [
      "Combine rums (except overproof), juices, grenadine, and bitters in a shaker with crushed ice.",
      "Shake for 10 seconds and pour unstrained into a tall tiki mug or hurricane glass.",
      "Top with more crushed ice and gently float the overproof/dark rum on top.",
      "Garnish extravagantly with a mint sprig, lime wheel, and cherry."
    ],
    tags: ["rum", "tiki", "potent", "legendary", "tropical"]
  },
  {
    id: "sea-breeze",
    name: "Sea Breeze",
    otherNames: "Cape Codder Riff",
    category: "Cocktail",
    baseSpirit: "Vodka",
    glassware: "Highball",
    alcoholLevel: "Low-Medium (~11% ABV)",
    alcoholScore: 2,
    tasteProfile: "Tart Cranberry, Tangy Grapefruit & Clean Vodka",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 2,
    popularity: 9.3,
    proTip: "The ultimate beach cooler: simple, thirst-quenching, and tart. 4 parts cranberry to 3 parts grapefruit juice creates the ideal balance.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Smirnoff Red Vodka (or Absolut Blue)", substitute: "Absolut Vodka Original Blue", inventoryId: "smirnoff-red", ingredientGroup: "vodka" },
      { amountOz: "3 oz", amountMl: "90 ml", item: "Cranberry Juice", substitute: "Tart cranberry juice", inventoryId: "cranberry-juice" },
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Grapefruit Juice", substitute: "Fresh pink grapefruit juice", inventoryId: "grapefruit-juice" }
    ],
    instructions: [
      "Fill a highball glass with ice cubes.",
      "Add vodka.",
      "Add cranberry juice and grapefruit juice.",
      "Stir gently with a bar spoon.",
      "Garnish with a fresh lime wheel on the rim."
    ],
    tags: ["vodka", "cranberry", "grapefruit", "summer", "refreshing"]
  },
  {
    id: "sex-on-the-beach",
    name: "Sex on the Beach",
    otherNames: "Spring Break Classic",
    category: "Cocktail",
    baseSpirit: "Vodka",
    glassware: "Highball / Hurricane",
    alcoholLevel: "Low-Medium (~12% ABV)",
    alcoholScore: 2,
    tasteProfile: "Sweet Peach, Orange Citrus, Tart Cranberry & Fruity",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 3,
    popularity: 9.7,
    proTip: "Layer the cranberry juice on the bottom, then shake the vodka, peach schnapps, and orange juice and float gently on top for a two-toned sunset presentation.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Smirnoff Red Vodka", substitute: "Absolut Vodka Original Blue", inventoryId: "smirnoff-red", ingredientGroup: "vodka" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Hoffmann Peach Liqueur", substitute: "Peach schnapps", inventoryId: "hoffmann-peach" },
      { amountOz: "2 oz", amountMl: "60 ml", item: "Orange Juice", substitute: "Fresh orange juice", inventoryId: "orange-juice" },
      { amountOz: "2 oz", amountMl: "60 ml", item: "Cranberry Juice", substitute: "Tart cranberry juice", inventoryId: "cranberry-juice" }
    ],
    instructions: [
      "Fill a hurricane or highball glass with ice.",
      "Pour cranberry juice into the bottom.",
      "In a shaker with ice, shake vodka, Hoffmann peach liqueur, and orange juice.",
      "Slowly strain the orange-peach mix over the back of a spoon onto the cranberry layer.",
      "Garnish with an orange wheel and a maraschino cherry."
    ],
    tags: ["vodka", "peach", "cranberry", "orange", "party", "fruity"]
  },
  {
    id: "pisco-punch",
    name: "Pisco Punch",
    otherNames: "Bank Exchange San Francisco (1850s)",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Coupe / Rocks",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Pineapple Infused, Aromatic Grape, Citrus & Silky",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 2,
    popularity: 9.4,
    proTip: "Duncan Nichol's historic Gold Rush recipe. Shaking with rich pineapple syrup or juice creates a natural velvety foam.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "BarSol Pisco Primero Quebranta", substitute: "Bacardi Superior White Rum", inventoryId: "pisco", ingredientGroup: "pisco" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Pineapple Juice", substitute: "Fresh pressed pineapple juice", inventoryId: "pineapple-juice" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Simple Syrup", substitute: "Demerara or pineapple syrup", inventoryId: "simple-syrup" }
    ],
    instructions: [
      "Add pisco (or rum), pineapple juice, lemon juice, and simple syrup into a shaker with ice.",
      "Shake vigorously for 12 seconds to froth the pineapple enzymes.",
      "Strain into a chilled coupe or over fresh ice in a rocks glass.",
      "Garnish with a fresh pineapple chunk."
    ],
    tags: ["pisco", "rum", "pineapple", "san-francisco", "historic", "in-stock"]
  },
  {
    id: "hemingway-daiquiri",
    name: "Hemingway Daiquiri",
    otherNames: "Papa Doble, El Floridita Special",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Coupe",
    alcoholLevel: "Medium-High (~22% ABV)",
    alcoholScore: 4,
    tasteProfile: "Dry Grapefruit, Maraschino Cherry, Lime & Rum",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it as directed and take small, deliberate sips.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "Ernest Hemingway drank these at El Floridita in Havana. He requested no sugar and double rum! Adding a touch of maraschino brings floral balance.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Bacardi Superior White Rum", substitute: "Any dry white rum", inventoryId: "bacardi-superior", ingredientGroup: "white-rum" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Luxardo Maraschino Liqueur", substitute: "Peter Heering Cherry + Cointreau", inventoryId: "maraschino-liqueur", ingredientGroup: "maraschino" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lime Juice", substitute: "Fresh lime juice", inventoryId: "fresh-limes" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Grapefruit Juice", substitute: "Fresh pink grapefruit juice", inventoryId: "grapefruit-juice" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Simple Syrup (Optional)", substitute: "Simple syrup to balance", inventoryId: "simple-syrup" }
    ],
    instructions: [
      "Chill a coupe glass in the freezer.",
      "Add Bacardi white rum, maraschino, fresh lime juice, and grapefruit juice into a shaker with plenty of ice.",
      "Shake vigorously for 12 seconds.",
      "Double strain into the chilled coupe.",
      "Garnish with a lime wheel or maraschino cherry."
    ],
    tags: ["rum", "hemingway", "grapefruit", "havana", "classic"]
  },
  {
    id: "corpse-reviver-no-2",
    name: "Corpse Reviver No. 2",
    otherNames: "Harry Craddock Savoy Cocktail Book (1930), The Botanist Edition, Añejo Corpse Reviver, Mezcal Corpse Reviver",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe",
    alcoholLevel: "Medium-High (~24% ABV)",
    alcoholScore: 4,
    tasteProfile: "Crisp Botanical, Lillet Honey, Orange & Whispering Anise",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it well chilled and enjoy it before it warms.",
    difficulty: 2,
    popularity: 9.7,
    proTip: "Equal parts: Gin, Cointreau, Lillet Blanc, and Lemon Juice, rinsed with Absinthe. 'Four of these taken in swift succession will unrevive the corpse again.'\n\nVariant notes: The Botanist Edition swaps in The Botanist Islay gin for a more floral, herbal Islay profile; for an Añejo twist, replace the gin with 0.75 oz Teremana Añejo for vanilla, oak, and a warmer finish; for a smoky version, swap in 0.75 oz Topanito Mezcal for earthy smoke and mineral depth.",
    ingredients: [
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Tanqueray London Dry Gin", substitute: "The Botanist Islay Dry Gin | Monkey 47 Schwarzwald Dry Gin | Teremana Añejo / Topanito Mezcal (for variant builds)", inventoryId: "tanqueray-gin", ingredientGroup: "gin" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Cointreau", substitute: "Grand Marnier or Lumina Triple Sec", inventoryId: "cointreau" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Lillet Blanc", substitute: "Cocchi Americano or dry vermouth", inventoryId: "lillet-blanc" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "1 dash", amountMl: "1 dash", item: "Absinthe Rinse", substitute: "White Sambuca rinse", inventoryId: "sambuca" }
    ],
    instructions: [
      "Rinse the inside of a chilled coupe with a dash of absinthe and discard the excess.",
      "Combine Tanqueray gin (or Botanist gin / Añejo / Mezcal variant), Cointreau, Lillet Blanc, and fresh lemon juice in a cocktail shaker filled with ice.",
      "Shake with vigor for 12 seconds.",
      "Fine strain into the prepared absinthe-scented coupe.",
      "Garnish with an expressed lemon peel twist."
    ],
    tags: ["gin", "cointreau", "lillet", "absinthe", "savoy", "classic", "the-botanist", "anejo", "mezcal"]
  },
  {
    id: "vieux-carre",
    name: "Vieux Carré",
    otherNames: "The Old French Quarter Cocktail (1938)",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Rocks / Lowball",
    alcoholLevel: "High (~30% ABV)",
    alcoholScore: 5,
    tasteProfile: "Complex Oak, Herbal Spices, Rich Vermouth & Bitters",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it very cold and let each slow sip open up.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "Walter Bergeron created this at the Monteleone Carousel Bar. The split base of spicy Rye and rich Cognac/Bourbon produces unmatched sophistication.",
    ingredients: [
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Jack Daniel's Bonded Rye", substitute: "Rittenhouse Straight Rye Whisky | Jim Beam Black Aged Bourbon", inventoryId: "jd-bonded-rye", ingredientGroup: "rye-bourbon" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Cognac / French Brandy (or Jim Beam Black)", substitute: "Jim Beam Black Aged Bourbon", inventoryId: "jim-beam-black" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Martini Rosso Red Vermouth", substitute: "Sweet red vermouth", inventoryId: "martini-rosso" },
      { amountOz: "1 tsp", amountMl: "5 ml", item: "Bénédictine (or St-Germain)", substitute: "St-Germain Elderflower Liqueur", inventoryId: "st-germain" },
      { amountOz: "1 dash", amountMl: "1 dash", item: "Angostura Bitters", substitute: "Aromatic bitters", inventoryId: "angostura-bitters" },
      { amountOz: "1 dash", amountMl: "1 dash", item: "Peychaud's Bitters", substitute: "Angostura bitters", inventoryId: "peychaud-bitters" }
    ],
    instructions: [
      "Combine rye whiskey, cognac (or bourbon), Martini Rosso vermouth, herbal liqueur, and bitters in a mixing glass with ice.",
      "Stir gracefully for 30 seconds until well-chilled.",
      "Strain into a rocks glass over a single large ice cube.",
      "Express a lemon peel over the top and garnish with a brandied cherry."
    ],
    tags: ["rye", "cognac", "vermouth", "new-orleans", "complex", "classic"]
  },
  {
    id: "singapore-gin-sling-classic",
    name: "Singapore Gin Sling (Classic Style)",
    otherNames: "Original 19th Century Sling",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Highball",
    alcoholLevel: "Medium (~15% ABV)",
    alcoholScore: 3,
    tasteProfile: "Dry Botanical, Tart Lemon, Cherry & Bubbly Soda",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it as directed and take small, deliberate sips.",
    difficulty: 2,
    popularity: 9.4,
    proTip: "Before the 1915 Raffles pineapple version, the 19th-century Gin Sling was a light, effervescent highball of gin, cherry liqueur, lemon, and soda water.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Tanqueray London Dry Gin", substitute: "Any dry botanical gin", inventoryId: "tanqueray-gin", ingredientGroup: "gin", preferNonPremium: true },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Peter Heering Cherry Liqueur", substitute: "Cherry brandy", inventoryId: "cherry-heering" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Simple Syrup", substitute: "Pomegranate grenadine", inventoryId: "simple-syrup" },
      { amountOz: "Top up", amountMl: "Top up", item: "Chang Soda Water", substitute: "Club soda", inventoryId: "chang-soda-water" }
    ],
    instructions: [
      "Add Tanqueray gin, cherry Heering, lemon juice, and simple syrup to a shaker with ice.",
      "Shake for 10 seconds and strain into a highball glass filled with ice.",
      "Top with cold Chang Soda Water.",
      "Garnish with a lemon wheel and a maraschino cherry."
    ],
    tags: ["gin", "sling", "singapore", "historic", "refreshing"]
  },
  {
    id: "americano",
    name: "Americano",
    otherNames: "Milano-Torino Con Soda",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Highball / Rocks",
    alcoholLevel: "Low (~9% ABV)",
    alcoholScore: 1,
    tasteProfile: "Bittersweet, Effervescent, Herbal & Orange",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it very cold and let each slow sip open up.",
    difficulty: 2,
    popularity: 9.4,
    proTip: "The drink James Bond orders in Casino Royale when he doesn't want a heavy cocktail. Equal parts Campari and Sweet Vermouth topped with fizz.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Campari", substitute: "Aperol (sweeter version)", inventoryId: "campari" },
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Martini Rosso Red Vermouth", substitute: "Sweet red vermouth", inventoryId: "martini-rosso" },
      { amountOz: "Top up", amountMl: "Top up", item: "Chang Soda Water", substitute: "Club soda", inventoryId: "chang-soda-water" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Orange Slice & Lemon Twist", substitute: "Orange wheel", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Fill a highball or rocks glass with ice cubes.",
      "Pour in Campari and Martini Rosso red vermouth.",
      "Top with bubbly Chang Soda Water.",
      "Stir gently once to lift the vermouth.",
      "Garnish with a fresh orange slice."
    ],
    tags: ["campari", "vermouth", "aperitivo", "low-abv", "italy"]
  },
  {
    id: "bellini",
    name: "Bellini",
    otherNames: "Harry's Bar Venice Classic (1948)",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Champagne Flute",
    alcoholLevel: "Low (~9% ABV)",
    alcoholScore: 1,
    tasteProfile: "Sweet White Peach, Effervescent Prosecco & Floral",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "Giuseppe Cipriani named it after painter Giovanni Bellini because the pink peach color reminded him of a saint's toga in a Bellini painting.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "White Peach Puree (or Hoffmann Peach Liqueur)", substitute: "Hoffmann Peach Liqueur + splash peach juice", inventoryId: "hoffmann-peach", ingredientGroup: "peach-liqueur" },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Prosecco", substitute: "Any dry sparkling wine or Champagne", inventoryId: "prosecco", ingredientGroup: "prosecco" }
    ],
    instructions: [
      "Chill a champagne flute.",
      "Add peach puree (or Hoffmann peach liqueur) to the flute.",
      "Slowly pour Prosecco, tilting the glass to preserve carbonation.",
      "Stir very gently with a long spoon to incorporate.",
      "Garnish with a fresh peach slice if in season."
    ],
    tags: ["prosecco", "peach", "venice", "brunch", "sparkling", "sweet", "in-stock"]
  },
  {
    id: "mimosa",
    name: "Mimosa",
    otherNames: "Buck's Fizz Riff",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Champagne Flute",
    alcoholLevel: "Low (~8% ABV)",
    alcoholScore: 1,
    tasteProfile: "Bright Citrus Orange & Crisp Bubbles",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it immediately after topping so the bubbles stay lively.",
    difficulty: 3,
    popularity: 9.8,
    proTip: "Always pour Prosecco first, then orange juice! The bubbles will naturally mix with the juice without requiring a spoon that can deflate the bubbles.",
    ingredients: [
      { amountOz: "3 oz", amountMl: "90 ml", item: "Prosecco", substitute: "Dry sparkling wine / Champagne", inventoryId: "prosecco", ingredientGroup: "prosecco" },
      { amountOz: "3 oz", amountMl: "90 ml", item: "Fresh Orange Juice", substitute: "Strained fresh orange juice", inventoryId: "orange-juice" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Grand Marnier (Optional Luxury Float)", substitute: "Cointreau", inventoryId: "grand-marnier", ingredientGroup: "triple-sec" }
    ],
    instructions: [
      "Hold a chilled champagne flute at a 45-degree angle.",
      "Pour in cold Prosecco first.",
      "Top gently with fresh orange juice.",
      "Optionally float a splash of Grand Marnier for a Grand Mimosa.",
      "Garnish with a strawberry or small orange wedge on the rim."
    ],
    tags: ["prosecco", "orange", "brunch", "sparkling", "effortless", "in-stock"]
  },
  {
    id: "kir-royale",
    name: "Kir Royale",
    otherNames: "The French Aristocrat",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Champagne Flute",
    alcoholLevel: "Low-Medium (~12% ABV)",
    alcoholScore: 2,
    tasteProfile: "Tart Blackcurrant Berry & Effervescent Sparkling Wine",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 1,
    popularity: 9.5,
    proTip: "A little cassis goes a long way. Just half an ounce creates a deep ruby sparkle without burying the crisp wine acidity.",
    ingredients: [
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Crème de Cassis (Blackcurrant)", substitute: "Raspberry Rhapsody syrup or Peter Heering", inventoryId: "creme-de-cassis", ingredientGroup: "creme-de-cassis" },
      { amountOz: "4.5 oz", amountMl: "135 ml", item: "Prosecco", substitute: "Brut Champagne or dry sparkling wine", inventoryId: "prosecco", ingredientGroup: "prosecco" }
    ],
    instructions: [
      "Pour crème de cassis (or raspberry liqueur) into the bottom of a chilled champagne flute.",
      "Slowly fill with ice-cold Prosecco.",
      "The dark liqueur will swirl upward, turning the drink into a sparkling jewel.",
      "Garnish with a fresh raspberry or blackberry dropped into the glass."
    ],
    tags: ["prosecco", "champagne", "berry", "bubbly", "france", "elegant", "in-stock"]
  },
  {
    id: "paloma-mezcal",
    name: "Paloma Mezcal",
    otherNames: "Smoky Paloma, Oaxaca Sunrise",
    category: "Cocktail",
    baseSpirit: "Tequila/Mezcal",
    glassware: "Highball / Collins",
    alcoholLevel: "Medium (~14% ABV)",
    alcoholScore: 3,
    tasteProfile: "Woodsmoke Agave, Tart Grapefruit, Lime & Saline",
    bestMoment: "Best for an evening catch-up or a relaxed pause between plans, when you’re in an easygoing and conversational mood. Serve it as directed and take time with the aroma and finish.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "If you don't have mezcal, split Teremana tequila with a drop of smoky peated Johnnie Walker Black Scotch or use smoked sea salt on the rim!",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Topanito Mezcal Artesanal Espadín", substitute: "Teremana Tequila or Código 1530 Reposado", inventoryId: "topanito-mezcal-artesanal-espadin", ingredientGroup: "mezcal" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh lime", inventoryId: "fresh-limes" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Agave Syrup", substitute: "Simple syrup", inventoryId: "agave-syrup" },
      { amountOz: "3 oz", amountMl: "90 ml", item: "Grapefruit Juice", substitute: "Pink grapefruit soda", inventoryId: "grapefruit-juice" },
      { amountOz: "Top up", amountMl: "Top up", item: "Chang Soda Water", substitute: "Club soda", inventoryId: "chang-soda-water" },
      { amountOz: "Rim", amountMl: "Rim", item: "Smoked Sea Salt / Chili Salt", substitute: "Kosher salt rim", inventoryId: "coarse-salt" }
    ],
    instructions: [
      "Rim a highball glass with lime and smoked chili salt.",
      "Fill with ice cubes.",
      "Add mezcal (or tequila), lime juice, and agave syrup.",
      "Add grapefruit juice and top with Chang Soda Water.",
      "Stir gently and garnish with a charred grapefruit wheel."
    ],
    tags: ["mezcal", "tequila", "smoky", "grapefruit", "mexico", "in-stock"]
  },
  {
    id: "el-diablo",
    name: "El Diablo",
    otherNames: "Trader Vic's Mexican El Diablo",
    category: "Cocktail",
    baseSpirit: "Tequila/Mezcal",
    glassware: "Highball / Collins",
    alcoholLevel: "Medium (~14% ABV)",
    alcoholScore: 2,
    tasteProfile: "Zesty Lime, Fiery Ginger Spice & Deep Tart Blackcurrant",
    bestMoment: "Best for brunch, a hearty weekend lunch, or a late-night snack, when you’re in a bold and convivial mood. Serve it cold and take small sips between bites.",
    difficulty: 3,
    popularity: 9.2,
    proTip: "Shake the tequila and fresh lime juice with ice, strain into an ice-filled highball, top with spicy ginger beer, and float Crème de Cassis gently on top for a devilish ruby-to-gold gradient.",
    ingredients: [
      {
        amountOz: "1.5 oz",
        amountMl: "45 ml",
        item: "Teremana Tequila Blanco",
        substitute: "Teremana Tequila Añejo or Codigo 1530 Cristalino",
        inventoryId: "teremana-tequila",
        ingredientGroup: "tequila",
        preferNonPremium: true
      },
      {
        amountOz: "0.5 oz",
        amountMl: "15 ml",
        item: "Crème de Cassis",
        substitute: "Blackcurrant liqueur",
        inventoryId: "creme-de-cassis",
        ingredientGroup: "creme-de-cassis"
      },
      {
        amountOz: "0.5 oz",
        amountMl: "15 ml",
        item: "Fresh Lime Juice",
        substitute: "Fresh lime wedge juice",
        inventoryId: "fresh-limes",
        ingredientGroup: "fresh-lime"
      },
      {
        amountOz: "3 oz",
        amountMl: "90 ml",
        item: "Ginger Beer",
        substitute: "Bundaberg Ginger Beer",
        inventoryId: "fever-tree-ginger-beer",
        ingredientGroup: "ginger-beer"
      }
    ],
    instructions: [
      "Fill a highball or Collins glass with fresh ice cubes.",
      "In a shaker filled with ice, combine tequila and fresh lime juice.",
      "Shake briefly to chill, then strain into the prepared ice-filled glass.",
      "Top with cold ginger beer, leaving about half an inch of room at the top.",
      "Slowly drizzle or float the Crème de Cassis over the back of a spoon on top so it bleeds down through the ice.",
      "Garnish with a lime wheel or wedge and a blackberry."
    ],
    tags: ["tequila", "cassis", "ginger-beer", "highball", "refreshing", "summer"]
  },
  {
    id: "bourbon-renewal",
    name: "Bourbon Renewal",
    otherNames: "Morgenthaler's Blackcurrant Bourbon Sour",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Rocks / Old Fashioned",
    alcoholLevel: "Medium-High (~22% ABV)",
    alcoholScore: 3,
    tasteProfile: "Rich Bourbon Oak, Jammy Tart Blackcurrant & Crisp Lemon",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it as directed and take small, deliberate sips.",
    difficulty: 2,
    popularity: 9.5,
    proTip: "Created by legendary craft bartender Jeffrey Morgenthaler in the early 2000s in Oregon. It is widely regarded as a modern craft classic that elevates the Whiskey Sour by substituting half the sweetening component with rich French crème de cassis. Shake vigorously with ice and strain over fresh rocks.",
    ingredients: [
      {
        amountOz: "2 oz",
        amountMl: "60 ml",
        item: "Jim Beam Black Extra-Aged Bourbon",
        substitute: "Jack Daniel's Bonded Rye",
        inventoryId: "jim-beam-black",
        ingredientGroup: "bourbon"
      },
      {
        amountOz: "0.5 oz",
        amountMl: "15 ml",
        item: "Crème de Cassis",
        substitute: "Blackcurrant liqueur",
        inventoryId: "creme-de-cassis",
        ingredientGroup: "creme-de-cassis"
      },
      {
        amountOz: "1 oz",
        amountMl: "30 ml",
        item: "Fresh Lemon Juice",
        substitute: "Fresh lemon juice",
        inventoryId: "fresh-lemons"
      },
      {
        amountOz: "0.5 oz",
        amountMl: "15 ml",
        item: "Simple Syrup",
        substitute: "Rich demerara syrup or agave nectar",
        inventoryId: "simple-syrup",
        ingredientGroup: "simple-syrup"
      },
      {
        amountOz: "1 dash",
        amountMl: "1 dash",
        item: "Angostura Bitters",
        substitute: "Aromatic bitters",
        inventoryId: "angostura-bitters"
      }
    ],
    instructions: [
      "Add bourbon, crème de cassis, fresh lemon juice, simple syrup, and Angostura bitters into a shaker filled with ice.",
      "Shake vigorously for 12 to 15 seconds until chilled and frothy.",
      "Strain into an ice-filled rocks glass.",
      "Garnish with a fresh lemon wheel or a blackberry."
    ],
    tags: ["bourbon", "whiskey", "cassis", "sour", "modern-classic", "morgenthaler"]
  },
  {
    id: "parisian-cocktail",
    name: "The Parisian Cocktail",
    otherNames: "Arnaud Cocktail / Parisian Martini",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe / Nick & Nora",
    alcoholLevel: "Medium-High (~22% ABV)",
    alcoholScore: 4,
    tasteProfile: "Dry Herbal Botanicals, Wine Aromatics & Sweet Tart Blackcurrant",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it very cold and let each slow sip open up.",
    difficulty: 2,
    popularity: 9.3,
    proTip: "A historic 1920s Prohibition-era Parisian classic published in Harry Craddock's 1930 'The Savoy Cocktail Book' and the 1937 'Café Royal Cocktail Book'. Equal parts dry gin, French dry vermouth, and crème de cassis produce a gorgeous ruby-hued, spirit-forward aperitif with an aromatic lemon oil finish.",
    ingredients: [
      {
        amountOz: "1 oz",
        amountMl: "30 ml",
        item: "Tanqueray London Dry Gin",
        substitute: "Monkey 47 or The Botanist Gin",
        inventoryId: "tanqueray-gin",
        ingredientGroup: "gin"
      },
      {
        amountOz: "1 oz",
        amountMl: "30 ml",
        item: "Martini Extra Dry Vermouth",
        substitute: "French dry vermouth",
        inventoryId: "martini-extra-dry",
        ingredientGroup: "dry-vermouth"
      },
      {
        amountOz: "1 oz",
        amountMl: "30 ml",
        item: "Crème de Cassis",
        substitute: "French blackcurrant liqueur",
        inventoryId: "creme-de-cassis",
        ingredientGroup: "creme-de-cassis"
      }
    ],
    instructions: [
      "Combine Tanqueray gin, dry vermouth, and crème de cassis in a mixing glass filled with ice.",
      "Stir with a bar spoon for 25 to 30 seconds until ice-cold and crystalline.",
      "Strain into a chilled coupe or Nick & Nora glass.",
      "Express a fresh lemon twist over the top to release citrus oils and drop in."
    ],
    tags: ["gin", "cassis", "vermouth", "classic", "historic", "aperitif", "savoy"]
  },
  {
    id: "whiskey-highball",
    name: "Whiskey Highball",
    otherNames: "Japanese Highball (Haibōru)",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Highball / Collins",
    alcoholLevel: "Low-Medium (~10% ABV)",
    alcoholScore: 2,
    tasteProfile: "Crisp, Effervescent, Oak & Lemon Oil",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it very cold, then sip slowly as the aromas open.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "The Japanese ritual: stir the whiskey and ice 13.5 times clockwise, then pour Chang Soda Water down the spiraled handle of the bar spoon so not a single bubble is lost.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Johnnie Walker Black (or Jim Beam Black)", substitute: "Jack Daniel's Bonded Rye", inventoryId: "jw-black-label", ingredientGroup: "scotch" },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Chang Soda Water (Super Chilled)", substitute: "Extra-fizzy club soda", inventoryId: "chang-soda-water" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Expressed Lemon Twist", substitute: "Lemon wheel", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Chill a tall highball glass in the freezer.",
      "Fill with large, crystal-clear ice cubes.",
      "Pour in Johnnie Walker Black Scotch and stir 13 times to chill the glass and whiskey.",
      "Add more ice if needed, then slowly tilt and pour Chang Soda Water down the glass edge.",
      "Lift the bar spoon once gently from the bottom (do not stir vigorously).",
      "Express lemon peel oils over the surface."
    ],
    tags: ["scotch", "whiskey", "highball", "japan", "effervescent", "refreshing"]
  },
  {
    id: "godfather",
    name: "The Godfather",
    otherNames: "Marlon Brando's Favorite",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Rocks / Old Fashioned",
    alcoholLevel: "High (~32% ABV)",
    alcoholScore: 5,
    tasteProfile: "Smoky Peat Scotch, Sweet Almond Marzipan & Warm",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it very cold, then sip slowly as the aromas open.",
    difficulty: 2,
    popularity: 9.5,
    proTip: "The Johnnie Walker Black Label brings peat smoke, while the Disaronno Amaretto brings rich Italian marzipan. A 2:1 ratio prevents it from becoming too sweet.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Johnnie Walker Black Label Scotch", substitute: "Jim Beam Black Bourbon or JD Bonded Rye", inventoryId: "jw-black-label", ingredientGroup: "scotch" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Disaronno Originale Amaretto", substitute: "Almond liqueur", inventoryId: "disaronno-amaretto" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Orange Peel Twist", substitute: "Brandied cherry", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Fill an Old Fashioned rocks glass with ice (ideally a single large cube).",
      "Pour in Johnnie Walker Black Scotch and Disaronno amaretto.",
      "Stir gently for 20 seconds until cold.",
      "Express an orange peel over the top and tuck it into the glass."
    ],
    tags: ["scotch", "amaretto", "disaronno", "godfather", "classic", "movie"]
  },
  {
    id: "godmother",
    name: "The Godmother",
    otherNames: "Vodka Godfather",
    category: "Cocktail",
    baseSpirit: "Vodka",
    glassware: "Rocks / Old Fashioned",
    alcoholLevel: "High (~30% ABV)",
    alcoholScore: 4,
    tasteProfile: "Silky Sweet Almond, Clean Vodka & Warming",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it very cold, then sip slowly as the aromas open.",
    difficulty: 2,
    popularity: 9.2,
    proTip: "The clean neutrality of Absolut Vodka lets the luscious Italian almond, toasted apricot stone, and vanilla notes of Disaronno shine completely unhindered.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Absolut Vodka Original Blue", substitute: "Smirnoff Red Vodka", inventoryId: "absolut-blue", ingredientGroup: "neutral-vodka" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Disaronno Originale Amaretto", substitute: "Almond liqueur", inventoryId: "disaronno-amaretto" }
    ],
    instructions: [
      "Fill a rocks glass with ice cubes.",
      "Add Absolut vodka and Disaronno amaretto.",
      "Stir gently for 20 seconds until chilled.",
      "Garnish with an orange twist or maraschino cherry."
    ],
    tags: ["vodka", "amaretto", "disaronno", "simple", "sweet"]
  },
  {
    id: "rusty-nail",
    name: "Rusty Nail",
    otherNames: "Rat Pack 1960s Icon",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Rocks / Old Fashioned",
    alcoholLevel: "High (~34% ABV)",
    alcoholScore: 5,
    tasteProfile: "Heather Honey, Peat Smoke, Herbal Scotch & Warmth",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it very cold and let each slow sip open up.",
    difficulty: 2,
    popularity: 9.3,
    proTip: "The Rat Pack legend: aged Scotch whisky meets Scottish heather honey, herbs, and spices from Drambuie. Stir over a single large rock of ice so dilution stays controlled.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Johnnie Walker Black Label Scotch", substitute: "Any blended or single malt Scotch", inventoryId: "jw-black-label" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Drambuie (Honey Scotch Liqueur)", substitute: "Honey syrup + dash herbal amaro / Disaronno", inventoryId: "drambuie", ingredientGroup: "drambuie" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Expressed Lemon Peel Twist", substitute: "Lemon peel", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Fill a rocks glass with a large clear ice cube.",
      "Pour Johnnie Walker Black Scotch and Drambuie directly over the ice.",
      "Stir slowly for 20 seconds.",
      "Express a lemon peel twist over the drink to brighten the rich honey profile."
    ],
    tags: ["scotch", "drambuie", "honey", "rat-pack", "classic", "in-stock"]
  },
  {
    id: "french-95",
    name: "French 95",
    otherNames: "Bourbon French 75",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Flute / Coupe",
    alcoholLevel: "Medium-High (~20% ABV)",
    alcoholScore: 4,
    tasteProfile: "Caramel Bourbon, Tart Lemon, Effervescent Prosecco",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it immediately after topping so the bubbles stay lively.",
    difficulty: 2,
    popularity: 9.5,
    proTip: "A glorious twist on the French 75 where bourbon replaces gin. The oak and caramel notes of Jim Beam Black pair shockingly well with sparkling Prosecco.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Bourbon Whiskey", substitute: "Jack Daniel's Bonded Rye", inventoryId: "jim-beam-black", ingredientGroup: "bourbon" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Simple Syrup", substitute: "Demerara or sugar syrup", inventoryId: "simple-syrup", ingredientGroup: "simple-syrup" },
      { amountOz: "3 oz", amountMl: "90 ml", item: "Prosecco", substitute: "Dry Champagne or sparkling wine", inventoryId: "prosecco", ingredientGroup: "prosecco" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Lemon Twist & Maraschino Cherry", substitute: "Lemon peel", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Chill a champagne flute.",
      "In a shaker with ice, shake bourbon, lemon juice, and simple syrup for 10 seconds.",
      "Strain into the flute.",
      "Top with chilled Prosecco.",
      "Garnish with a lemon peel spiral and drop in a cherry."
    ],
    tags: ["bourbon", "prosecco", "french-75", "bubbly", "celebration", "in-stock"]
  },
  {
    id: "blue-lagoon",
    name: "Blue Lagoon",
    otherNames: "Electric Blue Highball",
    category: "Cocktail",
    baseSpirit: "Vodka",
    glassware: "Highball / Hurricane",
    alcoholLevel: "Medium (~15% ABV)",
    alcoholScore: 3,
    tasteProfile: "Vibrant Citrus, Candied Orange, Bubbly & Sweet",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 2,
    popularity: 9.5,
    proTip: "Your stocked French Curaçao Bleu turns this into a visual showstopper. Mix with lemon juice and clear soda for a neon aquamarine glow.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Smirnoff Red Vodka (or Absolut Blue)", substitute: "Absolut Vodka Original Blue", inventoryId: "smirnoff-red", ingredientGroup: "vodka" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Curaçao Bleu Liqueur", substitute: "Blue Curaçao", inventoryId: "curacao-bleu" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lime juice", inventoryId: "fresh-lemons" },
      { amountOz: "Top up", amountMl: "Top up", item: "Lemon-Lime Soda (or Chang Soda Water)", substitute: "Chang Soda Water for a drier finish", inventoryId: "lemon-lime-soda" }
    ],
    instructions: [
      "Fill a hurricane or highball glass with ice.",
      "Add vodka, Curaçao Bleu, and fresh lemon juice.",
      "Top with lemon-lime soda (or Chang Soda Water).",
      "Stir gently with a bar spoon to integrate the electric blue color.",
      "Garnish with a lemon wheel and a maraschino cherry."
    ],
    tags: ["vodka", "blue-curacao", "colorful", "party", "citrus", "summer"]
  },
  {
    id: "pineapple-cooler",
    name: "Pineapple Cooler",
    otherNames: "Tropical Rum Fizz",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Highball / Collins",
    alcoholLevel: "Low-Medium (~12% ABV)",
    alcoholScore: 2,
    tasteProfile: "Juicy Pineapple, Vanilla Rum, Mint & Sparkling Ginger",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 2,
    popularity: 9.4,
    proTip: "Shaking pineapple juice creates a creamy natural foam head. Top with Schweppes Ginger Ale for a bubbly spicy finish.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Bacardi Superior White Rum (or Malibu)", substitute: "Malibu Coconut Rum for extra tropical punch", inventoryId: "bacardi-superior", ingredientGroup: "white-rum" },
      { amountOz: "3 oz", amountMl: "90 ml", item: "Pineapple Juice", substitute: "Fresh pineapple juice", inventoryId: "pineapple-juice" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh lime juice", inventoryId: "fresh-limes" },
      { amountOz: "Top up", amountMl: "Top up", item: "Schweppes Ginger Ale Soda", substitute: "Chang Soda Water", inventoryId: "schweppes-ginger-ale" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Mint Sprig & Pineapple Wedge", substitute: "Lime wheel", inventoryId: "fresh-mint" }
    ],
    instructions: [
      "Add rum, pineapple juice, and lime juice to a shaker with ice.",
      "Shake vigorously for 12 seconds.",
      "Strain into a highball glass filled with ice.",
      "Top with bubbly Schweppes Ginger Ale.",
      "Garnish with a slapped mint sprig and a pineapple wedge."
    ],
    tags: ["rum", "pineapple", "ginger-ale", "summer", "refreshing"]
  },
  {
    id: "sunflower",
    name: "Sunflower",
    otherNames: "Sam Ross Modern Classic (Corpse Reviver Riff)",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe",
    alcoholLevel: "Medium-High (~22% ABV)",
    alcoholScore: 4,
    tasteProfile: "Floral Elderflower, Crisp Gin, Candied Orange & Anise",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it well chilled and enjoy it before it warms.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "Equal parts Gin, St-Germain, Cointreau, and Lemon juice in an absinthe-rinsed glass. St-Germain's floral sweetness replaces the dry fortified wine.",
    ingredients: [
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Tanqueray London Dry Gin", substitute: "Any dry botanical gin", inventoryId: "tanqueray-gin", ingredientGroup: "gin", preferNonPremium: true },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "St-Germain Elderflower Liqueur", substitute: "Elderflower cordial", inventoryId: "st-germain" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Cointreau", substitute: "Grand Marnier or Lumina Triple Sec", inventoryId: "cointreau" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "1 dash", amountMl: "1 dash", item: "Absinthe (Rinse)", substitute: "White Sambuca rinse", inventoryId: "sambuca" }
    ],
    instructions: [
      "Rinse a chilled coupe glass with a dash of absinthe and discard the excess.",
      "Add Tanqueray gin, St-Germain, Cointreau, and fresh lemon juice to a cocktail shaker filled with ice.",
      "Shake vigorously for 12 seconds.",
      "Fine strain into the absinthe-scented coupe.",
      "Garnish with an edible yellow flower or expressed lemon peel."
    ],
    tags: ["gin", "st-germain", "cointreau", "absinthe", "floral", "modern-classic"]
  },

  // =========================================================================
  // SHOTS (61 - 80+)
  // =========================================================================
  {
    id: "b-52",
    name: "B-52 Shot",
    otherNames: "The Stratosphere Shot",
    category: "Shot",
    baseSpirit: "Liqueur/Wine",
    glassware: "Shot Glass",
    alcoholLevel: "Medium-High (~26% ABV)",
    alcoholScore: 4,
    tasteProfile: "Rich Coffee, Creamy Caramel & Bitter Orange",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it freshly layered and encourage an unhurried sip to catch the shifting flavors.",
    difficulty: 3,
    popularity: 9.9,
    proTip: "Layer order is governed by density: 1. Kahlúa (heaviest), 2. Baileys (middle), 3. Grand Marnier (lightest). Pour slowly over the back of a warm spoon!",
    ingredients: [
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Kahlúa Coffee Liqueur", substitute: "Walcher Premium Coffee Liqueur", inventoryId: "kahlua" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Baileys Irish Cream", substitute: "Disaronno Amaretto + touch of heavy cream", inventoryId: "baileys-irish-cream" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Grand Marnier (or Cointreau)", substitute: "Cointreau", inventoryId: "grand-marnier" }
    ],
    instructions: [
      "Pour Kahlúa directly into the base of a clear shot glass.",
      "Place a bar spoon upside down with the tip touching the inside wall just above the Kahlúa.",
      "Slowly drizzle Baileys Irish Cream over the spoon back to form the middle white stratum.",
      "Raise the spoon slightly and slowly drizzle Grand Marnier to create the top amber stratum.",
      "Drink in one swift gulp to taste all three distinct layers."
    ],
    tags: ["shot", "layered", "b-52", "kahlua", "grand-marnier", "baileys", "legendary"]
  },
  {
    id: "flaming-lamborghini",
    name: "Flaming Lamborghini",
    otherNames: "Lamborghini Shot",
    category: "Shot",
    baseSpirit: "Liqueur/Wine",
    glassware: "Shot Glass + 2 Side Shot Glasses",
    alcoholLevel: "High (~25% ABV)",
    alcoholScore: 4,
    tasteProfile: "Sweet Coffee, Anise, Cream & Orange",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it freshly layered and encourage an unhurried sip to catch the shifting flavors.",
    difficulty: 5,
    popularity: 9.4,
    proTip: "This recipe is served unlit. The traditional flaming presentation is omitted for safety; do not ignite the drink or consume it while burning.",
    ingredients: [
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Kahlúa Coffee Liqueur", substitute: "Walcher Premium Coffee Liqueur", inventoryId: "kahlua", ingredientGroup: "coffee-liqueur" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Vaccari Sambuca", substitute: "White Sambuca", inventoryId: "sambuca", ingredientGroup: "sambuca" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Baileys Irish Cream", substitute: "Irish cream liqueur", inventoryId: "baileys-irish-cream", ingredientGroup: "irish-cream" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Curaçao Bleu", substitute: "Blue Curaçao", inventoryId: "curacao-bleu" }
    ],
    instructions: [
      "Pour the coffee liqueur into a shot glass.",
      "Gently layer the Sambuca over the back of a bar spoon.",
      "Pour the Irish cream and Curaçao Bleu into separate side shot glasses.",
      "Keep all ingredients unlit; combine the pours and drink as a single shot."
    ],
    tags: ["shot", "layered", "coffee", "sambuca", "irish-cream", "blue-curacao", "party", "in-stock"]
  },
  {
    id: "b-53",
    name: "B-53 Shot",
    otherNames: "B-52 Sambuca / Vodka Variant",
    category: "Shot",
    baseSpirit: "Liqueur/Wine",
    glassware: "Shot Glass",
    alcoholLevel: "High (~30% ABV)",
    alcoholScore: 4,
    tasteProfile: "Coffee, Sweet Cream, Anise & Spirit",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it freshly layered and encourage an unhurried sip to catch the shifting flavors.",
    difficulty: 3,
    popularity: 9.3,
    proTip: "Replacing the orange liqueur with White Sambuca (or Vodka) gives this layered shot an intense aromatic punch.",
    ingredients: [
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Coffee Liqueur", substitute: "Walcher Premium Coffee Liqueur", inventoryId: "kahlua", ingredientGroup: "coffee-liqueur" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Irish Cream", substitute: "Disaronno Amaretto + cream", inventoryId: "baileys-irish-cream", ingredientGroup: "irish-cream" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "White Sambuca", substitute: "Vodka", inventoryId: "sambuca", ingredientGroup: "sambuca" }
    ],
    instructions: [
      "Pour coffee liqueur into the bottom of a shot glass.",
      "Gently layer Irish cream over the back of a bar spoon.",
      "Slowly layer White Sambuca (or vodka) as the clear top tier.",
      "Shoot immediately."
    ],
    tags: ["shot", "layered", "kahlua", "sambuca"]
  },
  {
    id: "b-54",
    name: "B-54 Shot",
    otherNames: "B-52 Amaretto Variant",
    category: "Shot",
    baseSpirit: "Liqueur/Wine",
    glassware: "Shot Glass",
    alcoholLevel: "Medium-High (~26% ABV)",
    alcoholScore: 4,
    tasteProfile: "Coffee, Creamy Marzipan, Almond & Orange",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it freshly layered and encourage an unhurried sip to catch the shifting flavors.",
    difficulty: 3,
    popularity: 9.4,
    proTip: "Your stocked Disaronno Amaretto is the star here! Layered between Kahlúa and Grand Marnier, it tastes like Italian tiramisu.",
    ingredients: [
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Kahlúa Coffee Liqueur", substitute: "Walcher Premium Coffee Liqueur", inventoryId: "kahlua" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Disaronno Originale Amaretto", substitute: "Almond liqueur", inventoryId: "disaronno-amaretto" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Grand Marnier (or Cointreau)", substitute: "Cointreau", inventoryId: "grand-marnier" }
    ],
    instructions: [
      "Pour Kahlúa into the base of the shot glass.",
      "Float Disaronno Amaretto carefully over a spoon.",
      "Float Grand Marnier as the top layer.",
      "Enjoy the complex almond-orange coffee harmony."
    ],
    tags: ["shot", "layered", "amaretto", "disaronno", "kahlua"]
  },
  {
    id: "kamikaze",
    name: "Kamikaze Shot",
    otherNames: "The Dive Bar Classic",
    category: "Shot",
    baseSpirit: "Vodka",
    glassware: "Tall Shot Glass",
    alcoholLevel: "Medium-High (~25% ABV)",
    alcoholScore: 4,
    tasteProfile: "Sharp Citrus, Sweet Orange & Crisp Vodka",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 2,
    popularity: 9.7,
    proTip: "Shake hard with plenty of ice before straining into shots. It should be icy, frosted, and smooth going down.",
    ingredients: [
      { amountOz: "1 oz", amountMl: "30 ml", item: "Smirnoff Red Vodka (or Absolut Blue)", substitute: "Absolut Vodka Original Blue", inventoryId: "smirnoff-red", ingredientGroup: "vodka" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Lumina Triple Sec (or Cointreau)", substitute: "Cointreau", inventoryId: "lumina-triple-sec" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh pressed lime", inventoryId: "fresh-limes" }
    ],
    instructions: [
      "Add vodka, Triple Sec, and fresh lime juice into a shaker filled with ice.",
      "Shake with high energy for 10 seconds.",
      "Strain into a standard shot glass.",
      "Serve with a lime wedge on the side."
    ],
    tags: ["shot", "vodka", "citrus", "party", "quick"]
  },
  {
    id: "duck-fart",
    name: "Duck Fart Shot",
    otherNames: "Alaska's Official State Shot",
    category: "Shot",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Shot Glass",
    alcoholLevel: "Medium-High (~28% ABV)",
    alcoholScore: 4,
    tasteProfile: "Rich Coffee, Creamy Caramel & Warming Whiskey",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it freshly layered and encourage an unhurried sip to catch the shifting flavors.",
    difficulty: 3,
    popularity: 9.5,
    proTip: "Originated in Homer, Alaska. Layered in three strata: Kahlúa on the bottom, Baileys in the middle, and Crown Royal / Bourbon on top.",
    ingredients: [
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Kahlúa Coffee Liqueur", substitute: "Walcher Premium Coffee Liqueur", inventoryId: "kahlua" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Baileys Irish Cream", substitute: "Disaronno + splash heavy cream", inventoryId: "baileys-irish-cream" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Jim Beam Black Bourbon (or JD Rye)", substitute: "Jack Daniel's Bonded Rye", inventoryId: "jim-beam-black", ingredientGroup: "shot-whiskey" }
    ],
    instructions: [
      "Pour Kahlúa into the bottom of the shot glass.",
      "Float Baileys Irish Cream gently over the back of a bar spoon.",
      "Float Jim Beam Black bourbon on top as the final whiskey layer.",
      "Shoot all at once."
    ],
    tags: ["shot", "layered", "bourbon", "kahlua", "alaska"]
  },
  {
    id: "lemon-drop-shot",
    name: "Lemon Drop Shot",
    otherNames: "Sweet & Sour Shooter",
    category: "Shot",
    baseSpirit: "Vodka",
    glassware: "Tall Shot Glass",
    alcoholLevel: "Medium (~20% ABV)",
    alcoholScore: 3,
    tasteProfile: "Sweet-Tart Lemon, Sugar Rim & Crisp Vodka",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 2,
    popularity: 9.8,
    proTip: "Rim the shot glass with sugar and prepare a sugar-coated lemon wedge. Take the chilled shot, then immediately bite into the sugared lemon! Absolut Citron elevates this shot by amplifying the zesty citrus oils without needing artificial syrups.",
    ingredients: [
      { amountOz: "1 oz", amountMl: "30 ml", item: "Absolut Citron (or Absolut Vodka)", substitute: "Absolut Vodka Original Blue / Smirnoff Red", inventoryId: "absolut-citron", ingredientGroup: "vodka" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Lumina Triple Sec (or Cointreau)", substitute: "Cointreau", inventoryId: "lumina-triple-sec" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Simple Syrup", substitute: "Granulated sugar", inventoryId: "simple-syrup" },
      { amountOz: "Rim", amountMl: "Rim", item: "Granulated Sugar & Lemon Wedge", substitute: "Sugar rim", inventoryId: "granulated-sugar" }
    ],
    instructions: [
      "Dip the rim of a shot glass in lemon juice, then in granulated sugar.",
      "Shake vodka, Triple Sec, lemon juice, and simple syrup with ice for 10 seconds.",
      "Strain into the sugared shot glass.",
      "Serve alongside a lemon wedge sprinkled with sugar."
    ],
    tags: ["shot", "lemon", "sugar-rim", "party", "sour"]
  },
  {
    id: "jagerbomb",
    name: "Jägerbomb",
    otherNames: "The Drop Shot",
    category: "Shot",
    baseSpirit: "Liqueur/Wine",
    glassware: "Rocks Glass + Shot Glass",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Herbal Botanicals, Sweet Energy Soda & Electric Buzz",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 1,
    popularity: 9.8,
    proTip: "Pour half a can of Red Bull into a rocks glass. Fill a shot glass with ice-cold Jägermeister. Drop the entire shot glass into the rocks glass and chug!",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Jägermeister Herbal Liqueur", substitute: "Any complex herbal amaro", inventoryId: "jagermeister" },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Red Bull / Energy Drink", substitute: "Any chilled energy drink", inventoryId: "energy-drink" }
    ],
    instructions: [
      "Fill a lowball or rocks glass halfway with cold Red Bull.",
      "Fill a shot glass to the brim with chilled Jägermeister.",
      "Carefully balance or drop the shot glass directly into the energy drink.",
      "Chug immediately in one continuous draught."
    ],
    tags: ["shot", "jager", "energy", "party", "drop-shot"]
  },
  {
    id: "u-boat",
    name: "U-Boat (U-Boot)",
    otherNames: "German Beer Bomb, Jägermeister Beer Drop",
    category: "Shot",
    baseSpirit: "Liqueur/Wine",
    glassware: "Pint Glass + Shot Glass",
    alcoholLevel: "Medium (~9% ABV)",
    alcoholScore: 3,
    tasteProfile: "Bready Malt, Bitter Herbal Spice, Cool Lager & Subtle Sweetness",
    bestMoment: "Best for a relaxed pub-style catch-up or a casual group toast, when you want beer with a playful herbal twist. Keep both parts cold, lower the shot into the pint, then sip while the lager is still lively.",
    difficulty: 1,
    popularity: 8.4,
    proTip: "U-Boot means ‘submarine’ in German: the chilled shot disappears beneath the beer. Unlike a Jägerbomb, which uses an energy drink, this version lets lager soften Jägermeister’s herbal bitterness.\n\nVariants: Use a crisp lager for a drier finish or Weissbier for a rounder, softly fruity one.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Jägermeister Herbal Liqueur", substitute: "Another chilled herbal liqueur", inventoryId: "jagermeister" },
      { amountOz: "11 oz", amountMl: "330 ml", item: "Cold Lager or Weissbier (Stella Artois / Erdinger / Paulaner)", substitute: "Any cold crisp lager or wheat beer", inventoryId: "beer-lager", ingredientGroup: "beer" }
    ],
    instructions: [
      "Chill a pint glass, a shot glass, the beer, and the Jägermeister.",
      "Pour 330 ml of beer into the pint glass, leaving room for the shot and foam.",
      "Pour 45 ml of Jägermeister into the shot glass.",
      "Lower the shot glass into the beer, or drop it gently to avoid splashing.",
      "Enjoy promptly while the beer is cold and lively; there is no need to chug it."
    ],
    tags: ["shot", "beer", "lager", "jagermeister", "german", "bomb", "in-stock"]
  },
  {
    id: "washington-apple-shot",
    name: "Washington Apple Shot",
    otherNames: "Orchard Crisp Shooter",
    category: "Shot",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Tall Shot Glass",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Crisp Apple, Tart Cranberry & Smooth Whiskey",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "Equal parts Whiskey, Sour Apple (or Peach) liqueur, and Cranberry juice shaken over ice until frost coats the shaker.",
    ingredients: [
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Jim Beam Black Bourbon (or JD Rye)", substitute: "Jack Daniel's Bonded Rye", inventoryId: "jim-beam-black", ingredientGroup: "shot-whiskey" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Sour Apple Liqueur (or Hoffmann Peach)", substitute: "Hoffmann Peach Liqueur", inventoryId: "hoffmann-peach" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Cranberry Juice", substitute: "Tart cranberry juice", inventoryId: "cranberry-juice" }
    ],
    instructions: [
      "Combine whiskey, apple/peach liqueur, and cranberry juice in a cocktail shaker with ice.",
      "Shake vigorously for 10 seconds.",
      "Strain into a tall shot glass.",
      "Garnish with a thin apple slice on the rim."
    ],
    tags: ["shot", "whiskey", "apple", "cranberry", "fruity"]
  },
  {
    id: "green-tea-shot",
    name: "Green Tea Shot",
    otherNames: "Jameson Green Tea",
    category: "Shot",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Tall Shot Glass",
    alcoholLevel: "Medium (~16% ABV)",
    alcoholScore: 3,
    tasteProfile: "Sweet Peach, Zesty Citrus, Fizz & Zero Bitterness",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 2,
    popularity: 9.9,
    proTip: "Despite the name, there is zero tea in this shot! It looks luminous green-yellow like green tea and goes down remarkably smooth.",
    ingredients: [
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Jameson Irish Whiskey", substitute: "Jim Beam Black Aged Bourbon", inventoryId: "jameson-irish-whiskey", ingredientGroup: "irish-coffee-whiskey" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Hoffmann Peach Liqueur", substitute: "Peach schnapps", inventoryId: "hoffmann-peach" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Sweet & Sour Mix (or Lemon+Simple)", substitute: "Equal parts lemon juice and simple syrup", inventoryId: "fresh-lemons" },
      { amountOz: "Splash", amountMl: "Splash", item: "Lemon-Lime Soda (Sprite)", substitute: "Chang Soda Water", inventoryId: "lemon-lime-soda" }
    ],
    instructions: [
      "In a shaker filled with ice, combine whiskey, Hoffmann peach liqueur, and sour mix.",
      "Shake hard for 10 seconds.",
      "Strain into shot glasses.",
      "Top with a tiny splash of Sprite or soda for effervescence.",
      "Down it in one go."
    ],
    tags: ["shot", "peach", "whiskey", "party", "crowd-pleaser"]
  },
  {
    id: "mind-eraser",
    name: "Mind Eraser Shot",
    otherNames: "The Chugger",
    category: "Shot",
    baseSpirit: "Vodka",
    glassware: "Rocks / Double Shot",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Effervescent Soda, Clean Vodka & Sweet Coffee",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it freshly layered and encourage an unhurried sip to catch the shifting flavors.",
    difficulty: 4,
    popularity: 9.5,
    proTip: "Drink through a straw placed at the very bottom of the glass! You drink the Kahlúa first, then vodka, and finish with bubbly soda to erase the burn.",
    ingredients: [
      { amountOz: "1 oz", amountMl: "30 ml", item: "Kahlúa Coffee Liqueur", substitute: "Walcher Premium Coffee Liqueur", inventoryId: "kahlua" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Smirnoff Red Vodka (or Absolut Blue)", substitute: "Absolut Vodka Original Blue", inventoryId: "smirnoff-red", ingredientGroup: "neutral-vodka" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Chang Soda Water (or Lemon-Lime Soda)", substitute: "Club soda", inventoryId: "chang-soda-water" }
    ],
    instructions: [
      "Fill a rocks or double-shot glass with crushed ice.",
      "Pour Kahlúa directly onto the bottom.",
      "Float vodka over the back of a spoon.",
      "Top with Chang Soda Water.",
      "Insert a straw to the bottom and drink as fast as possible in one pull."
    ],
    tags: ["shot", "kahlua", "vodka", "straw", "party"]
  },
  {
    id: "red-snapper-shot",
    name: "Red Snapper Shot",
    otherNames: "Crown Red Snapper",
    category: "Shot",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Tall Shot Glass",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Smooth Whiskey, Almond Sweetness & Tart Cranberry",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 2,
    popularity: 9.4,
    proTip: "Whiskey, Disaronno Amaretto, and Cranberry Juice shaken with ice. The amaretto smooths the whiskey bite completely.",
    ingredients: [
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Jim Beam Black Bourbon (or JD Rye)", substitute: "Jack Daniel's Bonded Rye", inventoryId: "jim-beam-black", ingredientGroup: "shot-whiskey" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Disaronno Originale Amaretto", substitute: "Almond liqueur", inventoryId: "disaronno-amaretto" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Cranberry Juice", substitute: "Tart cranberry juice", inventoryId: "cranberry-juice" }
    ],
    instructions: [
      "Combine bourbon, Disaronno amaretto, and cranberry juice in a cocktail shaker filled with ice.",
      "Shake vigorously for 10 seconds.",
      "Strain into shot glasses and serve immediately."
    ],
    tags: ["shot", "bourbon", "amaretto", "cranberry", "smooth"]
  },
  {
    id: "pornstar-shot",
    name: "Pornstar Shot",
    otherNames: "Passion Fruit Shooter",
    category: "Shot",
    baseSpirit: "Vodka",
    glassware: "Tall Shot Glass + Flute Chaser",
    alcoholLevel: "Medium (~16% ABV)",
    alcoholScore: 3,
    tasteProfile: "Passion Fruit, Vanilla, Tangy & Sparkling Prosecco",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 2,
    popularity: 9.8,
    proTip: "Serve alongside a tiny shot of cold Prosecco! Take the tropical fruity shot first, then chase with effervescent Prosecco.",
    ingredients: [
      { amountOz: "1 oz", amountMl: "30 ml", item: "Vodka", substitute: "Vanilla or wheat vodka", inventoryId: "absolut-blue", ingredientGroup: "vodka" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Passion Fruit Puree (or Peach Liqueur)", substitute: "Hoffmann Peach Liqueur", inventoryId: "hoffmann-peach", ingredientGroup: "peach-liqueur" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Fresh Lime Juice", substitute: "Fresh lime", inventoryId: "fresh-limes" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Simple Syrup (or Vanilla syrup)", substitute: "Sugar syrup", inventoryId: "simple-syrup", ingredientGroup: "simple-syrup" },
      { amountOz: "1 oz Chaser", amountMl: "30 ml Chaser", item: "Prosecco", substitute: "Chilled dry sparkling wine or Champagne", inventoryId: "prosecco", ingredientGroup: "prosecco" }
    ],
    instructions: [
      "Shake vodka, passion fruit (or peach), lime juice, and syrup with ice for 10 seconds.",
      "Strain into a shooter glass.",
      "Pour 1 oz of cold Prosecco into a side shot or mini flute.",
      "Shoot the fruity vodka shooter, followed immediately by the bubbly Prosecco."
    ],
    tags: ["shot", "prosecco", "party", "modern", "chaser", "in-stock"]
  },
  {
    id: "flatliner",
    name: "Flatliner Shot",
    otherNames: "The Fiery Heartbeat",
    category: "Shot",
    baseSpirit: "Tequila/Mezcal",
    glassware: "Shot Glass",
    alcoholLevel: "High (~34% ABV)",
    alcoholScore: 5,
    tasteProfile: "Sweet Anise, Blazing Hot Tabasco & Raw Agave Heat",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it freshly layered and encourage an unhurried sip to catch the shifting flavors.",
    difficulty: 4,
    popularity: 9.1,
    proTip: "The Tabasco drops must stay suspended between the sweet Sambuca on the bottom and the fiery Tequila on top like an EKG line on a heart monitor.",
    ingredients: [
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "White Sambuca", substitute: "Disaronno Amaretto (for a sweeter base)", inventoryId: "sambuca", ingredientGroup: "sambuca" },
      { amountOz: "5-6 drops", amountMl: "5-6 drops", item: "Tabasco Hot Sauce", substitute: "Spicy hot sauce", inventoryId: "tabasco-sauce" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Tequila", substitute: "100% agave tequila", inventoryId: "teremana-tequila", ingredientGroup: "tequila", preferNonPremium: true }
    ],
    instructions: [
      "Pour White Sambuca into the bottom of a shot glass.",
      "Gently drop 5 to 6 dashes of red Tabasco hot sauce across the surface so it forms a crimson suspended middle barrier.",
      "Carefully float tequila on top using the back of a bar spoon.",
      "Gulp down in one shot and brace for the sweet-to-fiery rollercoaster."
    ],
    tags: ["shot", "spicy", "tabasco", "tequila", "dare", "potent"]
  },
  {
    id: "blowjob-shot",
    name: "Blowjob Shot",
    otherNames: "Hands-Free Bar Trick",
    category: "Shot",
    baseSpirit: "Liqueur/Wine",
    glassware: "Shot Glass",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Rich Coffee, Creamy Almond Marzipan & Fluffy Cream",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it freshly layered and encourage an unhurried sip to catch the shifting flavors.",
    difficulty: 4,
    popularity: 9.8,
    proTip: "Bar tradition dictates you must take this shot without using your hands! Put your hands behind your back, pick up the shot glass with your mouth, tilt back, and swallow.",
    ingredients: [
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Kahlúa Coffee Liqueur", substitute: "Walcher Premium Coffee Liqueur", inventoryId: "kahlua" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Baileys Irish Cream (or Disaronno)", substitute: "Disaronno Originale Amaretto", inventoryId: "disaronno-amaretto" },
      { amountOz: "Crown", amountMl: "Crown", item: "Whipped Cream (Aerosol)", substitute: "Fresh whipped cream", inventoryId: "whipped-cream" }
    ],
    instructions: [
      "Pour Kahlúa into the bottom of the shot glass.",
      "Layer Baileys Irish Cream (or Disaronno) over the back of a bar spoon.",
      "Top with a generous, fluffy dome of whipped cream.",
      "Place on the bar, clasp hands behind your back, and lift the glass with only your mouth and teeth."
    ],
    tags: ["shot", "kahlua", "whipped-cream", "party", "hands-free", "sweet"]
  },
  {
    id: "woo-woo-shot",
    name: "Woo Woo Shot",
    otherNames: "The 80s Disco Shooter",
    category: "Shot",
    baseSpirit: "Vodka",
    glassware: "Tall Shot Glass",
    alcoholLevel: "Medium (~16% ABV)",
    alcoholScore: 3,
    tasteProfile: "Sweet Peach, Tart Cranberry & Clean Vodka",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "Equal parts Vodka, Hoffmann Peach Liqueur, and Cranberry Juice. Shaken until frosty cold, it goes down like liquid fruit candy.",
    ingredients: [
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Smirnoff Red Vodka (or Absolut Blue)", substitute: "Absolut Vodka Original Blue", inventoryId: "smirnoff-red", ingredientGroup: "vodka" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Hoffmann Peach Liqueur", substitute: "Peach schnapps", inventoryId: "hoffmann-peach" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Cranberry Juice", substitute: "Tart cranberry juice", inventoryId: "cranberry-juice" }
    ],
    instructions: [
      "Add vodka, Hoffmann peach liqueur, and cranberry juice into a cocktail shaker with ice.",
      "Shake with vigor for 10 seconds.",
      "Strain into shot glasses.",
      "Down in one celebratory gulp."
    ],
    tags: ["shot", "vodka", "peach", "cranberry", "sweet", "party"]
  },
  {
    id: "alabama-slammer-shot",
    name: "Alabama Slammer Shot",
    otherNames: "Crimson Tide Shooter",
    category: "Shot",
    baseSpirit: "Liqueur/Wine",
    glassware: "Tall Shot Glass",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Sweet Almond, Tangy Citrus, Whiskey & Herb",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 2,
    popularity: 9.5,
    proTip: "Disaronno Amaretto + Bourbon + Lemon/Orange juice creates a smooth, crimson collegiate classic.",
    ingredients: [
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Disaronno Originale Amaretto", substitute: "Almond liqueur", inventoryId: "disaronno-amaretto" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Jim Beam Black Bourbon (or Southern Comfort)", substitute: "Jack Daniel's Bonded Rye", inventoryId: "jim-beam-black", ingredientGroup: "shot-whiskey" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Tanqueray London Dry Gin (or Sloe Gin)", substitute: "Any dry gin", inventoryId: "tanqueray-gin", ingredientGroup: "gin", preferNonPremium: true },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Orange Juice", substitute: "Fresh orange juice", inventoryId: "orange-juice" }
    ],
    instructions: [
      "Combine Disaronno, bourbon, gin, and orange juice in a shaker with ice.",
      "Shake for 10 seconds until ice cold.",
      "Strain into a tall shooter glass."
    ],
    tags: ["shot", "amaretto", "bourbon", "gin", "party"]
  },
  {
    id: "surfer-on-acid",
    name: "Surfer on Acid",
    otherNames: "Eric Tecosky 1990s Classic",
    category: "Shot",
    baseSpirit: "Liqueur/Wine",
    glassware: "Tall Shot Glass / Rocks",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Herbal Botanicals, Sweet Coconut & Frothy Pineapple",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "Equal parts Jägermeister, Malibu Coconut Rum, and Pineapple Juice. The sweet coconut and pineapple tame the bitter herbs of Jäger into an addictive tropical shooter.",
    ingredients: [
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Jägermeister Herbal Liqueur", substitute: "Any herbal amaro (Campari riff)", inventoryId: "jagermeister" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Malibu Coconut Rum Liqueur", substitute: "Coconut rum", inventoryId: "malibu-rum", ingredientGroup: "coconut-rum" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Pineapple Juice", substitute: "Fresh pineapple juice", inventoryId: "pineapple-juice" }
    ],
    instructions: [
      "Add Jägermeister, Malibu, and pineapple juice into a shaker filled with ice.",
      "Shake with energy for 12 seconds to froth the pineapple.",
      "Strain into a shot glass (or over ice in a rocks glass).",
      "Enjoy the unexpected tropical-herbal perfection."
    ],
    tags: ["shot", "jagermeister", "malibu", "pineapple", "tropical"]
  },
  {
    id: "slippery-nipple",
    name: "Slippery Nipple Shot",
    otherNames: "Sambuca & Irish Cream Shooter",
    category: "Shot",
    baseSpirit: "Liqueur/Wine",
    glassware: "Shot Glass",
    alcoholLevel: "Medium-High (~25% ABV)",
    alcoholScore: 4,
    tasteProfile: "Sweet Black Anise, Creamy Vanilla & Grenadine Center",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it freshly layered and encourage an unhurried sip to catch the shifting flavors.",
    difficulty: 3,
    popularity: 9.3,
    proTip: "Pour White Sambuca on bottom, float Baileys in middle, then drop a single drop of red Grenadine in the center. The heavy grenadine sinks to create the namesake look.",
    ingredients: [
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "White Sambuca", substitute: "Disaronno Originale Amaretto", inventoryId: "sambuca", ingredientGroup: "sambuca" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Irish Cream", substitute: "Heavy cream + touch of whiskey", inventoryId: "baileys-irish-cream", ingredientGroup: "irish-cream" },
      { amountOz: "1 drop", amountMl: "1 drop", item: "Pomegranate Grenadine", substitute: "Raspberry Rhapsody syrup", inventoryId: "pomegranate-grenadine" }
    ],
    instructions: [
      "Pour White Sambuca into the shot glass.",
      "Float Irish cream gently over the back of a bar spoon.",
      "Using a dropper or straw, carefully drop one drop of red Grenadine into the dead center of the cream; it sinks through to the bottom.",
      "Shoot immediately."
    ],
    tags: ["shot", "layered", "sambuca", "baileys", "sweet", "novelty"]
  },
  {
    id: "nutty-irishman-shot",
    name: "Nutty Irishman Shot",
    otherNames: "Baileys & Frangelico Duo",
    category: "Shot",
    baseSpirit: "Liqueur/Wine",
    glassware: "Shot Glass",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Toasted Hazelnut, Sweet Almond & Rich Irish Cream",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "Equal parts Baileys Irish Cream and Frangelico (or Disaronno Amaretto). Tastes exactly like hazelnut praline melted in sweet dairy cream.",
    ingredients: [
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Baileys Irish Cream", substitute: "Heavy cream + splash of whiskey", inventoryId: "baileys-irish-cream" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Frangelico Hazelnut Liqueur (or Disaronno Amaretto)", substitute: "Disaronno Originale Amaretto", inventoryId: "frangelico" }
    ],
    instructions: [
      "Combine Baileys Irish Cream and Disaronno (or Frangelico) in a shaker with ice.",
      "Shake for 8 seconds until chilled.",
      "Strain into a shot glass.",
      "Optionally dust with freshly grated nutmeg."
    ],
    tags: ["shot", "amaretto", "baileys", "cream", "dessert", "nutty"]
  },
  {
    id: "tequila-rose-shot",
    name: "Tequila Rose Shot",
    otherNames: "Strawberry Silk Shot",
    category: "Shot",
    baseSpirit: "Liqueur/Wine",
    glassware: "Shot Glass",
    alcoholLevel: "Low-Medium (~15% ABV)",
    alcoholScore: 2,
    tasteProfile: "Luscious Strawberry Cream & Gentle Tequila Warmth",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 1,
    popularity: 9.5,
    proTip: "Keep the bottle in the freezer! Tequila Rose must be served ice-cold to enjoy its velvety strawberry milkshake texture.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Tequila Rose Liqueur", substitute: "Teremana Tequila (0.5 oz) + Strawberry Cream / Baileys (1 oz)", inventoryId: "tequila-rose" }
    ],
    instructions: [
      "Pour chilled Tequila Rose directly into a shot glass from the freezer.",
      "Optionally dip the rim in pink sugar or garnish with a fresh strawberry slice.",
      "Drink ice cold."
    ],
    tags: ["shot", "strawberry", "cream", "tequila", "sweet", "in-stock"]
  },
  {
    id: "espresso-yourself-shot",
    name: "Espresso Yourself",
    otherNames: "Tequila Rose Coffee Shot / Pink Baby Guinness",
    category: "Shot",
    baseSpirit: "Liqueur/Wine",
    glassware: "Shot Glass",
    alcoholLevel: "Medium (~17% ABV)",
    alcoholScore: 2,
    tasteProfile: "Dark Roasted Espresso Coffee & Ice-Cold Strawberry Cream",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it freshly layered and encourage an unhurried sip to catch the shifting flavors.",
    difficulty: 3,
    popularity: 9.4,
    proTip: "Official Tequila Rose recipe. A delectable dessert shooter that combines dark roasted coffee liqueur with velvety strawberry cream. Pour slowly over the back of a warm bar spoon so the vibrant pink cream floats cleanly on top of the dark coffee base.",
    ingredients: [
      {
        amountOz: "1 oz",
        amountMl: "30 ml",
        item: "Tequila Rose Strawberry Cream Liqueur",
        substitute: "Baileys Irish Cream",
        inventoryId: "tequila-rose",
        ingredientGroup: "tequila-rose"
      },
      {
        amountOz: "0.5 oz",
        amountMl: "15 ml",
        item: "Kahlúa Coffee Liqueur",
        substitute: "Walcher Premium Coffee Liqueur",
        inventoryId: "kahlua",
        ingredientGroup: "coffee-liqueur"
      }
    ],
    instructions: [
      "Pour Kahlúa coffee liqueur into the bottom of a shot glass.",
      "Place the back of a bar spoon against the inside wall of the shot glass just above the surface of the Kahlúa.",
      "Slowly pour freezer-chilled Tequila Rose over the spoon to layer a distinct pink strawberry cream cap over the dark coffee base.",
      "Serve immediately and drink in one go."
    ],
    tags: ["shot", "layered", "tequila-rose", "kahlua", "coffee", "strawberry", "cream", "dessert", "in-stock"]
  },
  {
    id: "beastly-beauty-shot",
    name: "Beastly Beauty",
    otherNames: "Beauty and the Beast Shot",
    category: "Shot",
    baseSpirit: "Liqueur/Wine",
    glassware: "Shot Glass",
    alcoholLevel: "Medium (~22% ABV)",
    alcoholScore: 3,
    tasteProfile: "Complex Alpine Herbs, Anise & Luscious Strawberry Cream",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it freshly layered and encourage an unhurried sip to catch the shifting flavors.",
    difficulty: 3,
    popularity: 9.3,
    proTip: "An iconic official Tequila Rose recipe pairing 'Beauty' (velvety pink strawberry cream) with the 'Beast' (dark, 56-botanical Jägermeister). When layered slowly over a spoon, the deep herbal liqueur floats on the cream for an eye-catching contrast that tastes like berries and alpine spice.",
    ingredients: [
      {
        amountOz: "1 oz",
        amountMl: "30 ml",
        item: "Tequila Rose Strawberry Cream Liqueur",
        substitute: "Baileys Irish Cream",
        inventoryId: "tequila-rose",
        ingredientGroup: "tequila-rose"
      },
      {
        amountOz: "0.5 oz",
        amountMl: "15 ml",
        item: "Jägermeister Herbal Liqueur",
        substitute: "Amaro Nonino or herbal liqueur",
        inventoryId: "jagermeister"
      }
    ],
    instructions: [
      "Pour chilled Tequila Rose into the bottom of a shot glass.",
      "Position a bar spoon over the surface and slowly pour Jägermeister over the back of the spoon to float on top.",
      "Admire the dark herbal layer resting over the strawberry pink base, then down in one shot."
    ],
    tags: ["shot", "layered", "tequila-rose", "jagermeister", "strawberry", "herbal", "party", "in-stock"]
  },
  {
    id: "mexican-firing-squad-shot",
    name: "Mexican Firing Squad Shot",
    otherNames: "Gentleman's Companion 1937",
    category: "Shot",
    baseSpirit: "Tequila/Mezcal",
    glassware: "Tall Shot Glass",
    alcoholLevel: "Medium-High (~24% ABV)",
    alcoholScore: 4,
    tasteProfile: "Agave Pepper, Tart Lime, Rich Grenadine & Angostura Bitters",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 2,
    popularity: 9.5,
    proTip: "A historic 1930s cocktail transformed into a potent shooter. Teremana tequila, fresh lime, pomegranate grenadine, and aromatic bitters.",
    ingredients: [
      { amountOz: "1 oz", amountMl: "30 ml", item: "Teremana Tequila", substitute: "100% blue agave blanco tequila", inventoryId: "teremana-tequila", ingredientGroup: "tequila" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh lime juice", inventoryId: "fresh-limes" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Pomegranate Grenadine", substitute: "Raspberry Rhapsody syrup", inventoryId: "pomegranate-grenadine" },
      { amountOz: "2 dashes", amountMl: "2 dashes", item: "Angostura Bitters", substitute: "Aromatic bitters", inventoryId: "angostura-bitters" }
    ],
    instructions: [
      "Add Teremana tequila, lime juice, grenadine, and Angostura bitters into a shaker filled with ice.",
      "Shake with high energy for 10 seconds.",
      "Strain into a shooter glass.",
      "Down in one swift gulp."
    ],
    tags: ["shot", "tequila", "grenadine", "lime", "angostura", "historic"]
  },
  {
    id: "scooby-snack",
    name: "Scooby Snack Shot",
    otherNames: "The Neon Green Shooter",
    category: "Shot",
    baseSpirit: "Liqueur/Wine",
    glassware: "Tall Shot Glass",
    alcoholLevel: "Medium (~16% ABV)",
    alcoholScore: 3,
    tasteProfile: "Melon Honeydew, Coconut Rum, Pineapple & Cream",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 2,
    popularity: 9.7,
    proTip: "Melon liqueur + Malibu Coconut Rum + Pineapple Juice + splash of heavy cream. Shaken until frosty, it tastes like melon candy ice cream.",
    ingredients: [
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Midori Melon Liqueur", substitute: "Curaçao Bleu + orange juice (green color riff)", inventoryId: "midori" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Malibu Coconut Rum Liqueur", substitute: "Coconut rum", inventoryId: "malibu-rum", ingredientGroup: "coconut-rum" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Pineapple Juice", substitute: "Fresh pineapple juice", inventoryId: "pineapple-juice" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Heavy Whipping Cream", substitute: "Half-and-half or Baileys", inventoryId: "whipping-heavy-cream" }
    ],
    instructions: [
      "Combine melon liqueur, Malibu, pineapple juice, and heavy cream in a cocktail shaker with ice.",
      "Shake vigorously for 12 seconds.",
      "Strain into a shot glass and enjoy the pastel green goodness."
    ],
    tags: ["shot", "melon", "malibu", "cream", "pineapple", "fun"]
  },
  {
    id: "fireball-apple-pie-shot",
    name: "Fireball Apple Pie Shot",
    otherNames: "Baked Apple Pie Shooter",
    category: "Shot",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Tall Shot Glass",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Warm Cinnamon Spice, Crisp Apple Cider & Sweet Crust",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 2,
    popularity: 9.8,
    proTip: "Rim the shot glass with cinnamon and brown sugar. When Fireball cinnamon whisky is shaken with apple cider, it genuinely tastes like hot homemade apple pie.",
    ingredients: [
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fireball Cinnamon Whisky (or JD Rye + pinch cinnamon)", substitute: "Jack Daniel's Bonded Rye + pinch cinnamon syrup", inventoryId: "fireball" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Apple Juice / Sweet Apple Cider", substitute: "Fresh cloudy apple cider", inventoryId: "apple-juice" },
      { amountOz: "Rim", amountMl: "Rim", item: "Cinnamon Sugar Rim", substitute: "Brown sugar rim", inventoryId: "granulated-sugar" }
    ],
    instructions: [
      "Dip the rim of the shot glass in apple juice, then coat with cinnamon sugar.",
      "Shake Fireball cinnamon whisky and apple juice with ice for 10 seconds.",
      "Strain into the rimmed shot glass.",
      "Shoot and savor the warm holiday bakery flavor."
    ],
    tags: ["shot", "fireball", "cinnamon", "apple", "autumn", "comfort"]
  },
  {
    id: "cinnamon-toast-crunch-shot",
    name: "Cinnamon Toast Crunch Shot",
    otherNames: "Cereal Milk Shooter",
    category: "Shot",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Shot Glass",
    alcoholLevel: "Medium (~25% ABV)",
    alcoholScore: 3,
    tasteProfile: "Sweet Spiced Cinnamon, Creamy Vanilla & Cereal-Milk Comfort",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 2,
    popularity: 9.7,
    proTip: "A modern bar legend and party favorite cataloged by Difford's Guide. Equal parts Fireball cinnamon whisky and rich Irish cream (or RumChata) create an uncanny flavor replica of the sweet cinnamon-spiced milk at the bottom of a cereal bowl.",
    ingredients: [
      {
        amountOz: "0.75 oz",
        amountMl: "22.5 ml",
        item: "Fireball Cinnamon Whisky",
        substitute: "Jack Daniel's Bonded Rye + pinch cinnamon",
        inventoryId: "fireball",
        ingredientGroup: "fireball"
      },
      {
        amountOz: "0.75 oz",
        amountMl: "22.5 ml",
        item: "Baileys Irish Cream",
        substitute: "RumChata or heavy cream with vanilla syrup",
        inventoryId: "baileys-irish-cream",
        ingredientGroup: "irish-cream"
      },
      {
        amountOz: "Rim",
        amountMl: "Rim",
        item: "Cinnamon Sugar Rim",
        substitute: "Granulated sugar and ground cinnamon",
        inventoryId: "granulated-sugar"
      }
    ],
    instructions: [
      "Optionally wet the rim of a shot glass with water or simple syrup and dip into cinnamon sugar.",
      "Add Fireball cinnamon whisky and Baileys Irish Cream to a cocktail shaker filled with ice.",
      "Shake vigorously for 10 to 12 seconds until frosty and well aerated.",
      "Strain into the prepared shot glass.",
      "Shoot in one swift gulp."
    ],
    tags: ["shot", "fireball", "baileys", "cinnamon", "cream", "party", "dessert"]
  },
  {
    id: "fireball-old-fashioned",
    name: "Fireball Old Fashioned",
    otherNames: "Spiced Cinnamon Old Fashioned",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Rocks / Old Fashioned",
    alcoholLevel: "High (~29% ABV)",
    alcoholScore: 4,
    tasteProfile: "Toasted Oak, Fiery Sweet Cinnamon Bark & Rich Bitters",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it very cold and let each slow sip open up.",
    difficulty: 2,
    popularity: 9.3,
    proTip: "The official signature craft cocktail from Fireball Whisky. Splitting the base between robust bourbon (Jim Beam Black) and Fireball dials back the intense sugar while infusing authentic red-hot cinnamon heat into the classic Old Fashioned framework.",
    ingredients: [
      {
        amountOz: "1 oz",
        amountMl: "30 ml",
        item: "Jim Beam Black Extra-Aged Bourbon",
        substitute: "Jack Daniel's Bonded Rye",
        inventoryId: "jim-beam-black",
        ingredientGroup: "bourbon"
      },
      {
        amountOz: "1 oz",
        amountMl: "30 ml",
        item: "Fireball Cinnamon Whisky",
        substitute: "Cinnamon whiskey liqueur",
        inventoryId: "fireball",
        ingredientGroup: "fireball"
      },
      {
        amountOz: "0.25 oz",
        amountMl: "7.5 ml",
        item: "Simple Syrup",
        substitute: "Sugar cube or demerara syrup",
        inventoryId: "simple-syrup",
        ingredientGroup: "simple-syrup"
      },
      {
        amountOz: "2 dashes",
        amountMl: "2 dashes",
        item: "Angostura Bitters",
        substitute: "Aromatic cocktail bitters",
        inventoryId: "angostura-bitters"
      },
      {
        amountOz: "Garnish",
        amountMl: "Garnish",
        item: "Expressed Orange Peel",
        substitute: "Orange twist",
        inventoryId: "fresh-oranges"
      }
    ],
    instructions: [
      "Add simple syrup, Angostura bitters, Fireball cinnamon whisky, and bourbon into a rocks glass.",
      "Add a large ice cube or fresh ice.",
      "Stir gently with a bar spoon for 20 to 30 seconds to chill and properly dilute.",
      "Express the aromatic oils of a fresh orange peel over the glass and drop it in."
    ],
    tags: ["whiskey", "bourbon", "fireball", "cinnamon", "old-fashioned", "classic-riff"]
  },

  // =========================================================================
  // CASA BLANCA FEATURED COCKTAIL
  // =========================================================================
  {
    id: "casa-blanca-1945",
    name: "Casa Blanca (1945 Classic)",
    otherNames: "Casa Blanca Rum Cocktail, Casablanca",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Coupe / Martini",
    alcoholLevel: "Medium-High (~24% ABV)",
    alcoholScore: 4,
    tasteProfile: "Citrus, Maraschino Cherry, Orange & Aged Rum",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it well chilled and enjoy it before it warms.",
    difficulty: 2,
    popularity: 9.1,
    proTip: "Mount Gay Black Barrel gives this mid-century rum cocktail a richer Barbados character. Keep the lime fresh and the maraschino dry to preserve its balance.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Mount Gay Barbados Rum Black Barrel Double Cask Blend", substitute: "Bacardi Superior White Rum for a lighter classic style", inventoryId: "mount-gay-black-barrel", ingredientGroup: "casa-blanca-rum" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Luxardo Maraschino Liqueur", substitute: "Peter Heering Cherry Liqueur, sweeter and fruitier", inventoryId: "maraschino-liqueur" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Cointreau", substitute: "Grand Marnier or Lumina Triple Sec", inventoryId: "cointreau" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-limes" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Maraschino Cherry & Orange Twist", substitute: "Orange peel", inventoryId: "maraschino-cherries" }
    ],
    instructions: [
      "Chill a coupe or martini glass.",
      "Shake Mount Gay rum, maraschino liqueur, Cointreau, and fresh lime juice with ice.",
      "Double strain into the chilled glass.",
      "Garnish with a maraschino cherry and expressed orange twist."
    ],
    tags: ["rum", "mount-gay", "casa-blanca", "casablanca", "1945", "maraschino", "classic"]
  },

  // =========================================================================
  // FRANGELICO FEATURED COCKTAILS
  // =========================================================================
  {
    id: "nutty-irishman",
    name: "Nutty Irishman",
    otherNames: "Frangelico Irish Cream Cocktail",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Rocks / Lowball",
    alcoholLevel: "Medium (~14% ABV)",
    alcoholScore: 3,
    tasteProfile: "Hazelnut, Irish Cream, Coffee & Vanilla",
    bestMoment: "Best for after dinner or alongside a small dessert, when you’re in an indulgent and unhurried mood. Serve it cold in the suggested glass and sip slowly, like a liquid dessert.",
    difficulty: 2,
    popularity: 9.2,
    proTip: "Serve it over one large cube for a short after-dinner drink, or warm the cream gently for a dessert-style winter version.",
    ingredients: [
      { amountOz: "1 oz", amountMl: "30 ml", item: "Frangelico Hazelnut Liqueur", substitute: "Disaronno Amaretto", inventoryId: "frangelico" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Baileys Irish Cream", substitute: "Heavy cream plus simple syrup", inventoryId: "baileys-irish-cream" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Espresso", substitute: "Strong cold brew concentrate", inventoryId: "fresh-espresso" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Coffee Beans & Grated Nutmeg", substitute: "Cocoa powder", inventoryId: "coffee-beans" }
    ],
    instructions: [
      "Add Frangelico, Baileys, and fresh espresso to a shaker with ice.",
      "Shake briefly until chilled and silky.",
      "Strain over one large cube in a rocks glass.",
      "Garnish with coffee beans and a light grate of nutmeg."
    ],
    tags: ["frangelico", "hazelnut", "irish-cream", "coffee", "dessert", "after-dinner"]
  },
  {
    id: "frangelico-espresso-martini",
    name: "Frangelico Espresso Martini",
    otherNames: "Hazelnut Espresso Martini",
    category: "Cocktail",
    baseSpirit: "Vodka",
    glassware: "Coupe / Martini",
    alcoholLevel: "Medium-High (~22% ABV)",
    alcoholScore: 4,
    tasteProfile: "Espresso, Toasted Hazelnut, Vanilla & Cocoa",
    bestMoment: "Best for an evening catch-up or a relaxed pause between plans, when you’re in an easygoing and conversational mood. Serve it freshly shaken and chilled.",
    difficulty: 3,
    popularity: 9.4,
    proTip: "Shake hard with fresh espresso to build the signature crema. Frangelico adds hazelnut depth without needing extra syrup.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Absolut Vodka Original Blue", substitute: "Smirnoff Red Vodka", inventoryId: "absolut-blue", ingredientGroup: "neutral-vodka" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Frangelico Hazelnut Liqueur", substitute: "Disaronno Amaretto", inventoryId: "frangelico" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Espresso", substitute: "Strong cold brew concentrate", inventoryId: "fresh-espresso" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Kahlúa Coffee Liqueur", substitute: "Walcher Premium Coffee Liqueur", inventoryId: "kahlua" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Three Coffee Beans", substitute: "Cocoa powder dusting", inventoryId: "coffee-beans" }
    ],
    instructions: [
      "Add vodka, Frangelico, fresh espresso, and Kahlúa to a shaker with ice.",
      "Shake hard for 12 to 15 seconds to create a thick crema.",
      "Double strain into a chilled coupe or martini glass.",
      "Float three coffee beans on the crema."
    ],
    tags: ["frangelico", "hazelnut", "espresso-martini", "vodka", "coffee"]
  },
  {
    id: "frangelico-brandy-alexander",
    name: "Frangelico Brandy Alexander",
    otherNames: "Hazelnut Alexander",
    category: "Cocktail",
    baseSpirit: "Brandy",
    glassware: "Coupe",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Hazelnut, Brandy, Chocolate & Cream",
    bestMoment: "Best for after dinner or alongside a small dessert, when you’re in an indulgent and unhurried mood. Serve it cold in the suggested glass and sip slowly, like a liquid dessert.",
    difficulty: 2,
    popularity: 9.0,
    proTip: "The classic Alexander is built from equal parts spirit, cacao, and cream; Frangelico replaces the cacao liqueur for a toasted hazelnut finish.",
    ingredients: [
      { amountOz: "1 oz", amountMl: "30 ml", item: "Otard XO Gold Cognac", substitute: "Hennessy VSOP Cognac", inventoryId: "otard-xo-gold-cognac", ingredientGroup: "brandy-cognac", preferNonPremium: true },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Frangelico Hazelnut Liqueur", substitute: "Disaronno Amaretto", inventoryId: "frangelico" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Heavy Whipping Cream", substitute: "Baileys Irish Cream for a sweeter variation", inventoryId: "whipping-heavy-cream" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Freshly Grated Nutmeg", substitute: "Cocoa powder", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Add cognac, Frangelico, and heavy cream to a shaker with ice.",
      "Shake until thoroughly chilled and lightly aerated.",
      "Double strain into a chilled coupe.",
      "Finish with freshly grated nutmeg."
    ],
    tags: ["frangelico", "hazelnut", "brandy", "cream", "dessert", "after-dinner"]
  },

  // =========================================================================
  // MOUNT GAY FEATURED COCKTAILS
  // =========================================================================
  {
    id: "barbados-rum-punch",
    name: "Barbados Rum Punch",
    otherNames: "Mount Gay Rum Punch, One of Sour Two of Sweet",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Highball / Collins",
    alcoholLevel: "Medium (~16% ABV)",
    alcoholScore: 3,
    tasteProfile: "Citrus, Tropical Fruit, Grenadine & Aged Rum",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 2,
    popularity: 9.3,
    proTip: "Use the classic island balance: one of sour, two of sweet, three of strong, and four of weak. Mount Gay adds a dry oak and vanilla backbone.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Myers's Original Dark Rum", substitute: "Mount Gay Barbados Rum Black Barrel Double Cask Blend", inventoryId: "myers-dark-rum", ingredientGroup: "dark-rum", preferNonPremium: true },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lime Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-limes" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Premium Simple Syrup", substitute: "Pomegranate Grenadine", inventoryId: "simple-syrup" },
      { amountOz: "2 oz", amountMl: "60 ml", item: "Fresh Orange Juice", substitute: "Orange juice", inventoryId: "orange-juice" },
      { amountOz: "2 oz", amountMl: "60 ml", item: "Chang Soda Water", substitute: "Club soda", inventoryId: "chang-soda-water" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Orange Slice & Nutmeg", substitute: "Orange wheel", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Fill a highball glass with ice.",
      "Add Mount Gay rum, fresh lime juice, simple syrup, and orange juice.",
      "Top with Chang Soda Water and stir gently.",
      "Garnish with an orange slice and a light grate of nutmeg."
    ],
    tags: ["rum", "mount-gay", "barbados", "punch", "citrus", "tropical"]
  },
  {
    id: "mount-gay-rum-sour",
    name: "Mount Gay Rum Sour",
    otherNames: "Barbados Rum Sour",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Coupe or Rocks",
    alcoholLevel: "Medium-High (~22% ABV)",
    alcoholScore: 4,
    tasteProfile: "Bright Lime, Oak, Vanilla & Balanced Sweetness",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it as directed and take small, deliberate sips.",
    difficulty: 3,
    popularity: 9.1,
    proTip: "A short shake keeps the aged rum at the center. Add egg white for a silky texture when you want a richer sour.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Mount Gay Barbados Rum Black Barrel Double Cask Blend", substitute: "Myers's Original Dark Rum", inventoryId: "mount-gay-black-barrel", ingredientGroup: "dark-rum" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lime Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-limes" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Premium Simple Syrup", substitute: "Honey syrup", inventoryId: "simple-syrup" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Egg White (Optional)", substitute: "Aquafaba or omit", inventoryId: "egg-white" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Lime Wheel", substitute: "Fresh orange peel", inventoryId: "fresh-limes" }
    ],
    instructions: [
      "Add Mount Gay rum, lime juice, simple syrup, and egg white to a shaker.",
      "Dry shake without ice, then add ice and shake again until chilled.",
      "Double strain into a coupe, or strain over fresh ice in a rocks glass.",
      "Garnish with a fresh lime wheel."
    ],
    tags: ["rum", "mount-gay", "barbados", "sour", "lime", "aged-rum"]
  },

  // =========================================================================
  // MOCKTAILS (1 - 20)
  // =========================================================================
  {
    id: "virgin-mojito",
    name: "Virgin Mojito (Nojito)",
    otherNames: "Mint Lime Cooler",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Highball / Collins",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Fresh Mint, Tart Lime, Sweet Cane & Sparkling Fizz",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in an easygoing and inclusive mood. Serve it immediately while cold and lively.",
    difficulty: 4,
    popularity: 9.9,
    proTip: "Use crushed ice! The high surface area of crushed ice chills the mint and lime instantly while keeping the Chang Soda Water intensely fizzy.",
    ingredients: [
      { amountOz: "10-12 leaves", amountMl: "10-12 leaves", item: "Fresh Spearmint Leaves", substitute: "Fresh mint sprigs", inventoryId: "fresh-mint" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Lime Juice", substitute: "Whole lime cut into wedges", inventoryId: "fresh-limes" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Simple Syrup (or Demerara syrup)", substitute: "Agave syrup or brown sugar", inventoryId: "simple-syrup" },
      { amountOz: "Top up", amountMl: "Top up", item: "Chang Soda Water", substitute: "Club soda or sparkling water", inventoryId: "chang-soda-water" }
    ],
    instructions: [
      "Gently press mint leaves, simple syrup, and lime juice in the bottom of a highball glass with a muddler.",
      "Fill the glass with crushed ice to the brim.",
      "Top with ice-cold Chang Soda Water.",
      "Stir gently from the bottom up to lift the mint through the ice.",
      "Garnish with a slapped mint bouquet and a lime wheel."
    ],
    tags: ["mocktail", "mint", "lime", "summer", "refreshing", "zero-proof"]
  },
  {
    id: "shirley-temple",
    name: "Shirley Temple",
    otherNames: "Hollywood Classic Mocktail",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Highball",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Bubbly Ginger, Sweet Pomegranate & Cherry",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in an easygoing and inclusive mood. Pour over fresh ice and enjoy it while its fresh flavors are at their brightest.",
    difficulty: 2,
    popularity: 9.9,
    proTip: "Created at Chasen's in Beverly Hills for child actress Shirley Temple. Use real Pomegranate Grenadine rather than artificial red syrup for authentic tart flavor.",
    ingredients: [
      { amountOz: "4 oz", amountMl: "120 ml", item: "Schweppes Ginger Ale Soda", substitute: "Lemon-lime soda (Sprite)", inventoryId: "schweppes-ginger-ale" },
      { amountOz: "2 oz", amountMl: "60 ml", item: "Lemon-Lime Soda (Sprite)", substitute: "Chang Soda Water for lower sweetness", inventoryId: "lemon-lime-soda" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Pomegranate Grenadine", substitute: "Raspberry Rhapsody syrup", inventoryId: "pomegranate-grenadine" },
      { amountOz: "2 whole", amountMl: "2 whole", item: "Maraschino Cherries", substitute: "Luxardo cherries", inventoryId: "maraschino-cherries" }
    ],
    instructions: [
      "Fill a tall highball glass with ice cubes.",
      "Pour in Schweppes Ginger Ale and lemon-lime soda.",
      "Slowly drizzle Pomegranate Grenadine over the top and let it cascade down.",
      "Drop in two maraschino cherries.",
      "Stir gently before sipping."
    ],
    tags: ["mocktail", "ginger-ale", "grenadine", "classic", "kid-friendly", "nostalgic"]
  },
  {
    id: "virgin-mary",
    name: "Virgin Mary",
    otherNames: "Bloody Shame",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Highball",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Savory Tomato, Piquant Tabasco, Umami & Celery Salt",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in a bright and sociable mood. Pour over fresh ice and enjoy it while its fresh flavors are at their brightest.",
    difficulty: 3,
    popularity: 9.3,
    proTip: "Without vodka to dilute, the rich tomato seasoning shines even brighter. Add a barspoon of pickle juice or olive brine for incredible savory depth.",
    ingredients: [
      { amountOz: "5 oz", amountMl: "150 ml", item: "Tomato Juice (Seasoned)", substitute: "Clamato juice", inventoryId: "tomato-juice" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon", inventoryId: "fresh-lemons" },
      { amountOz: "3 dashes", amountMl: "3 dashes", item: "Worcestershire Sauce", substitute: "Soy sauce + balsamic vinegar", inventoryId: "worcestershire-sauce" },
      { amountOz: "3 drops", amountMl: "3 drops", item: "Tabasco Hot Sauce", substitute: "Sriracha hot sauce", inventoryId: "tabasco-sauce" },
      { amountOz: "Pinch", amountMl: "Pinch", item: "Celery Salt & Fresh Ground Pepper", substitute: "Kosher salt", inventoryId: "coarse-salt" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Crisp Celery Stalk & Lemon Wedge", substitute: "Pickled green beans", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Rim a highball glass with celery salt.",
      "Add ice to the glass.",
      "In a shaker tin with ice, roll tomato juice, lemon juice, Worcestershire, Tabasco, salt, and pepper.",
      "Strain into the prepared glass.",
      "Garnish with a leafy celery stalk, lemon wedge, and cocktail olives."
    ],
    tags: ["mocktail", "tomato", "savory", "brunch", "spicy"]
  },
  {
    id: "cinderella",
    name: "Cinderella Mocktail",
    otherNames: "The Fairy Tale Punch",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Highball / Hurricane",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Tropical Citrus Trio, Sweet Grenadine & Effervescence",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in an easygoing and inclusive mood. Pour over fresh ice and enjoy it while its fresh flavors are at their brightest.",
    difficulty: 2,
    popularity: 9.5,
    proTip: "Equal parts Orange Juice, Pineapple Juice, and Lemon Juice shaken hard, then topped with Schweppes Ginger Ale or Chang Soda Water.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Orange Juice", substitute: "Fresh orange juice", inventoryId: "orange-juice" },
      { amountOz: "2 oz", amountMl: "60 ml", item: "Pineapple Juice", substitute: "Fresh pineapple juice", inventoryId: "pineapple-juice" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Lemon Juice", substitute: "Fresh lime juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Pomegranate Grenadine", substitute: "Raspberry Rhapsody syrup", inventoryId: "pomegranate-grenadine" },
      { amountOz: "Top up", amountMl: "Top up", item: "Schweppes Ginger Ale Soda", substitute: "Chang Soda Water", inventoryId: "schweppes-ginger-ale" }
    ],
    instructions: [
      "In a shaker filled with ice, shake orange juice, pineapple juice, lemon juice, and grenadine for 10 seconds.",
      "Strain into a tall glass over fresh ice.",
      "Top with bubbly Schweppes Ginger Ale.",
      "Garnish with an orange wheel and pineapple wedge."
    ],
    tags: ["mocktail", "citrus", "tropical", "pineapple", "fruity"]
  },
  {
    id: "virgin-pina-colada",
    name: "Virgin Piña Colada (Nada Colada)",
    otherNames: "Island Coconut Dream",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Hurricane / Tiki Mug",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Luscious Sweet Coconut, Tropical Pineapple & Lime",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in an easygoing and inclusive mood. Serve it immediately while cold and lively.",
    difficulty: 3,
    popularity: 9.8,
    proTip: "A squeeze of fresh lime juice is essential! The citrus acidity cuts through the heavy sweetness of coconut cream, elevating it to resort quality.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Coconut Cream (Cream of Coconut)", substitute: "Thick coconut milk + simple syrup", inventoryId: "coconut-cream" },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Pineapple Juice", substitute: "Fresh pineapple juice", inventoryId: "pineapple-juice" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh lime", inventoryId: "fresh-limes" },
      { amountOz: "1 cup", amountMl: "1 cup", item: "Crushed Ice", substitute: "Ice cubes", inventoryId: "ice" }
    ],
    instructions: [
      "Combine coconut cream, pineapple juice, lime juice, and crushed ice in a blender.",
      "Blend on high speed until frosty and velvety smooth.",
      "Pour into a chilled hurricane glass.",
      "Garnish with a fresh pineapple slice, maraschino cherry, and cocktail umbrella."
    ],
    tags: ["mocktail", "coconut", "pineapple", "frozen", "tropical", "resort", "in-stock"]
  },
  {
    id: "virgin-strawberry-daiquiri",
    name: "Virgin Strawberry Daiquiri",
    otherNames: "Frosty Berry Slush",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Hurricane Glass",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Sweet Strawberries, Tart Lime & Frosty Refreshment",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in an easygoing and inclusive mood. Serve it immediately while cold and lively.",
    difficulty: 3,
    popularity: 9.7,
    proTip: "Use frozen strawberries rather than extra ice cubes. That way your daiquiri stays intensely strawberry-packed and doesn't get watered down.",
    ingredients: [
      { amountOz: "1 cup", amountMl: "1 cup", item: "Fresh or Frozen Strawberries", substitute: "Fresh ripe strawberries", inventoryId: "fresh-strawberries" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Lime Juice", substitute: "Fresh lime", inventoryId: "fresh-limes" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Simple Syrup", substitute: "Agave or honey syrup", inventoryId: "simple-syrup" },
      { amountOz: "0.5 cup", amountMl: "0.5 cup", item: "Crushed Ice", substitute: "Ice cubes", inventoryId: "ice" }
    ],
    instructions: [
      "Place strawberries, lime juice, simple syrup, and crushed ice into a blender.",
      "Blend until smooth, thick, and slushy.",
      "Pour into a chilled hurricane glass.",
      "Garnish with a fresh strawberry slotted onto the rim and a lime wheel."
    ],
    tags: ["mocktail", "strawberry", "frozen", "summer", "berry"]
  },
  {
    id: "sunset-sparkler",
    name: "Sunset Sparkler",
    otherNames: "Golden Hour Fizz",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Highball",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Citrus Orange, Tart Cranberry, Pomegranate & Fizz",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in an easygoing and inclusive mood. Pour over fresh ice and enjoy it while its fresh flavors are at their brightest.",
    difficulty: 1,
    popularity: 9.6,
    proTip: "Layer carefully for gorgeous sunset photography! Pour grenadine first, then orange juice over ice, and float cranberry and Chang Soda Water on top.",
    ingredients: [
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Pomegranate Grenadine", substitute: "Raspberry Rhapsody syrup", inventoryId: "pomegranate-grenadine" },
      { amountOz: "3 oz", amountMl: "90 ml", item: "Orange Juice", substitute: "Fresh orange juice", inventoryId: "orange-juice" },
      { amountOz: "2 oz", amountMl: "60 ml", item: "Cranberry Juice", substitute: "Tart cranberry juice", inventoryId: "cranberry-juice" },
      { amountOz: "Top up", amountMl: "Top up", item: "Chang Soda Water", substitute: "Club soda", inventoryId: "chang-soda-water" }
    ],
    instructions: [
      "Drizzle Pomegranate Grenadine into the bottom of a highball glass.",
      "Carefully fill the glass with ice cubes.",
      "Gently pour orange juice down the inside wall.",
      "Top with cranberry juice and a splash of Chang Soda Water.",
      "Garnish with an orange wheel."
    ],
    tags: ["mocktail", "layered", "visual", "sunset", "orange", "cranberry"]
  },
  {
    id: "faux-mopolitan",
    name: "Faux-mopolitan",
    otherNames: "Virgin Cosmo",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Coupe / Martini",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Tart Cranberry, Tangy Lime, Sweet Orange & Elegant",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in an easygoing and inclusive mood. Pour over fresh ice and enjoy it while its fresh flavors are at their brightest.",
    difficulty: 2,
    popularity: 9.5,
    proTip: "To mimic the orange triple sec liqueur (Cointreau), use a dash of orange blossom water or fresh orange juice shaken with a flamed orange peel.",
    ingredients: [
      { amountOz: "3 oz", amountMl: "90 ml", item: "Cranberry Juice", substitute: "Tart unsweetened cranberry juice", inventoryId: "cranberry-juice" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Orange Juice", substitute: "Mandarina / blood orange juice", inventoryId: "orange-juice" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lime Juice", substitute: "Fresh lime", inventoryId: "fresh-limes" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Simple Syrup", substitute: "Agave nectar", inventoryId: "simple-syrup" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Flamed Orange Peel Twist", substitute: "Lime wheel", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Chill a martini glass.",
      "Add cranberry juice, orange juice, lime juice, and simple syrup to a shaker with ice.",
      "Shake with energy for 12 seconds.",
      "Fine strain into the chilled glass.",
      "Express orange peel oils over the surface."
    ],
    tags: ["mocktail", "cosmo", "cranberry", "citrus", "elegant"]
  },
  {
    id: "virgin-apple-martini",
    name: "Virgin Apple Martini",
    otherNames: "Appletini Zero",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Martini / Coupe",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Crisp Green Apple, Tart Lemon, Sweet & Refreshing",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in an easygoing and inclusive mood. Pour over fresh ice and enjoy it while its fresh flavors are at their brightest.",
    difficulty: 2,
    popularity: 9.4,
    proTip: "Cloudy fresh apple cider or Granny Smith apple juice gives rich body and tart orchard crunch without needing alcohol.",
    ingredients: [
      { amountOz: "3 oz", amountMl: "90 ml", item: "Apple Juice / Fresh Apple Cider", substitute: "Granny Smith fresh pressed apple juice", inventoryId: "apple-juice" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lime juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Simple Syrup", substitute: "Honey syrup", inventoryId: "simple-syrup" },
      { amountOz: "Top up", amountMl: "Top up", item: "Chang Soda Water", substitute: "Club soda", inventoryId: "chang-soda-water" }
    ],
    instructions: [
      "Chill a martini glass.",
      "Shake apple juice, lemon juice, and simple syrup in a shaker with ice.",
      "Strain into the chilled glass.",
      "Top with a splash of Chang Soda Water for subtle sparkle.",
      "Garnish with a fan of 3 thin green apple slices."
    ],
    tags: ["mocktail", "apple", "martini", "crisp", "orchard"]
  },
  {
    id: "virgin-mai-tai",
    name: "Virgin Mai Tai",
    otherNames: "Tiki Dream Zero",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Double Rocks / Tiki Mug",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Almond Orgeat, Tart Lime, Orange & Pineapple Foam",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in an easygoing and inclusive mood. Serve it immediately while cold and lively.",
    difficulty: 3,
    popularity: 9.6,
    proTip: "The secret to an authentic virgin Mai Tai is the Orgeat almond syrup. Paired with lime and orange juice, it delivers true tiki complexity.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Pineapple Juice", substitute: "Fresh pineapple juice", inventoryId: "pineapple-juice" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Orange Juice", substitute: "Fresh orange juice", inventoryId: "orange-juice" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lime Juice", substitute: "Fresh lime juice", inventoryId: "fresh-limes" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Orgeat Syrup (Almond)", substitute: "Almond extract + simple syrup", inventoryId: "orgeat-syrup" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Pomegranate Grenadine", substitute: "Raspberry Rhapsody syrup", inventoryId: "pomegranate-grenadine" }
    ],
    instructions: [
      "Add pineapple juice, orange juice, lime juice, and orgeat to a shaker with ice.",
      "Shake vigorously for 12 seconds to build a dense froth.",
      "Strain into a rocks glass packed with crushed ice.",
      "Drizzle grenadine over the top.",
      "Garnish with a slapped mint bouquet and a lime wheel."
    ],
    tags: ["mocktail", "tiki", "orgeat", "pineapple", "tropical"]
  },
  {
    id: "coconut-lime-mocktail",
    name: "Coconut Lime Mocktail",
    otherNames: "Brazilian Limonada",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Highball / Rocks",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Creamy Coconut, Zesty Lime & Hydrating Sweetness",
    bestMoment: "Best for an after-dinner treat or a relaxed alcohol-free nightcap, when you’re in an easygoing and inclusive mood. Pour over fresh ice and enjoy it while its fresh flavors are at their brightest.",
    difficulty: 2,
    popularity: 9.7,
    proTip: "Shaking creamy coconut milk or coconut cream with pure coconut water and fresh lime gives a velvety, thirst-quenching Caribbean cooler.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Coconut Cream", substitute: "Full-fat coconut milk", inventoryId: "coconut-cream" },
      { amountOz: "3 oz", amountMl: "90 ml", item: "Pure Coconut Water", substitute: "Chang Soda Water", inventoryId: "coconut-water" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Lime Juice", substitute: "Fresh lime", inventoryId: "fresh-limes" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Simple Syrup", substitute: "Agave nectar", inventoryId: "simple-syrup" }
    ],
    instructions: [
      "Combine coconut cream, coconut water, lime juice, and simple syrup in a shaker with ice.",
      "Shake vigorously for 15 seconds.",
      "Strain over fresh ice in a rocks glass or highball.",
      "Garnish with a lime wheel and toasted coconut flakes on the rim."
    ],
    tags: ["mocktail", "coconut", "lime", "tropical", "creamy"]
  },
  {
    id: "mango-mule",
    name: "Mango Mule",
    otherNames: "Tropical Buck Mocktail",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Copper Mug / Highball",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Lush Mango, Spicy Ginger, Tart Lime & Crisp Fizz",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in a bright and sociable mood. Serve it immediately while cold and lively.",
    difficulty: 3,
    popularity: 9.7,
    proTip: "Muddle a couple slices of cucumber with the mango puree before topping with ginger beer for an unexpected crisp, cooling twist.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Mango Puree / Juice", substitute: "Fresh mango blended with touch of water", inventoryId: "mango-juice" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lime Juice", substitute: "Fresh lime", inventoryId: "fresh-limes" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Simple Syrup", substitute: "Agave syrup", inventoryId: "simple-syrup" },
      { amountOz: "Top up", amountMl: "Top up", item: "Ginger Beer (or Schweppes Ginger Ale)", substitute: "Schweppes Ginger Ale Soda", inventoryId: "ginger-beer" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Mint Sprig & Lime Wheel", substitute: "Cucumber slice", inventoryId: "fresh-mint" }
    ],
    instructions: [
      "Fill a copper mug or highball glass with crushed ice.",
      "Add mango puree, fresh lime juice, and simple syrup.",
      "Top with spicy ginger beer (or Schweppes ginger ale).",
      "Stir gently with a bar spoon.",
      "Garnish with a lime wheel and a fresh sprig of mint."
    ],
    tags: ["mocktail", "mango", "ginger", "mule", "tropical"]
  },
  {
    id: "cucumber-mint-cooler",
    name: "Cucumber Mint Cooler",
    otherNames: "Spa Day Refresher",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Highball / Collins",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Ultra-Refreshing, Crisp Cucumber, Cool Mint & Bubbly",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in an easygoing and inclusive mood. Pour over fresh ice and enjoy it while its fresh flavors are at their brightest.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "Muddle thin cucumber ribbons and fresh mint gently. Use Chang Soda Water for high carbonation that lifts the herbal aromas with every sip.",
    ingredients: [
      { amountOz: "4-5 slices", amountMl: "4-5 slices", item: "Fresh Cucumber", substitute: "English cucumber ribbons", inventoryId: "fresh-cucumber" },
      { amountOz: "8-10 leaves", amountMl: "8-10 leaves", item: "Fresh Spearmint", substitute: "Fresh mint sprigs", inventoryId: "fresh-mint" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lime Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-limes" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Simple Syrup", substitute: "Agave syrup", inventoryId: "simple-syrup" },
      { amountOz: "Top up", amountMl: "Top up", item: "Chang Soda Water", substitute: "Tonic water for a bitter twist", inventoryId: "chang-soda-water" }
    ],
    instructions: [
      "In a tall highball glass, gently press cucumber slices and mint leaves with simple syrup and lime juice.",
      "Fill the glass with ice cubes.",
      "Top with ice-cold Chang Soda Water.",
      "Stir gently to distribute the cucumber and mint.",
      "Garnish with a long cucumber ribbon pressed against the inside glass wall."
    ],
    tags: ["mocktail", "cucumber", "mint", "spa", "ultra-refreshing"]
  },
  {
    id: "virgin-gin-tonic",
    name: "Virgin Gin & Tonic",
    otherNames: "Botanical Zero G&T",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Copa Glass / Highball",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Bitter Quinine, Botanical Juniper, Citrus & Rosemary",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in an easygoing and inclusive mood. Pour over fresh ice and enjoy it while its fresh flavors are at their brightest.",
    difficulty: 2,
    popularity: 9.3,
    proTip: "Bruise juniper berries and a sprig of fresh rosemary directly into premium tonic water. The botanicals infuse instantly with zero alcohol.",
    ingredients: [
      { amountOz: "5 oz", amountMl: "150 ml", item: "Tonic Water", substitute: "Chilled premium tonic", inventoryId: "tonic-water", ingredientGroup: "tonic-water"  },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-limes" },
      { amountOz: "1 sprig", amountMl: "1 sprig", item: "Fresh Rosemary", substitute: "Fresh thyme or juniper berries", inventoryId: "fresh-rosemary" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Lime Wheel & Juniper Berries", substitute: "Grapefruit peel", inventoryId: "fresh-limes" }
    ],
    instructions: [
      "Fill a large copa wine glass or highball glass with dense ice.",
      "Clap a sprig of rosemary between your palms and place it in the glass.",
      "Add fresh lime juice.",
      "Slowly pour tonic water down a bar spoon to preserve maximum effervescence.",
      "Stir once gently and garnish with a lime wheel."
    ],
    tags: ["mocktail", "tonic", "botanical", "gin-and-tonic", "herbal"]
  },
  {
    id: "rosemary-grapefruit-spritzer",
    name: "Rosemary Grapefruit Spritzer",
    otherNames: "Herbal Pink Spritz",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Highball / Wine Glass",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Tart Pink Grapefruit, Woody Rosemary, Sweet Agave & Fizz",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in an easygoing and inclusive mood. Pour over fresh ice and enjoy it while its fresh flavors are at their brightest.",
    difficulty: 2,
    popularity: 9.5,
    proTip: "Torching the rosemary sprig with a lighter for 2 seconds before inserting it as garnish releases a campfire pine fragrance that transforms the drink.",
    ingredients: [
      { amountOz: "3 oz", amountMl: "90 ml", item: "Pink Grapefruit Juice", substitute: "Fresh squeezed pink grapefruit", inventoryId: "grapefruit-juice" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh lime", inventoryId: "fresh-limes" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Agave Syrup (or Simple Syrup)", substitute: "Rosemary-infused simple syrup", inventoryId: "agave-syrup" },
      { amountOz: "Top up", amountMl: "Top up", item: "Chang Soda Water", substitute: "Club soda", inventoryId: "chang-soda-water" },
      { amountOz: "1 sprig", amountMl: "1 sprig", item: "Fresh Rosemary Sprig", substitute: "Fresh mint sprig", inventoryId: "fresh-rosemary" }
    ],
    instructions: [
      "In a shaker, shake grapefruit juice, lime juice, and agave syrup with ice for 10 seconds.",
      "Strain into a tall glass filled with ice.",
      "Top with Chang Soda Water.",
      "Lightly toast the tip of a fresh rosemary sprig and place it into the drink beside a pink grapefruit slice."
    ],
    tags: ["mocktail", "grapefruit", "rosemary", "spritz", "sophisticated"]
  },
  {
    id: "spiced-apple-cider",
    name: "Spiced Apple Cider (Iced or Warm)",
    otherNames: "Autumn Orchard Harvest",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Mug or Rocks Glass",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Baking Spices, Cinnamon, Sweet Apple & Orange Zest",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in an easygoing and inclusive mood. Pour over fresh ice and enjoy it while its fresh flavors are at their brightest.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "Can be served cold over ice with a splash of ginger ale, or heated gently in a mug with a cinnamon stick and clove studs for cold evenings.",
    ingredients: [
      { amountOz: "5 oz", amountMl: "150 ml", item: "Apple Juice / Sweet Apple Cider", substitute: "Fresh cloudy apple cider", inventoryId: "apple-juice" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lemon Juice", substitute: "Fresh orange juice", inventoryId: "fresh-lemons" },
      { amountOz: "1 stick", amountMl: "1 stick", item: "Cinnamon Stick", substitute: "Pinch ground cinnamon", inventoryId: "granulated-sugar" },
      { amountOz: "Splash", amountMl: "Splash", item: "Schweppes Ginger Ale (if iced)", substitute: "Chang Soda Water", inventoryId: "schweppes-ginger-ale" }
    ],
    instructions: [
      "For Iced: Shake apple cider and lemon juice with ice. Strain into a rocks glass over ice, top with ginger ale, and stir with a cinnamon stick.",
      "For Warm: Heat apple cider in a saucepan with a cinnamon stick and orange peel for 3 minutes; pour into a warm mug.",
      "Garnish with a dehydrated apple wheel and a star anise."
    ],
    tags: ["mocktail", "apple", "cinnamon", "autumn", "warm-or-iced"]
  },
  {
    id: "virgin-moscow-mule",
    name: "Virgin Moscow Mule",
    otherNames: "Ginger Lime Fizz",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Copper Mug / Highball",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Zesty Lime, Fiery Ginger, Mint & Frosty Cold",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in an easygoing and inclusive mood. Serve it immediately while cold and lively.",
    difficulty: 3,
    popularity: 9.7,
    proTip: "Use a spicy fermented ginger beer rather than mild ginger ale to get that signature ginger bite that mimics the proof of alcohol.",
    ingredients: [
      { amountOz: "5 oz", amountMl: "150 ml", item: "Spicy Ginger Beer", substitute: "Schweppes Ginger Ale Soda", inventoryId: "ginger-beer" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Lime Juice", substitute: "Fresh lime juice", inventoryId: "fresh-limes" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Simple Syrup", substitute: "Agave nectar", inventoryId: "simple-syrup" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Mint Sprig & Lime Wheel", substitute: "Candied ginger", inventoryId: "fresh-mint" }
    ],
    instructions: [
      "Fill a copper mug or highball glass with crushed ice.",
      "Add fresh lime juice and simple syrup.",
      "Top with spicy ginger beer.",
      "Stir gently with a bar spoon.",
      "Garnish generously with a slapped mint sprig and lime wheel."
    ],
    tags: ["mocktail", "ginger", "lime", "mule", "refreshing", "copper-mug"]
  },
  {
    id: "pomegranate-ginger-spritz",
    name: "Pomegranate Ginger Spritz",
    otherNames: "Ruby Ginger Sparkler",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Wine Glass / Highball",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Tart Ruby Pomegranate, Spicy Ginger & Effervescent",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in a bright and sociable mood. Pour over fresh ice and enjoy it while its fresh flavors are at their brightest.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "Your stocked Pomegranate Grenadine and Schweppes Ginger Ale are built for this! Mix with fresh lime juice for an effortless 60-second mocktail.",
    ingredients: [
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Pomegranate Grenadine", substitute: "Raspberry Rhapsody syrup", inventoryId: "pomegranate-grenadine" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lime Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-limes" },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Schweppes Ginger Ale Soda", substitute: "Chang Soda Water", inventoryId: "schweppes-ginger-ale" },
      { amountOz: "Top up", amountMl: "Top up", item: "Chang Soda Water", substitute: "Extra ginger ale", inventoryId: "chang-soda-water" }
    ],
    instructions: [
      "Fill a wine glass or highball glass with ice.",
      "Add Pomegranate Grenadine and fresh lime juice.",
      "Pour in Schweppes Ginger Ale and top with Chang Soda Water.",
      "Stir gently to create a sparkling crimson color.",
      "Garnish with a lime wheel and fresh pomegranate arils or mint."
    ],
    tags: ["mocktail", "pomegranate", "ginger-ale", "bubbly", "easy"]
  },
  {
    id: "lemon-berry-fizz",
    name: "Lemon-Berry Fizz",
    otherNames: "Raspberry Rhapsody Fizz",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Highball / Collins",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Sweet Ripe Raspberry, Sharp Lemon & High Carbonation",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in an easygoing and inclusive mood. Pour over fresh ice and enjoy it while its fresh flavors are at their brightest.",
    difficulty: 2,
    popularity: 9.7,
    proTip: "Highlighting your stocked Raspberry Rhapsody flavored syrup! Shaken with lemon juice and topped with super-fizzy Chang Soda Water, it beats any commercial soda.",
    ingredients: [
      { amountOz: "1 oz", amountMl: "30 ml", item: "Raspberry Rhapsody Flavored Syrup", substitute: "Pomegranate Grenadine", inventoryId: "raspberry-rhapsody" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Lemon Juice", substitute: "Fresh lime juice", inventoryId: "fresh-lemons" },
      { amountOz: "Top up", amountMl: "Top up", item: "Chang Soda Water", substitute: "Club soda or sparkling water", inventoryId: "chang-soda-water" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Lemon Wheel & Mint Sprig", substitute: "Fresh raspberries", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "In a cocktail shaker with ice, shake Raspberry Rhapsody syrup and fresh lemon juice for 10 seconds.",
      "Strain into a tall Collins glass filled with ice.",
      "Top with icy Chang Soda Water.",
      "Stir gently once from bottom to top.",
      "Garnish with a lemon wheel and a mint sprig."
    ],
    tags: ["mocktail", "raspberry", "lemon", "fizz", "chang-soda", "in-stock"]
  },
  {
    id: "safe-sex-on-the-beach",
    name: "Safe Sex on the Beach",
    otherNames: "Virgin Beach Cruiser",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Highball / Hurricane",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Sweet Peach Nectar, Fresh Orange & Tart Cranberry",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in an easygoing and inclusive mood. Pour over fresh ice and enjoy it while its fresh flavors are at their brightest.",
    difficulty: 3,
    popularity: 9.8,
    proTip: "Use peach nectar (or peach iced tea / peach puree) with orange and cranberry juice. All the flavor of the famous party drink with zero alcohol.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Peach Nectar / Puree (or Peach Tea)", substitute: "Apple juice + touch of simple syrup", inventoryId: "apple-juice" },
      { amountOz: "2 oz", amountMl: "60 ml", item: "Fresh Orange Juice", substitute: "Orange juice", inventoryId: "orange-juice" },
      { amountOz: "2 oz", amountMl: "60 ml", item: "Cranberry Juice", substitute: "Tart cranberry juice", inventoryId: "cranberry-juice" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Orange Slice & Cocktail Cherry", substitute: "Maraschino cherry", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Fill a hurricane or highball glass with ice.",
      "Pour in cranberry juice first.",
      "In a shaker with ice, shake peach nectar and orange juice.",
      "Slowly strain the peach-orange mix over the back of a spoon onto the cranberry layer.",
      "Garnish with an orange wheel and a maraschino cherry."
    ],
    tags: ["mocktail", "peach", "cranberry", "orange", "party", "summer"]
  },

  // =========================================================================
  // ADDITIONAL FAMOUS COCKTAILS, SHOTS & MOCKTAILS (Including 今夜不回家)
  // =========================================================================
  {
    id: "tonight-not-going-home",
    name: "Tonight Not Going Home (今夜不回家)",
    otherNames: "Jīn Yè Bù Huí Jiā, Chinese Knockout Flaming Cocktail",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Brandy Snifter / Rocks Glass",
    alcoholLevel: "Very High (~40% ABV)",
    alcoholScore: 5,
    tasteProfile: "Fiery, Potent, Orange Citrus, Oak & Molasses Warmth",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it as directed and take small, deliberate sips.",
    difficulty: 5,
    popularity: 9.9,
    proTip: "China and Taiwan's most famous nightlife challenge cocktail. Created by marrying equal parts high-proof Rum, Tequila, Whiskey, and an orange liqueur (Cointreau or Grand Marnier). In Chinese clubs, bartenders warm the snifter and ignite the vapors, sprinkling ground cinnamon from above to unleash a starry meteor shower of golden sparks. Always blow out the flame before drinking!",
    ingredients: [
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Goslings Black Seal 151 Overproof Rum", substitute: "Bacardi Superior White Rum, then Myers's Original Dark Rum", inventoryId: "goslings-black-seal-151", ingredientGroup: "tonight-rum" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Tequila", substitute: "100% blue agave blanco or reposado", inventoryId: "teremana-tequila", ingredientGroup: "tequila", preferNonPremium: true },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Jim Beam Black Aged Bourbon (or JD Bonded Rye)", substitute: "Jack Daniel's Bonded Rye or Johnnie Walker Black", inventoryId: "jim-beam-black", ingredientGroup: "tonight-whiskey" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Grand Marnier (or Cointreau)", substitute: "Cointreau or Lumina Triple Sec", inventoryId: "grand-marnier" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Ground Cinnamon (for spark flame) & Fresh Orange Peel", substitute: "Navel orange twist", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Pour Goslings 151 Rum, Teremana Tequila, Jack Daniel's Rye, and Grand Marnier into a heavy-walled brandy snifter or rocks glass.",
      "Swirl gently to marry the high-proof spirits.",
      "Optional Flaming Ritual: Use a long bar lighter to carefully warm the rim and ignite the surface vapors into a dancing blue flame.",
      "Sprinkle a pinch of ground cinnamon high above the flame to create crackling golden sparks (fireworks effect).",
      "Extinguish the flame immediately by covering with a coaster or shaker tin. Let the warmed snifter settle, then sip carefully with a fireproof straw."
    ],
    tools: ["Jigger or measuring cup", "Brandy snifter", "Long bar lighter", "Coaster or shaker tin", "Fireproof straw", "Peeler or channel knife"],
    tags: ["tonight-not-going-home", "jin-ye-bu-hui-jia", "flaming", "chinese-bar", "potent", "in-stock"]
  },
  {
    id: "tonight-not-going-home-shot",
    name: "Tonight Not Going Home Shot (今夜不回家子弹杯)",
    otherNames: "Jīn Yè Bù Huí Jiā Shooter",
    category: "Shot",
    baseSpirit: "Rum",
    glassware: "Shot Glass",
    alcoholLevel: "Very High (~42% ABV)",
    alcoholScore: 5,
    tasteProfile: "Intense Spirit Heat, Caramel Oak, Agave & Candied Orange",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 3,
    popularity: 9.8,
    proTip: "The high-potency shooter edition designed to be taken down in one breathless gulp. Using your stocked Bacardi Rum, Teremana Tequila, Jim Beam Bourbon, and Cointreau gives it maximum proof with a surprisingly smooth citrus finish.",
    ingredients: [
      { amountOz: "0.38 oz", amountMl: "11 ml", item: "Goslings Black Seal 151 Overproof Rum", substitute: "Bacardi Superior White Rum, then Myers's Original Dark Rum", inventoryId: "goslings-black-seal-151", ingredientGroup: "tonight-rum" },
      { amountOz: "0.38 oz", amountMl: "11 ml", item: "Tequila", substitute: "Blanco or reposado tequila", inventoryId: "teremana-tequila", ingredientGroup: "tequila", preferNonPremium: true },
      { amountOz: "0.38 oz", amountMl: "11 ml", item: "Jim Beam Black Aged Bourbon", substitute: "Jack Daniel's Bonded Rye", inventoryId: "jim-beam-black", ingredientGroup: "tonight-whiskey" },
      { amountOz: "0.38 oz", amountMl: "11 ml", item: "Cointreau (or Grand Marnier)", substitute: "Grand Marnier or Lumina Triple Sec", inventoryId: "cointreau" }
    ],
    instructions: [
      "Pour the Goslings 151 Rum and the other 3 spirits directly into a heavy shot glass.",
      "Stir once with a cocktail pick to blend.",
      "Shoot down in one single celebratory swallow."
    ],
    tags: ["shot", "tonight-not-going-home", "jin-ye-bu-hui-jia", "potent", "in-stock"]
  },
  {
    id: "southside",
    name: "Southside",
    otherNames: "The Gin Mojito, Al Capone's Chicago Club Classic",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe",
    alcoholLevel: "Medium-High (~22% ABV)",
    alcoholScore: 3,
    tasteProfile: "Crisp Botanical Juniper, Spearmint & Sharp Fresh Lime",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it well chilled and enjoy it before it warms.",
    difficulty: 3,
    popularity: 9.7,
    proTip: "Regarded as the Mojito's refined, high-society cousin served 'up' in a coupe glass. Shaking fresh mint leaves directly with ice bruises the herbs gently and blankets the gin in refreshing essential oils.\n\nNavy Strength Tip: Four Pillars Navy Strength Gin brings punchy finger lime and fresh ginger spice that lift the mint and lime.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Tanqueray London Dry Gin", substitute: "Four Pillars Navy Strength Gin | Any dry botanical gin", inventoryId: "tanqueray-gin", ingredientGroup: "gin" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Lime Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-limes" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Simple Syrup", substitute: "Rich simple syrup", inventoryId: "simple-syrup" },
      { amountOz: "6-8 leaves", amountMl: "6-8 leaves", item: "Fresh Spearmint Leaves", substitute: "Fresh mint sprigs", inventoryId: "fresh-mint" }
    ],
    instructions: [
      "Add mint leaves, Tanqueray gin, fresh lime juice, and simple syrup to a cocktail shaker.",
      "Fill with plenty of ice cubes.",
      "Shake with maximum power for 12 seconds until shaker frosts over.",
      "Double strain through a fine mesh strainer into a chilled coupe glass.",
      "Float a single fresh mint leaf on the surface as an aromatic crown."
    ],
    tags: ["gin", "mint", "sour", "classic", "prohibition", "in-stock"]
  },
  {
    id: "bees-knees",
    name: "Bee's Knees",
    otherNames: "Prohibition Honey Gin Sour (1920s), Monkey 47 Bee's Knees, Black Forest Bee's Knees",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe",
    alcoholLevel: "Medium-High (~22% ABV)",
    alcoholScore: 3,
    tasteProfile: "Floral Wildflower Honey, Tart Lemon & Juniper Gin",
    bestMoment: "Best for an evening catch-up or a relaxed pause between plans, when you’re in an easygoing and conversational mood. Serve it freshly shaken and chilled.",
    difficulty: 2,
    popularity: 9.7,
    proTip: "Make honey syrup by mixing 3 parts pure honey to 1 part warm water so it pours and dissolves easily. With this rich 3:1 syrup, use 0.75 oz for the classic, softer honey-and-juniper sour. For Monkey 47's 47% ABV and intense citrus-spice botanicals—or Four Pillars Navy Strength Gin's 58.8% ABV finger lime and ginger punch—use 0.5 oz: the drier balance keeps the gin prominent and makes a brighter, more spirit-forward Bee's Knees variant. Shake hard with fresh lemon; adjust the honey in small increments.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Monkey 47 Schwarzwald Dry Gin", substitute: "Four Pillars Navy Strength Gin | Tanqueray London Dry Gin | The Botanist Islay Dry Gin", inventoryId: "monkey-47-dry-gin", ingredientGroup: "gin" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Honey Syrup (3:1 honey to warm water)", substitute: "0.5 oz for the Monkey 47 variant (balances its 47% ABV) | Simple syrup with honey", inventoryId: "honey-syrup" }
    ],
    instructions: [
      "Chill a coupe glass in the freezer.",
      "Add the selected gin, fresh lemon juice, and honey syrup into a shaker with ice.",
      "Shake vigorously for 12 seconds.",
      "Fine strain into the chilled coupe.",
      "Garnish with an elegant lemon peel twist."
    ],
    tags: ["gin", "honey", "lemon", "prohibition", "classic", "in-stock"]
  },
  {
    id: "whiskey-smash",
    name: "Whiskey Smash",
    otherNames: "Dale DeGroff Revival, Mint Julep's Tangy Sister",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Rocks / Lowball",
    alcoholLevel: "Medium-High (~24% ABV)",
    alcoholScore: 4,
    tasteProfile: "Muddled Citrus Oils, Sweet Caramel Oak & Cool Spearmint",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it as directed and take small, deliberate sips.",
    difficulty: 4,
    popularity: 9.7,
    proTip: "Muddle whole lemon wedges (with skin on!) directly with simple syrup. Muddling the skin expresses fragrant essential oils from the peel into the bourbon that juice alone cannot match.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Jim Beam Black Aged Bourbon", substitute: "Jack Daniel's Bonded Rye", inventoryId: "jim-beam-black", ingredientGroup: "rye-bourbon" },
      { amountOz: "3-4 wedges", amountMl: "3-4 wedges", item: "Fresh Lemon (Half a lemon cut into wedges)", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Simple Syrup", substitute: "Demerara syrup or sugar", inventoryId: "simple-syrup" },
      { amountOz: "8 leaves", amountMl: "8 leaves", item: "Fresh Spearmint", substitute: "Fresh mint sprigs", inventoryId: "fresh-mint" }
    ],
    instructions: [
      "In the bottom of a cocktail shaker, firmly muddle the fresh lemon wedges, simple syrup, and mint leaves to express juices and peel oils.",
      "Add Jim Beam Black bourbon and fill shaker with ice cubes.",
      "Shake hard for 12 seconds.",
      "Double strain over fresh crushed ice in an Old Fashioned rocks glass.",
      "Garnish with a slapped mint sprig and a lemon wheel."
    ],
    tags: ["bourbon", "whiskey", "mint", "lemon", "muddled", "summer", "in-stock"]
  },
  {
    id: "white-lady",
    name: "White Lady",
    otherNames: "IBA Official Unforgettable, Harry MacElhone Classic (1919)",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe",
    alcoholLevel: "Medium-High (~26% ABV)",
    alcoholScore: 4,
    tasteProfile: "Crisp Botanical, Sweet Candied Orange, Tart Lemon & Silky Cloud",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 3,
    popularity: 9.6,
    proTip: "The gin-based counterpart of the Sidecar. Dry shaking with egg white produces an ethereal porcelain-white froth cap that floats on top of the pale golden nectar. Four Pillars Navy Strength Gin (58.8% ABV) cuts cleanly through the Cointreau and silky egg-white foam.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Tanqueray London Dry Gin", substitute: "Four Pillars Navy Strength Gin | Any dry botanical gin", inventoryId: "tanqueray-gin", ingredientGroup: "gin" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Cointreau", substitute: "Grand Marnier or Lumina Triple Sec", inventoryId: "cointreau" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Egg White (Optional for foam)", substitute: "Aquafaba or omit", inventoryId: "egg-white" }
    ],
    instructions: [
      "Add Tanqueray gin, Cointreau, fresh lemon juice, and egg white into a shaker without ice.",
      "Dry shake vigorously for 10 seconds to whip the egg white.",
      "Add ice and wet shake hard for 12 seconds until frosty cold.",
      "Fine strain into a chilled coupe glass.",
      "Garnish with an expressed lemon peel twist."
    ],
    tags: ["gin", "cointreau", "sour", "iba-unforgettable", "classic", "in-stock"]
  },
  {
    id: "between-the-sheets",
    name: "Between the Sheets",
    otherNames: "Harry's New York Bar Paris Classic (1930s)",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Coupe",
    alcoholLevel: "High (~30% ABV)",
    alcoholScore: 5,
    tasteProfile: "Warm Oak, Sugarcane Rum, Candied Orange & Tart Lemon",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it as directed and take small, deliberate sips.",
    difficulty: 3,
    popularity: 9.5,
    proTip: "A split-base cocktail uniting Rum and Bourbon/Cognac with Cointreau and lemon juice. Bacardi White Rum brings crisp sugarcane sweetness that elevates the rich oak of the bourbon.",
    ingredients: [
      { amountOz: "1 oz", amountMl: "30 ml", item: "Bacardi Superior White Rum", substitute: "Any light or aged rum", inventoryId: "bacardi-superior", ingredientGroup: "white-rum" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Jim Beam Black Bourbon (or Cognac)", substitute: "Jack Daniel's Bonded Rye", inventoryId: "jim-beam-black" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Cointreau", substitute: "Grand Marnier or Lumina Triple Sec", inventoryId: "cointreau" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Chill a coupe glass in the freezer.",
      "Combine Bacardi rum, bourbon, Cointreau, and fresh lemon juice in a shaker with ice.",
      "Shake vigorously for 12 seconds.",
      "Strain into the chilled coupe.",
      "Flame a fresh Navel orange peel over the glass to express fragrant oils."
    ],
    tags: ["rum", "bourbon", "cointreau", "classic", "potent", "in-stock"]
  },
  {
    id: "ward-8",
    name: "Ward 8",
    otherNames: "Boston Locke-Ober Classic (1898)",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Coupe",
    alcoholLevel: "Medium-High (~22% ABV)",
    alcoholScore: 4,
    tasteProfile: "Spicy Rye, Fresh Navel Orange, Tart Lemon & Pomegranate",
    bestMoment: "Best for an evening catch-up or a relaxed pause between plans, when you’re in an easygoing and conversational mood. Serve it freshly shaken and chilled.",
    difficulty: 2,
    popularity: 9.5,
    proTip: "Created in 1898 at Boston's Locke-Ober cafe. Squeezing fresh Navel oranges rather than bottled juice makes the world of difference against the spicy 100-proof rye.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Jack Daniel's Bonded Rye", substitute: "Rittenhouse Straight Rye Whisky | Jim Beam Black Aged Bourbon", inventoryId: "jd-bonded-rye", ingredientGroup: "rye-bourbon" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Navel Orange Juice", substitute: "Strained fresh orange juice", inventoryId: "fresh-oranges" },
      { amountOz: "1 tsp", amountMl: "5 ml", item: "Pomegranate Grenadine", substitute: "Raspberry Rhapsody syrup", inventoryId: "pomegranate-grenadine" }
    ],
    instructions: [
      "Add rye whiskey, fresh lemon juice, fresh navel orange juice, and Pomegranate Grenadine to a shaker with ice.",
      "Shake hard for 12 seconds.",
      "Strain into a chilled coupe glass.",
      "Garnish with two maraschino cherries speared on a cocktail pick."
    ],
    tags: ["rye", "whiskey", "boston", "classic", "grenadine", "orange", "in-stock"]
  },
  {
    id: "tequila-slammer",
    name: "Tequila Slammer Shot",
    otherNames: "The Popper, Tequila Boom Boom",
    category: "Shot",
    baseSpirit: "Tequila/Mezcal",
    glassware: "Sturdy Rocks Glass / Tall Shot Glass",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Explosive Citrus Fizz, Sweet Ginger & Agave Rush",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 1,
    popularity: 9.6,
    proTip: "Fill equal parts Teremana Tequila and Schweppes Ginger Soda. Cover the top of the glass with your hand or a folded napkin, SLAM the glass down firmly on the bar mat, and drink immediately while the liquid erupts into dense white fizz!",
    ingredients: [
      { amountOz: "1 oz", amountMl: "30 ml", item: "Teremana Tequila", substitute: "Any 100% blue agave tequila", inventoryId: "teremana-tequila", ingredientGroup: "tequila" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Schweppes Ginger Soda", substitute: "Lemon-lime soda (Sprite) or Chang Soda", inventoryId: "schweppes-ginger-soda" }
    ],
    instructions: [
      "Pour Teremana Tequila and Schweppes Ginger Soda into a thick, sturdy rocks or double-shot glass.",
      "Leave 1 inch of headspace at the top for foam expansion.",
      "Cover the rim tightly with a folded bar napkin or the palm of your hand.",
      "Slam the base of the glass firmly down onto the counter or bar mat once.",
      "As the carbonation erupts into a creamy white foam head, instantly drink it down in one gulp!"
    ],
    tags: ["shot", "tequila", "ginger-soda", "slammer", "party", "in-stock"]
  },
  {
    id: "pickleback",
    name: "Pickleback Shot",
    otherNames: "The Bushwick Brooklyn Two-Step (2006)",
    category: "Shot",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Two Shot Glasses",
    alcoholLevel: "High (~40% ABV shot, 0% chaser)",
    alcoholScore: 4,
    tasteProfile: "Spicy Rye Whiskey Warmth Followed by Instant Cooling Dill Saline",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 1,
    popularity: 9.7,
    proTip: "The salt, brine, and vinegar in the pickle juice instantly and completely neutralize the heat of 100-proof Jack Daniel's Bonded Rye or Jim Beam Bourbon on your tongue! A certified bartender favorite.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Jameson Irish Whiskey (or Jim Beam Black)", substitute: "Jim Beam Black Aged Bourbon | Jack Daniel's Bonded Rye", inventoryId: "jameson-irish-whiskey", ingredientGroup: "shot-whiskey" },
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Chilled Dill Pickle Brine", substitute: "Olive brine", inventoryId: "coarse-salt" }
    ],
    instructions: [
      "Pour Jack Daniel's Bonded Rye whiskey into the first shot glass.",
      "Pour chilled dill pickle brine from a pickle jar into the second shot glass.",
      "Shoot the whiskey first.",
      "Immediately follow by shooting the cold pickle brine chaser.",
      "Notice how all alcohol burn vanishes in half a second!"
    ],
    tags: ["shot", "whiskey", "pickleback", "chaser", "brooklyn", "in-stock"]
  },
  {
    id: "gunner",
    name: "Gunner (Classic Hong Kong / British Club Mocktail)",
    otherNames: "The Colonial Club Refresher, Hong Kong Gunner",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Highball / Collins",
    alcoholLevel: "Zero-Proof (Trace <0.5% ABV from bitters)",
    alcoholScore: 0,
    tasteProfile: "Spicy Ginger, Crisp High Carbonation, Tangy Lime & Aromatic Spices",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in a bright and sociable mood. Pour over fresh ice and enjoy it while its fresh flavors are at their brightest.",
    difficulty: 2,
    popularity: 9.8,
    proTip: "The most beloved non-alcoholic order across golf clubs and speakeasies in Hong Kong and Singapore. Equal parts Schweppes Ginger Soda and Chang Soda Water, a squeeze of fresh lime, and 3-4 generous dashes of Angostura Bitters.",
    ingredients: [
      { amountOz: "3 oz", amountMl: "90 ml", item: "Schweppes Ginger Soda", substitute: "Ginger beer or ginger ale", inventoryId: "schweppes-ginger-soda" },
      { amountOz: "3 oz", amountMl: "90 ml", item: "Chang Soda Water", substitute: "Club soda", inventoryId: "chang-soda-water" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice (Half a lime squeezed)", substitute: "Fresh lemon juice", inventoryId: "fresh-limes" },
      { amountOz: "4 dashes", amountMl: "4 dashes", item: "Angostura Bitters", substitute: "Aromatic bitters", inventoryId: "angostura-bitters" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Lime Wheel & Mint Sprig", substitute: "Lemon wheel", inventoryId: "fresh-limes" }
    ],
    instructions: [
      "Fill a tall Collins or highball glass with ice cubes.",
      "Pour in Schweppes Ginger Soda and Chang Soda Water.",
      "Squeeze in half a fresh lime.",
      "Shake 4 dashes of Angostura Bitters over the surface.",
      "Stir gently from bottom to top to swirl the amber bitters throughout the fizz.",
      "Garnish with a lime wheel."
    ],
    tags: ["mocktail", "gunner", "hong-kong", "ginger-soda", "chang-soda", "angostura", "in-stock"]
  },
  {
    id: "arnold-palmer",
    name: "Arnold Palmer",
    otherNames: "Half & Half, The Golfer's Refresher",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Highball / Collins",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Brisk Tannic Black Tea, Sweet-Tart Lemonade & Crisp Cold",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in an easygoing and inclusive mood. Pour over fresh ice and enjoy it while its fresh flavors are at their brightest.",
    difficulty: 2,
    popularity: 9.9,
    proTip: "Named after golfing icon Arnold Palmer who regularly ordered this at the bar. Brew fresh black tea and chill it cold. Combine equal parts fresh lemonade and iced black tea over plenty of ice.",
    ingredients: [
      { amountOz: "3 oz", amountMl: "90 ml", item: "Chilled Brewed Black Tea (Unsweetened)", substitute: "Earl Grey or English Breakfast tea", inventoryId: "apple-juice" },
      { amountOz: "3 oz", amountMl: "90 ml", item: "Fresh Lemonade (Fresh lemon juice + simple syrup + water)", substitute: "Fresh lemon juice + simple syrup", inventoryId: "fresh-lemons" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Simple Syrup (To taste)", substitute: "Honey syrup", inventoryId: "simple-syrup" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Lemon Wheel & Mint Sprig", substitute: "Lemon slice", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Fill a tall highball glass with ice.",
      "Pour in cold brewed black tea.",
      "Add freshly squeezed lemonade and simple syrup.",
      "Stir with a bar spoon to marry the golden amber tea and citrus.",
      "Garnish with a fresh lemon wheel and a spearmint sprig."
    ],
    tags: ["mocktail", "arnold-palmer", "tea", "lemonade", "classic", "zero-proof"]
  },
  {
    id: "air-mail",
    name: "Air Mail",
    otherNames: "The Tropical French 75",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Champagne Flute / Coupe",
    alcoholLevel: "Medium-High (~18% ABV)",
    alcoholScore: 4,
    tasteProfile: "Effervescent, Honeyed Oak, Tart Lime & Sugarcane",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it as directed and take small, deliberate sips.",
    difficulty: 2,
    popularity: 9.4,
    proTip: "The rum cousin of the French 75. Shaking rich honey syrup with gold/dark rum and lime juice creates an incredible flavor anchor before being stretched out by bubbly Prosecco.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Mount Gay Barbados Rum Black Barrel", substitute: "Bacardi Carta Blanca Superior White Rum", inventoryId: "mount-gay-black-barrel", ingredientGroup: "air-mail-rum" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh pressed lime juice", inventoryId: "fresh-limes" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Honey Syrup (3:1)", substitute: "Premium Simple Syrup", inventoryId: "honey-syrup" },
      { amountOz: "3 oz", amountMl: "90 ml", item: "Prosecco", substitute: "Any crisp dry sparkling wine or Champagne", inventoryId: "prosecco", ingredientGroup: "prosecco" }
    ],
    instructions: [
      "Chill a champagne flute or coupe glass.",
      "Combine Mount Gay rum, fresh lime juice, and honey syrup in a cocktail shaker filled with ice.",
      "Shake vigorously for 10–12 seconds until frosty cold.",
      "Strain into your chilled glass.",
      "Slowly top with cold Prosecco to lift the tropical and rich honey aromas.",
      "Garnish with a sleek lime wheel or discardable lime twist."
    ],
    tags: ["rum", "mount-gay", "honey", "prosecco", "bubbly", "classic", "in-stock"]
  },
  {
    id: "raspberry-lime-rickey",
    name: "Raspberry Lime Rickey",
    otherNames: "New England Soda Classic",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Highball / Collins",
    alcoholLevel: "Zero-Proof (0% ABV)",
    alcoholScore: 0,
    tasteProfile: "Tart Lime, Sweet Raspberry & High Carbonation",
    bestMoment: "Best for a sunny afternoon, casual lunch, or alcohol-free toast, when you’re in an easygoing and inclusive mood. Pour over fresh ice and enjoy it while its fresh flavors are at their brightest.",
    difficulty: 3,
    popularity: 9.6,
    proTip: "Highlighting your stocked Raspberry Rhapsody syrup! Pouring the soda down a bar spoon ensures the carbonation stays extra hot, lifting the heavy berry sweetness.",
    ingredients: [
      { amountOz: "1 oz", amountMl: "30 ml", item: "Raspberry Rhapsody Flavored Syrup", substitute: "Pomegranate Grenadine", inventoryId: "raspberry-rhapsody" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lime Juice (Half a lime)", substitute: "Fresh lemon juice", inventoryId: "fresh-limes" },
      { amountOz: "Top up", amountMl: "Top up", item: "Chang Soda Water", substitute: "Fever-Tree Premium Tonic Water for a bitter twist", inventoryId: "chang-soda-water" }
    ],
    instructions: [
      "Fill a tall highball glass to the brim with clean ice cubes.",
      "Add your Raspberry Rhapsody syrup and squeeze in the fresh lime juice.",
      "Top slowly with crisp, high-carbonation Chang Soda Water.",
      "Stir gently from the bottom up exactly twice to swirl the beautiful magenta layers together without deflating the fizz.",
      "Garnish with a fresh lime wheel and drop a couple of fresh raspberries into the ice glass."
    ],
    tags: ["mocktail", "raspberry", "lime", "soda-water", "refreshing", "easy", "in-stock"]
  },
    // =========================================================================
  // POPULAR CLASSICS & NEW SHOTS (Newly Added)
  // =========================================================================
  {
    id: "classic-gin-and-tonic",
    name: "Classic Gin & Tonic",
    otherNames: "G&T, The Botanical Highball",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Copa / Highball",
    alcoholLevel: "Low-Medium (~12% ABV)",
    alcoholScore: 2,
    tasteProfile: "Crisp, Bitter Quinine, Botanical & Effervescent",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it very cold and let each slow sip open up.",
    difficulty: 3,
    popularity: 9.9,
    proTip: "Pairing your gin with Fever-Tree Indian Tonic is an elite tier match. Rub the lime wheel along the rim of the glass before dropping it in to distribute essential citrus oils.\n\nNavy Strength Serve: Four Pillars Navy Strength Gin (58.8% ABV) is built for G&Ts—its intense finger lime, turmeric, and ginger botanicals stay vivid against tonic (try a pink grapefruit or lime wedge).",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Monkey 47 Schwarzwald Dry Gin", substitute: "Four Pillars Navy Strength Gin | Tanqueray London Dry Gin | The Botanist Islay Dry Gin", inventoryId: "monkey-47-dry-gin", ingredientGroup: "gin" },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Fever-Tree Premium Indian Tonic Water", substitute: "Any quality tonic water", ingredientGroup: "tonic-water" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Lime Wheels", substitute: "Lemon or grapefruit twist", inventoryId: "fresh-limes" }
    ],
    instructions: [
      "Fill a large Copa (balloon) wine glass or tall highball glass completely with dense ice cubes.",
      "Pour Tanqueray gin over the ice.",
      "Slowly pour Fever-Tree Indian Tonic Water down the inside of the glass to keep the carbonation sharp.",
      "Stir gently once from the bottom to blend without losing the fizz.",
      "Garnish with two fresh lime wheels slid into the ice stack."
    ],
    tags: ["gin", "tonic", "classic", "refreshing", "summer", "in-stock"]
  },
  {
    id: "rum-and-tonic",
    name: "Rum & Tonic",
    otherNames: "The Havana Highball",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Highball",
    alcoholLevel: "Low-Medium (~12% ABV)",
    alcoholScore: 2,
    tasteProfile: "Sugarcane, Crisp Quinine, Dry & Tropical Citrus",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it very cold, then sip slowly as the aromas open.",
    difficulty: 2,
    popularity: 9.1,
    proTip: "While vodka and gin rule the tonic world, crisp Bacardi Superior White Rum paired with Fever-Tree tonic creates a shockingly refreshing, highly underutilized beach highball.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Bacardi Carta Blanca White Rum", substitute: "Mount Gay Barbados Rum", inventoryId: "bacardi-superior", ingredientGroup: "white-rum" },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Fever-Tree Premium Indian Tonic Water", substitute: "Any quality tonic water", ingredientGroup: "tonic-water" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Lime wedge squeeze", inventoryId: "fresh-limes" }
    ],
    instructions: [
      "Fill a highball glass with large ice blocks.",
      "Squeeze in a lime wedge, then drop the hull into the glass.",
      "Add white rum and top up entirely with chilled Fever-Tree tonic water.",
      "Stir gracefully once and serve immediately."
    ],
    tags: ["rum", "tonic", "refreshing", "easy", "caribbean", "in-stock"]
  },
  {
    id: "vodka-tonic",
    name: "Vodka Tonic",
    otherNames: "The Clean Slate",
    category: "Cocktail",
    baseSpirit: "Vodka",
    glassware: "Highball",
    alcoholLevel: "Low-Medium (~12% ABV)",
    alcoholScore: 2,
    tasteProfile: "Ultra-Clean, Effervescent, Crisp Bitterness & Bright Lemon",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it very cold and let each slow sip open up.",
    difficulty: 2,
    popularity: 9.5,
    proTip: "Because vodka is neutral, the quality of your tonic water is 80% of the drink. Fever-Tree's real fruit oils shine beautifully against Absolut's winter wheat base.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Absolut Vodka Original Blue", substitute: "Smirnoff Red Vodka", inventoryId: "absolut-blue", ingredientGroup: "vodka" },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Fever-Tree Premium Indian Tonic Water", substitute: "Any quality tonic water", ingredientGroup: "tonic-water" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Lemon or Lime Wedge", substitute: "Lemon twist", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Store your vodka bottle in the freezer beforehand for ultimate coldness.",
      "Fill a tall highball glass with ice.",
      "Add vodka, top with Fever-Tree tonic water, and squeeze a fresh lemon wedge right over the top.",
      "Stir once to consolidate."
    ],
    tags: ["vodka", "tonic", "clean", "classic", "simple", "in-stock"]
  },
  {
    id: "bourbon-and-ginger",
    name: "Bourbon & Ginger",
    otherNames: "Kentucky Buck Riff, Whiskey Ginger",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Rocks / Highball",
    alcoholLevel: "Low-Medium (~13% ABV)",
    alcoholScore: 2,
    tasteProfile: "Sweet Caramel Oak, Warm Vanilla, Fiery Ginger & Spice",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it very cold, then sip slowly as the aromas open.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "The rich vanilla and charred oak sweetness of Jim Beam Black acts as a beautiful counterweight to the fiery snap of Fever-Tree ginger beer.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Jim Beam Black Aged Bourbon", substitute: "Jack Daniel's Bonded Rye", inventoryId: "jim-beam-black", ingredientGroup: "rye-bourbon" },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Fever-Tree Premium Ginger Beer", substitute: "Bundaberg Ginger Beer", ingredientGroup: "ginger-beer" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Orange Peel Twist", substitute: "Lime wheel", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Fill a rocks or highball glass with large ice blocks.",
      "Pour your aged bourbon over the ice.",
      "Top up with premium fiery ginger beer.",
      "Stir gently and express a fresh orange peel across the rim to introduce aromatic citrus oils."
    ],
    tags: ["bourbon", "whiskey", "ginger-beer", "highball", "comfort", "in-stock"]
  },
  {
    id: "turbo-flatliner-shot",
    name: "Turbo Flatliner Shot",
    otherNames: "Premium Fiery Heartbeat Shooter",
    category: "Shot",
    baseSpirit: "Tequila/Mezcal",
    glassware: "Shot Glass",
    alcoholLevel: "High (~35% ABV)",
    alcoholScore: 5,
    tasteProfile: "Intense Herbal Anise, Sweet Ginger Bite, Blazing Heat & Agave",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it freshly layered and encourage an unhurried sip to catch the shifting flavors.",
    difficulty: 3,
    popularity: 9.2,
    proTip: "An elite party variant of the Flatliner. By adding a barspoon of Fever-Tree ginger beer to your White Sambuca base, you create a complex, fizzy barrier that suspends the hot Tabasco sauce spectacularly before the tequila float.",
    ingredients: [
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Vaccari Sambuca", substitute: "White Sambuca", inventoryId: "sambuca" },
      { amountOz: "1 tsp", amountMl: "5 ml", item: "Fever-Tree Premium Ginger Beer", substitute: "Bundaberg Ginger Beer", ingredientGroup: "ginger-beer" },
      { amountOz: "5 drops", amountMl: "5 drops", item: "Tabasco Hot Sauce", substitute: "Spicy red chili sauce", inventoryId: "tabasco-sauce" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Teremana Tequila", substitute: "Topanito Mezcal", inventoryId: "teremana-tequila", ingredientGroup: "tequila" }
    ],
    instructions: [
      "Pour your sweet Vaccari Sambuca directly into the base of a heavy shot glass.",
      "Gently layer a teaspoon of Fever-Tree ginger beer on top using a spoon back.",
      "Drop 5 precise beads of red Tabasco hot sauce across the surface; they will float suspended in the ginger tier.",
      "Slowly float your Teremana Tequila over the top as the final crystal clear layer. Gulp down in one breathless go."
    ],
    tags: ["shot", "tequila", "sambuca", "spicy", "tabasco", "layered", "in-stock"]
  },
  {
    id: "midori-sour",
    name: "Classic Midori Sour",
    otherNames: "Melon Sour",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Rocks or Coupe",
    alcoholLevel: "Low-Medium (~12% ABV)",
    alcoholScore: 2,
    tasteProfile: "Sweet Melon, Bright Citrus & Perfectly Tart",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 4,
    popularity: 9.7,
    proTip: "The original 1980s recipe relied heavily on artificial sweet-and-sour mix, which made it cloying. Using equal parts fresh lemon and lime juice transforms it into a beautifully balanced craft masterpiece. Adding an egg white delivers a striking, velvety foam crown.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Midori Melon Liqueur", substitute: "Any melon liqueur", inventoryId: "midori" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lime juice only", inventoryId: "fresh-lemons" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lime Juice", substitute: "Fresh lemon juice only", inventoryId: "fresh-limes" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Egg White (Optional for foam)", substitute: "Aquafaba or omit", inventoryId: "egg-white" },
      { amountOz: "Top up", amountMl: "Top up", item: "Chang Soda Water", substitute: "Club soda", inventoryId: "chang-soda-water", ingredientGroup: "soda-water" }
    ],
    instructions: [
      "Combine Midori, fresh lemon juice, fresh lime juice, and egg white in a shaker without ice.",
      "Dry shake vigorously for 10 seconds to fully emulsify and fluff up the egg white.",
      "Fill the shaker with ice blocks and wet shake hard for 12 seconds until frosty cold.",
      "Strain into a rocks glass over fresh ice (or up in a chilled coupe).",
      "Gently splash a top-up of crisp Chang Soda Water through the foam layer.",
      "Garnish with a fresh lime wheel and a maraschino cherry."
    ],
    tags: ["midori", "melon", "sour", "egg-white", "classic", "neon-green", "in-stock"]
  },
  {
    id: "japanese-slipper",
    name: "Japanese Slipper",
    otherNames: "1980s Melbourne Classic",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Coupe / Cocktail Glass",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Sweet Muskmelon, Candied Orange & Crisp Citrus",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 2,
    popularity: 9.4,
    proTip: "Created in 1984 by Jean-Paul Bourguignon at Mietta's in Melbourne. It features a perfect 1:1:1 equal-parts build where the sharpness of fresh lemon and the clean orange of Cointreau carve right through the sweet honeydew base.",
    ingredients: [
      { amountOz: "1 oz", amountMl: "30 ml", item: "Midori Melon Liqueur", substitute: "Any melon liqueur", inventoryId: "midori" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Cointreau", substitute: "Lumina Triple Sec or Grand Marnier", inventoryId: "cointreau", ingredientGroup: "triple-sec" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Lemon Juice", substitute: "Fresh lime juice", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Chill a coupe or martini glass in the freezer for 5 minutes.",
      "Add equal parts Midori, Cointreau, and fresh pressed lemon juice into a cocktail shaker.",
      "Pack with dense ice cubes and shake with power for 12 seconds.",
      "Double strain into your frosty chilled glass.",
      "Garnish cleanly by dropping a maraschino cherry right into the center of the radiant emerald green liquid."
    ],
    tags: ["midori", "cointreau", "equal-parts", "australian", "modern-classic", "in-stock"]
  },
  {
    id: "melon-ball-highball",
    name: "Melon Ball",
    otherNames: "Melon Baller Highball",
    category: "Cocktail",
    baseSpirit: "Vodka",
    glassware: "Highball / Collins",
    alcoholLevel: "Low-Medium (~12% ABV)",
    alcoholScore: 2,
    tasteProfile: "Lush Honeydew, Sweet Orange Citrus & Clean Polish",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 3,
    popularity: 9.5,
    proTip: "The ultimate effortless summer highball. The neutral profile of Absolut Vodka allows the vibrant fruit notes to stretch out beautifully. Layer the orange juice carefully over the melon-vodka base to create a stunning sunset aesthetic.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Smirnoff Red Vodka", substitute: "Absolut Vodka Original Blue", inventoryId: "smirnoff-red", ingredientGroup: "neutral-vodka" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Midori Melon Liqueur", substitute: "Any melon liqueur", inventoryId: "midori" },
      { amountOz: "3 oz", amountMl: "90 ml", item: "Orange Juice", substitute: "Freshly squeezed navel oranges", inventoryId: "orange-juice" }
    ],
    instructions: [
      "Fill a tall highball glass completely with fresh ice blocks.",
      "Pour your Absolut vodka and Midori directly into the glass over the ice; stir once.",
      "Slowly pour fresh orange juice over the back of a bar spoon to float it on top.",
      "Observe the striking green-to-orange gradient layer profile before serving with a straw."
    ],
    tags: ["vodka", "midori", "orange", "highball", "sweet", "layered", "in-stock"]
  },
  {
    id: "midori-illusion",
    name: "Midori Illusion",
    otherNames: "Illusion Shaker Highball",
    category: "Cocktail",
    baseSpirit: "Vodka",
    glassware: "Hurricane / Highball",
    alcoholLevel: "Medium (~15% ABV)",
    alcoholScore: 3,
    tasteProfile: "Tropical Pineapple, Lush Melon & Candied Sweetness",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 2,
    popularity: 9.5,
    proTip: "A staple of beach resorts and highball bars. Shaking pineapple juice with vodka and citrus creates an intensely frothy, silky textures head. Using Cointreau rather than cheap triple sec binds the orange and melon oils beautifully.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Smirnoff Red Vodka", substitute: "Absolut Vodka Original Blue", inventoryId: "smirnoff-red", ingredientGroup: "vodka" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Midori Melon Liqueur", substitute: "Any melon liqueur", inventoryId: "midori" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Cointreau", substitute: "Lumina Triple Sec or Grand Marnier", inventoryId: "cointreau", ingredientGroup: "triple-sec" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lemon Juice", substitute: "Fresh lime juice", inventoryId: "fresh-lemons" },
      { amountOz: "2 oz", amountMl: "60 ml", item: "Pineapple Juice", substitute: "Fresh pressed pineapple juice", inventoryId: "pineapple-juice" }
    ],
    instructions: [
      "Pre-chill a hurricane glass with ice cubes.",
      "Combine Absolut vodka, Midori, Cointreau, fresh lemon juice, and pineapple juice in a cocktail shaker.",
      "Pack with abundant ice blocks and shake vigorously for a full 12 seconds to generate a thick, frothy pineapple head.",
      "Strain cleanly into the prepared glass over fresh ice.",
      "Garnish creatively with a fresh pineapple wedge and a slapped mint sprig nestled in the froth head."
    ],
    tags: ["vodka", "midori", "cointreau", "pineapple", "tropical", "summer", "in-stock"]
  },
  {
    id: "black-widower-cocktail",
    name: "Black Widower",
    otherNames: "Anise Gin Sour",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe",
    alcoholLevel: "Medium-High (~24% ABV)",
    alcoholScore: 4,
    tasteProfile: "Botanical, Intense Anise, Sharp Citrus & Complex",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it well chilled and enjoy it before it warms.",
    difficulty: 2,
    popularity: 9.2,
    proTip: "White Sambuca functions exactly like a high-proof absinthe or pastis modifier here. The heavy, sweet licorice profile coats the mouth, while your high-proof Tanqueray Gin and fresh lemon juice slice cleanly through it so it never feels cloying. Shake vigorously with sharp ice to get maximum dilution.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Tanqueray London Dry Gin", substitute: "Any dry botanical gin", inventoryId: "tanqueray-gin", ingredientGroup: "gin", preferNonPremium: true },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Vaccari Sambuca", substitute: "White Sambuca", inventoryId: "sambuca" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lime juice", inventoryId: "fresh-lemons" },
      { amountOz: "1 dash", amountMl: "1 dash", item: "Angostura Bitters", substitute: "Aromatic bitters", inventoryId: "angostura-bitters" }
    ],
    instructions: [
      "Chill a coupe glass in the freezer for 5 minutes.",
      "Add Tanqueray gin, Vaccari Sambuca, fresh lemon juice, and a healthy dash of Angostura bitters into a shaker.",
      "Pack tightly with clean ice cubes and wet shake with maximum speed for 12 seconds.",
      "Double strain through a fine mesh strainer into the chilled coupe.",
      "Garnish cleanly with a thin lemon twist expressed over the surface."
    ],
    tags: ["gin", "sambuca", "anise", "sour", "classic", "complex", "in-stock"]
  },
  {
    id: "sambuca-con-mosca",
    name: "Sambuca con Mosca",
    otherNames: "Sambuca with Flies, Traditional Flaming Sambuca",
    category: "Shot",
    baseSpirit: "Liqueur/Wine",
    glassware: "Shot Glass or Snifter",
    alcoholLevel: "High (~38% ABV)",
    alcoholScore: 4,
    tasteProfile: "Sweet Star Anise, Roasty Coffee & Warm Heat",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 3,
    popularity: 9.6,
    proTip: "The definitive Italian digestif ritual. The three coffee beans represent health, wealth, and prosperity. Chewing the roasted coffee beans directly alongside the sweet anise liqueur creates a marvelous, unexpected dark mocha harmony on the palate. Always blow out the flame completely before shooting!",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Vaccari Sambuca", substitute: "Any premium White Sambuca", inventoryId: "sambuca" },
      { amountOz: "3 whole", amountMl: "3 whole", item: "Whole Roasted Coffee Beans", substitute: "Dark chocolate espresso beans", inventoryId: "coffee-beans" }
    ],
    instructions: [
      "Pour your Vaccari Sambuca directly into a heavy-walled shot glass or small brandy snifter.",
      "Drop exactly three whole roasted coffee beans cleanly into the liquid.",
      "Optional Flaming Ritual: Use a long bar lighter to carefully ignite the surface vapors; let the blue flame toast the coffee oils for 5 seconds.",
      "Place your hand firmly over the glass rim to extinguish the flame instantly.",
      "Shoot down the warm liquid in one gulp, then chew the toasted coffee beans."
    ],
    tags: ["shot", "sambuca", "coffee", "traditional", "flaming", "digestif", "in-stock"]
  },
  {
    id: "jungle-bird",
    name: "Jungle Bird",
    otherNames: "Kuala Lumpur Hilton Classic (1973)",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Rocks or Double Old Fashioned",
    alcoholLevel: "Medium (~15% ABV)",
    alcoholScore: 3,
    tasteProfile: "Tropical, Bittersweet, Citrus & Complex",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it chilled and take small sips to follow the herbal finish.",
    difficulty: 3,
    popularity: 9.7,
    proTip: "The definitive tropical bittersweet masterpiece. While most Tiki drinks use triple sec or almond orgeat for sweetness, the Jungle Bird uses Campari. Aggressive shaking is essential because the pineapple juice transforms under high aeration into a gorgeous, frothy, velvety head.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Myers's Original Dark Rum (or Mount Gay Black Barrel)", substitute: "Mount Gay Barbados Rum Black Barrel Blend", inventoryId: "myers-dark-rum", ingredientGroup: "dark-rum", preferNonPremium: true },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Campari", substitute: "Aperol for a lighter, sweeter bird", inventoryId: "campari" },
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Pineapple Juice", substitute: "Fresh pressed pineapple juice", inventoryId: "pineapple-juice" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh lime only", inventoryId: "fresh-limes" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Premium Simple Syrup", substitute: "Rich demerara or molasses syrup", inventoryId: "simple-syrup" }
    ],
    instructions: [
      "Combine dark rum, Campari, pineapple juice, fresh lime juice, and simple syrup in a cocktail shaker.",
      "Fill the shaker completely with clean ice cubes.",
      "Shake with high velocity for 12 to 15 seconds until the shaker exterior forms a thick frost.",
      "Strain over fresh crushed ice (or a single large clear cube) into a rocks glass.",
      "Garnish extravagantly by skewering a fresh pineapple wedge and a maraschino cherry to look like a tropical bird, flanked by slapped mint fronds."
    ],
    tags: ["rum", "campari", "pineapple", "tiki", "tropical", "bittersweet", "classic", "in-stock"]
  },
  {
    id: "camerons-kick",
    name: "Cameron's Kick",
    otherNames: "The Whisky Sour Twist, Scotch-Irish Sour",
    category: "Cocktail",
    baseSpirit: "Whiskey",
    glassware: "Coupe / Nick & Nora",
    alcoholLevel: "Medium-High (~24% ABV)",
    alcoholScore: 4,
    tasteProfile: "Malted Scotch, Smooth Irish, Nutty Almond & Bright Citrus",
    bestMoment: "Best for after dinner or alongside a small dessert, when you’re in an indulgent and unhurried mood. Serve it cold in the suggested glass and sip slowly, like a liquid dessert.",
    difficulty: 2,
    popularity: 8.8,
    proTip: "Cameron's Kick pairs blended Scotch with the silky, triple-distilled smoothness of Jameson, bridged by the rich almond sweetness of orgeat. Johnnie Walker Black Label keeps this classic approachable without requiring a costly peated single malt. If you prefer a silkier mouthfeel, add a small egg white and dry shake first.",
    ingredients: [
      { amountOz: "1 oz", amountMl: "30 ml", item: "Jameson Irish Whiskey", substitute: "Any smooth Irish whiskey", inventoryId: "jameson-irish-whiskey", ingredientGroup: "irish-whiskey" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Johnnie Walker Black Label Scotch Whisky", substitute: "Any blended Scotch whisky", inventoryId: "jw-black-label", ingredientGroup: "scotch" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lime juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Orgeat Syrup", substitute: "Demerara Syrup + few drops of almond extract", inventoryId: "orgeat-syrup" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Lemon Twist", substitute: "Maraschino cherry", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Chill a coupe or Nick & Nora glass in the freezer for at least 10 minutes.",
      "Combine Jameson Irish Whiskey, Johnnie Walker Black Label Scotch, fresh lemon juice, and orgeat syrup in a cocktail shaker.",
      "Fill the shaker with clean ice cubes.",
      "Shake vigorously for 12–15 seconds until the shaker exterior is thoroughly frosted.",
      "Fine strain into the chilled coupe.",
      "Express a lemon twist over the surface to release the citrus oils and place it on the rim as a garnish."
    ],
    tags: ["whiskey", "scotch", "irish-whiskey", "jameson", "orgeat", "sour", "classic", "in-stock"]
  },

  // =========================================================================
  // JAMESON COCKTAILS (New additions — 30 September 2026)
  // =========================================================================
  {
    id: "irish-mule",
    name: "Irish Mule",
    otherNames: "Jameson Mule, Celtic Mule",
    category: "Cocktail",
    baseSpirit: "Whiskey",
    glassware: "Copper Mug or Highball",
    alcoholLevel: "Low-Medium (~12% ABV)",
    alcoholScore: 2,
    tasteProfile: "Spicy Ginger, Smooth Irish Whiskey, Citrus & Refreshing Fizz",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it immediately after topping so the bubbles stay lively.",
    difficulty: 2,
    popularity: 9.2,
    proTip: "The Irish Mule is essentially a Moscow Mule with Jameson swapped for vodka — and the result is arguably better. Jameson's vanilla and orchard-fruit sweetness pairs beautifully with the fiery ginger snap of Fever-Tree. If you have a copper mug, chill it in the freezer beforehand for the full theatric chill effect.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Jameson Irish Whiskey", substitute: "Any smooth Irish whiskey", inventoryId: "jameson-irish-whiskey", ingredientGroup: "irish-whiskey" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lime Juice", substitute: "Fresh lime wedge squeezed", inventoryId: "fresh-limes" },
      { amountOz: "4–5 oz", amountMl: "120–150 ml", item: "Fever-Tree Premium Ginger Beer", substitute: "Bundaberg Ginger Beer or Schweppes Ginger Soda", inventoryId: "fever-tree-ginger-beer", ingredientGroup: "ginger-beer" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Lime Wedge & Fresh Mint Sprig", substitute: "Lime wheel", inventoryId: "fresh-limes" }
    ],
    instructions: [
      "Fill a copper mug (or highball glass) to the brim with clean ice cubes.",
      "Pour in Jameson Irish Whiskey and fresh lime juice.",
      "Top with ice-cold Fever-Tree Ginger Beer.",
      "Gently stir once or twice with a bar spoon — just enough to mix without losing the carbonation.",
      "Garnish with a fresh lime wedge squeezed over the top and a slapped mint sprig to release its aroma.",
      "Serve immediately while ice cold."
    ],
    tags: ["irish-whiskey", "jameson", "ginger-beer", "mule", "refreshing", "summer", "easy", "in-stock"]
  },
  {
    id: "jameson-ginger-lime",
    name: "Jameson, Ginger & Lime",
    otherNames: "Jameson & Ginger, The Classic Jameson Serve",
    category: "Cocktail",
    baseSpirit: "Whiskey",
    glassware: "Highball",
    alcoholLevel: "Low (~10% ABV)",
    alcoholScore: 2,
    tasteProfile: "Light, Smooth Whiskey, Sweet Ginger & Crisp Citrus",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 2,
    popularity: 9.0,
    proTip: "This is the signature, official Jameson serve — the drink Jameson recommends above all others. Use ginger ale (or Schweppes Ginger Soda) rather than ginger beer for a gentler, sweeter flavour than the spikier Irish Mule. A generous squeeze of fresh lime juice cuts through the sweetness and lifts the whole drink. The ratio is 1 part Jameson to 2 parts ginger — keep it light!",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Jameson Irish Whiskey", substitute: "Any smooth Irish whiskey", inventoryId: "jameson-irish-whiskey", ingredientGroup: "irish-whiskey" },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Schweppes Ginger Soda (Ginger Ale)", substitute: "Fever-Tree Ginger Beer for extra spice", inventoryId: "schweppes-ginger-soda" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice (half a lime)", substitute: "Fresh lemon juice", inventoryId: "fresh-limes" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Lime Wedge", substitute: "Lemon wedge", inventoryId: "fresh-limes" }
    ],
    instructions: [
      "Fill a tall highball glass generously with ice cubes.",
      "Pour in Jameson Irish Whiskey.",
      "Top with Schweppes Ginger Soda, pouring slowly down the side of the glass to preserve the fizz.",
      "Squeeze half a fresh lime directly into the glass and stir gently once.",
      "Garnish with a lime wedge hooked on the rim.",
      "Serve immediately — the colder, the better."
    ],
    tags: ["irish-whiskey", "jameson", "ginger", "highball", "easy", "refreshing", "session", "in-stock"]
  },
  {
    id: "irish-maid",
    name: "Irish Maid",
    otherNames: "The Garden Irish, Jameson Elderflower Cocktail",
    category: "Cocktail",
    baseSpirit: "Whiskey",
    glassware: "Rocks / Old Fashioned",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Floral Elderflower, Smooth Irish Whiskey, Fresh Cucumber & Bright Citrus",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it well chilled and enjoy it before it warms.",
    difficulty: 3,
    popularity: 9.1,
    proTip: "Created by mixologist Kevin Diedrich, the Irish Maid is a garden-in-a-glass cocktail. The cucumber must be muddled gently — aggressive muddling releases bitter compounds from the skin. Strain through a fine-mesh sieve to remove all pulp for a crystal-clear, elegant presentation. Fresh cucumber is ideal but if unavailable, 3 drops of cucumber essence or a cucumber-infused simple syrup works beautifully.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Jameson Irish Whiskey", substitute: "Any smooth Irish whiskey", inventoryId: "jameson-irish-whiskey", ingredientGroup: "irish-whiskey" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "St-Germain Elderflower Liqueur", substitute: "Elderflower cordial + splash of vodka", inventoryId: "st-germain" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lime juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Simple Syrup", substitute: "Honey syrup for floral depth", inventoryId: "simple-syrup", ingredientGroup: "simple-syrup" },
      { amountOz: "2–3 slices", amountMl: "2–3 slices", item: "Fresh Cucumber (for muddling)", substitute: "3 drops cucumber essence or cucumber water", inventoryId: "fresh-cucumber" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Cucumber Slice", substitute: "Fresh lemon wheel", inventoryId: "fresh-cucumber" }
    ],
    instructions: [
      "Place 2–3 slices of fresh cucumber in the bottom of a cocktail shaker.",
      "Muddle gently 4–5 times — just enough to release the juice without pulverizing the skin.",
      "Add Jameson, St-Germain, fresh lemon juice, and simple syrup.",
      "Fill the shaker with ice and shake vigorously for 12–15 seconds.",
      "Double-strain through a fine-mesh sieve into a rocks glass filled with fresh ice to remove all cucumber pulp.",
      "Garnish with a fresh cucumber slice perched on the rim."
    ],
    tags: ["irish-whiskey", "jameson", "st-germain", "elderflower", "cucumber", "floral", "refreshing", "modern-classic"]
  },
  {
    id: "irish-whiskey-highball",
    name: "Irish Whiskey Highball",
    otherNames: "Jameson & Soda, The Clean Irish Serve",
    category: "Cocktail",
    baseSpirit: "Whiskey",
    glassware: "Highball",
    alcoholLevel: "Low (~10% ABV)",
    alcoholScore: 2,
    tasteProfile: "Clean, Crisp, Smooth Irish Whiskey with Pure Effervescence",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it immediately after topping so the bubbles stay lively.",
    difficulty: 2,
    popularity: 8.7,
    proTip: "The highball is the Japanese way of elevating whisky — and it works brilliantly with Jameson. The purist 1:4 ratio (1 part whisky to 4 parts soda) is the gold standard. The key is temperature: glass, soda, and whisky should all be ice cold. Pour the soda in one steady stream straight down the centre of the glass — never stir horizontally or you'll destroy the carbonation. One single slow vertical stir is all you need. Serve with the first sip being undiluted whisky-and-soda perfection.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Jameson Irish Whiskey", substitute: "Any smooth Irish whiskey", inventoryId: "jameson-irish-whiskey", ingredientGroup: "irish-whiskey" },
      { amountOz: "4–5 oz", amountMl: "120–150 ml", item: "Chang Soda Water (ice cold)", substitute: "Any premium club soda or sparkling water", inventoryId: "chang-soda-water", ingredientGroup: "soda-water" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Lemon Twist", substitute: "Orange peel or lime wheel", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Store the highball glass and Chang Soda Water in the fridge or freezer beforehand — cold glassware is non-negotiable.",
      "Fill the glass with 4–5 large, clean ice cubes.",
      "Pour in the Jameson Irish Whiskey.",
      "Slowly pour ice-cold Chang Soda Water straight down the centre of the glass in one continuous stream.",
      "Using a bar spoon, give a single, slow stir from the bottom up — just one revolution to integrate.",
      "Express a lemon twist over the surface to release citrus oils and drape it over the rim.",
      "Serve immediately."
    ],
    tags: ["irish-whiskey", "jameson", "highball", "soda", "easy", "session", "clean", "in-stock"]
  },
  {
    id: "monkey-gland-botanist",
    name: "Monkey Gland",
    otherNames: "Harry's New York Bar Classic (1920s)",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe / Martini",
    alcoholLevel: "Medium (~16% ABV)",
    alcoholScore: 3,
    tasteProfile: "Fruity, Citrusy, Botanical & Herbaceous Anise Kiss",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 2,
    popularity: 9.2,
    proTip: "Named mockingly after a 1920s medical craze. Sweet orange juice and pomegranate grenadine soften the gin's botanical edge, so Tanqueray is the practical everyday choice here. Save The Botanist for a drier, less modified cocktail where its layered botanicals can take center stage. Père Kermann's Absinthe adds a brief herbal accent without a harsh alcohol burn.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Tanqueray London Dry Gin", substitute: "The Botanist Islay Dry Gin", inventoryId: "tanqueray-gin", ingredientGroup: "gin", preferNonPremium: true },
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Fresh Orange Juice", substitute: "Blood orange juice", inventoryId: "orange-juice" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Pomegranate Grenadine", substitute: "Raspberry Rhapsody syrup", inventoryId: "pomegranate-grenadine" },
      { amountOz: "1 tsp", amountMl: "5 ml", item: "Père Kermann's Absinthe", substitute: "Generic Absinthe", inventoryId: "pere-kermanns-absinthe" }
    ],
    instructions: [
      "Chill a coupe or martini glass with ice.",
      "Combine The Botanist gin, fresh orange juice, pomegranate grenadine, and a teaspoon of Père Kermann's Absinthe in a cocktail shaker.",
      "Fill with plenty of ice blocks and shake vigorously for 12 seconds to aerate the orange juice.",
      "Double strain into the chilled glass.",
      "Garnish with a fresh orange wheel or a brandied cherry."
    ],
    tags: ["gin", "the-botanist", "absinthe", "orange", "grenadine", "prohibition", "classic", "in-stock"]
  },
  {
    id: "obituary-cocktail",
    name: "Obituary Cocktail",
    otherNames: "The Smoky Martini Twist, Arsenic & Old Lace Riff",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Martini / Nick & Nora",
    alcoholLevel: "High (~34% ABV)",
    alcoholScore: 5,
    tasteProfile: "Bone-Dry, Heavy Botanical, Complex Licorice & Icy Clean",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it very cold, then sip slowly as the aromas open.",
    difficulty: 2,
    popularity: 9.0,
    proTip: "A legendary, spirit-forward variant of the Dry Martini. The Botanist's complex floral profile pairs spectacularly with the crisp dryness of Martini vermouth, while a precise quarter-ounce of Père Kermann's Absinthe introduces a haunting anise finish.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "The Botanist Islay Dry Gin", substitute: "Tanqueray London Dry Gin | Monkey 47 Schwarzwald Dry Gin", inventoryId: "the-botanist-gin", ingredientGroup: "gin" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Martini Extra Dry Vermouth", substitute: "Lillet Blanc", inventoryId: "martini-extra-dry" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Père Kermann's Absinthe", substitute: "Generic Absinthe", inventoryId: "pere-kermanns-absinthe" }
    ],
    instructions: [
      "Store your martini or Nick & Nora glass in the freezer for 15 minutes before mixing.",
      "Fill a mixing glass generously with clean, dense ice cubes.",
      "Pour in The Botanist gin, Martini Extra Dry vermouth, and Père Kermann's Absinthe.",
      "Stir gracefully and continuously for 30 to 40 seconds until the vessel is shockingly cold and frosted.",
      "Fine strain cleanly into your frozen glass.",
      "Express a fresh lemon peel twist over the surface to discard, or garnish cleanly with a single green olive."
    ],
    tags: ["gin", "the-botanist", "vermouth", "absinthe", "martini", "spirit-forward", "dry", "in-stock"]
  },
  {
    id: "saketini",
    name: "Saketini",
    otherNames: "Japanese Sake Martini",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Martini / Nick & Nora",
    alcoholLevel: "High (~28% ABV)",
    alcoholScore: 4,
    tasteProfile: "Delicate, Silky Rice Umami, Crisp Botanical & Clean",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it well chilled and enjoy it before it warms.",
    difficulty: 2,
    popularity: 9.3,
    proTip: "A serene, silky twist on the Dry Martini that originated at New York's Nippon Club. Sake replaces or complements vermouth, imparting subtle melon, rice, and gentle floral sweetness that softens the juniper edge of gin. Choya Rokkonshojo Junmai Ginjo gives a delicate aromatic lift, while Kawashima Matsu no Hana lends dry, savory umami.",
    ingredients: [
      { amountOz: "2.5 oz", amountMl: "75 ml", item: "The Botanist Islay Dry Gin", substitute: "Tanqueray London Dry Gin | Monkey 47 Schwarzwald Dry Gin | Absolut Vodka (for Vodka Martini)", inventoryId: "the-botanist-gin", ingredientGroup: "gin" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Choya Rokkonshojo Junmai Ginjo Sake", substitute: "Kawashima Matsu no Hana Junmai Shu Sake", inventoryId: "choya-rokkonshojo-sake", ingredientGroup: "sake" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Expressed Lemon Peel Twist or Cucumber Ribbon", substitute: "Cocktail olive", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Chill a martini or Nick & Nora glass in the freezer for 10 minutes.",
      "Fill a mixing glass with clean, dense ice cubes.",
      "Pour in the gin and sake.",
      "Stir gracefully and steadily for 30 seconds until frosted and thoroughly chilled.",
      "Fine strain into the chilled glass.",
      "Express a lemon peel twist over the surface to release aromatic citrus oils, then discard or set on the rim."
    ],
    tags: ["gin", "sake", "martini", "japanese", "elegant", "clean", "in-stock"]
  },
  {
    id: "black-manhattan",
    name: "Black Manhattan",
    otherNames: "Bourbon & Amaro Nonino Manhattan",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Coupe / Nick & Nora",
    alcoholLevel: "High (~30% ABV)",
    alcoholScore: 5,
    tasteProfile: "Bittersweet, Alpine Herbs, Spiced Rye & Dark Orange",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it very cold and let each slow sip open up.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "Created at Bourbon & Branch in San Francisco, this modern classic swaps out sweet vermouth for Italian Amaro. Amaro Nonino Quintessentia brings silky alpine botanicals, bitter orange peel, and warm baking spices that pair exceptionally with 100-proof rye (Jack Daniel's Bonded Rye or Rittenhouse Straight Rye Whisky) or Jim Beam Black.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Jack Daniel's Bonded Rye", substitute: "Rittenhouse Straight Rye Whisky | Jim Beam Black Aged Bourbon", inventoryId: "jd-bonded-rye", ingredientGroup: "rye-bourbon" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Amaro Nonino Quintessentia", substitute: "Amaro Averna or Campari/Vermouth mix", inventoryId: "amaro-nonino", ingredientGroup: "amaro" },
      { amountOz: "2 dashes", amountMl: "2 dashes", item: "Angostura Bitters", substitute: "Aromatic bitters", inventoryId: "angostura-bitters" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Orange Peel Twist", substitute: "Brandied cherry", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Chill a coupe or Nick & Nora glass.",
      "In a mixing glass filled with ice, combine rye whiskey, Amaro Nonino, and Angostura bitters.",
      "Stir smoothly for 30 seconds until frosty cold and well-integrated.",
      "Strain into the chilled glass.",
      "Express orange peel oils over the surface and drop into the glass."
    ],
    tags: ["whiskey", "rye", "bourbon", "amaro-nonino", "bittersweet", "modern-classic", "spirit-forward", "in-stock"]
  },
  {
    id: "bahama-mama",
    name: "Bahama Mama",
    otherNames: "Nassau Tropical Punch",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Hurricane / Highball",
    alcoholLevel: "Medium (~15% ABV)",
    alcoholScore: 3,
    tasteProfile: "Tropical Coconut, Roasted Coffee Undertone, Rich Rum, Sweet Orange & Pineapple",
    bestMoment: "Best for after dinner or alongside a small dessert, when you’re in an indulgent and unhurried mood. Serve it cold in the suggested glass and sip slowly, like a liquid dessert.",
    difficulty: 4,
    popularity: 9.5,
    proTip: "The secret signature of a true Bahama Mama is the barspoon of coffee liqueur (Kahlúa) combined with coconut rum and dark Jamaican rum — it adds a rich, roasted caramel depth that balances the bright pineapple and orange juices.",
    ingredients: [
      { amountOz: "1 oz", amountMl: "30 ml", item: "Myers's Original Dark Rum", substitute: "Mount Gay Barbados Rum", inventoryId: "myers-dark-rum", ingredientGroup: "dark-rum", preferNonPremium: true },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Bacardi Superior White Rum", substitute: "Any light white rum", inventoryId: "bacardi-superior", ingredientGroup: "white-rum" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Malibu Coconut Rum Liqueur", substitute: "Coconut rum", inventoryId: "malibu-rum", ingredientGroup: "coconut-rum" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Kahlúa Coffee Liqueur", substitute: "Walcher Premium Coffee Liqueur", inventoryId: "kahlua", ingredientGroup: "coffee-liqueur" },
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Pineapple Juice", substitute: "Fresh pineapple juice", inventoryId: "pineapple-juice" },
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Orange Juice", substitute: "Fresh orange juice", inventoryId: "orange-juice" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lime juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Pomegranate Grenadine", substitute: "Raspberry Rhapsody syrup", inventoryId: "pomegranate-grenadine" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Orange Slice & Maraschino Cherry", substitute: "Fresh pineapple wedge or mint sprig", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Fill a cocktail shaker with ice cubes.",
      "Add dark rum, white rum, Malibu coconut rum, Kahlúa, pineapple juice, orange juice, lemon juice, and grenadine.",
      "Shake vigorously for 15 seconds until thoroughly chilled and frothy.",
      "Fill a hurricane or tall highball glass with fresh crushed or cubed ice.",
      "Strain the mixture into the prepared glass.",
      "Garnish with an orange slice and maraschino cherry (or pineapple wedge)."
    ],
    tags: ["rum", "tiki", "tropical", "coconut", "pineapple", "fruity", "in-stock"]
  },
  {
    id: "blood-and-sand",
    name: "Blood and Sand",
    otherNames: "Classic 1930 Savoy Scotch Cocktail, Rudolph Valentino Classic",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Coupe",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Smoky Peat, Ruby Cherry, Herbal Sweet Vermouth & Fresh Orange",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it chilled and take small sips to follow the herbal finish.",
    difficulty: 2,
    popularity: 9.5,
    proTip: "Named after Rudolph Valentino's 1922 bullfighter movie. The equal-parts quartet (Scotch, Cherry Heering, sweet vermouth, orange juice) sounds unconventional, but the sweet dark cherry and citrus meld seamlessly with Johnnie Walker Black's peat smoke. Use freshly squeezed orange juice and shake hard.",
    ingredients: [
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Johnnie Walker Black Label Scotch", substitute: "Any blended Scotch", inventoryId: "jw-black-label", ingredientGroup: "scotch" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Peter Heering Cherry Liqueur", substitute: "Cherry brandy", inventoryId: "cherry-heering" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Martini Rosso Red Vermouth", substitute: "Sweet red vermouth", inventoryId: "martini-rosso" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Orange Juice", substitute: "Strained fresh orange juice", inventoryId: "orange-juice" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Orange Peel Twist", substitute: "Brandied cherry", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Chill a coupe glass in the freezer.",
      "Combine Scotch whisky, Cherry Heering, sweet red vermouth, and fresh orange juice in a shaker with plenty of ice.",
      "Shake vigorously for 12 seconds until thoroughly chilled.",
      "Double strain into the chilled coupe glass.",
      "Express an orange peel twist over the drink and drape on the rim."
    ],
    tags: ["scotch", "cherry-heering", "vermouth", "classic", "savoy", "in-stock"]
  },
  {
    id: "death-in-the-afternoon",
    name: "Death in the Afternoon",
    otherNames: "Hemingway Champagne Cocktail, Absinthe Royale",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Champagne Flute / Coupe",
    alcoholLevel: "Medium-High (~20% ABV)",
    alcoholScore: 4,
    tasteProfile: "Lush Effervescence, Anise & Herbal Grand Wormwood",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it very cold and let each slow sip open up.",
    difficulty: 2,
    popularity: 9.4,
    proTip: "Invented by Ernest Hemingway in 1935: 'Pour one jigger absinthe into a Champagne glass. Add iced Champagne until it attains the proper opalescent milkiness. Drink three to five of these slowly.' The Prosecco activates the louche effect instantly, clouding into a magical green-gold shimmer.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Père Kermann's Absinthe", substitute: "White Sambuca for sweeter profile", inventoryId: "pere-kermanns-absinthe" },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Prosecco", substitute: "Crisp dry sparkling wine or Champagne", inventoryId: "prosecco", ingredientGroup: "prosecco" }
    ],
    instructions: [
      "Pour Père Kermann's Absinthe into a chilled champagne flute or coupe glass.",
      "Slowly top up with icy cold Prosecco.",
      "Watch the sparkling wine trigger the milky opalescent louche effect.",
      "Do not stir; serve immediately."
    ],
    tags: ["absinthe", "prosecco", "sparkling", "hemingway", "louche", "in-stock"]
  },
  {
    id: "bobby-burns",
    name: "Bobby Burns",
    otherNames: "Robert Burns Cocktail, The Savoy 1930 Scotch Manhattan",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Coupe / Nick & Nora",
    alcoholLevel: "High (~29% ABV)",
    alcoholScore: 5,
    tasteProfile: "Smoky Peat, Heather Honey, Spiced Vermouth & Herbal Richness",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it very cold and let each slow sip open up.",
    difficulty: 3,
    popularity: 9.4,
    proTip: "First printed in the 1900 Bishop and Babcock guide and immortalized in Harry Craddock's 1930 Savoy Cocktail Book. It elevates the classic Rob Roy by weaving in Drambuie's Scottish heather honey and herbal spice. Always stirred, never shaken.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Johnnie Walker Black Label Scotch", substitute: "Any blended or peated Scotch", inventoryId: "jw-black-label", ingredientGroup: "scotch" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Martini Rosso Red Vermouth", substitute: "Sweet red vermouth", inventoryId: "martini-rosso" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Drambuie (Honey Scotch Liqueur)", substitute: "Bénédictine or honey syrup", inventoryId: "drambuie", ingredientGroup: "drambuie" },
      { amountOz: "2 dashes", amountMl: "2 dashes", item: "Angostura Bitters", substitute: "Aromatic bitters", inventoryId: "angostura-bitters" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Expressed Lemon Peel Twist", substitute: "Shortbread cookie or lemon twist", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Chill a coupe or Nick & Nora glass.",
      "Combine Scotch whisky, sweet red vermouth, Drambuie, and Angostura bitters in a mixing glass with clean ice cubes.",
      "Stir smoothly for 30 seconds until frosty cold and silky.",
      "Strain into the chilled glass.",
      "Express a fresh lemon peel twist over the surface and discard or float as garnish."
    ],
    tags: ["scotch", "drambuie", "vermouth", "classic", "savoy", "spirit-forward", "in-stock"]
  },
  {
    id: "rob-roy",
    name: "Rob Roy",
    otherNames: "Scotch Manhattan, Waldorf-Astoria 1894 Classic",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Coupe / Nick & Nora",
    alcoholLevel: "High (~30% ABV)",
    alcoholScore: 5,
    tasteProfile: "Rich Peat Smoke, Sweet Botanical Vermouth & Aromatic Spice",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "Created in 1894 at the Waldorf Astoria in New York to celebrate the premiere of an operetta based on Scottish folk hero Rob Roy MacGregor. While a standard Manhattan uses Rye, the Rob Roy uses Scotch — where Johnnie Walker Black's peaty malt richness marries beautifully with sweet red vermouth.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Johnnie Walker Black Label Scotch", substitute: "Any blended Scotch whisky", inventoryId: "jw-black-label", ingredientGroup: "scotch" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Martini Rosso Red Vermouth", substitute: "Sweet red vermouth", inventoryId: "martini-rosso" },
      { amountOz: "2 dashes", amountMl: "2 dashes", item: "Angostura Bitters", substitute: "Aromatic bitters", inventoryId: "angostura-bitters" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Maraschino Cherry or Lemon Twist", substitute: "Expressed lemon peel", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Chill a coupe or Nick & Nora glass.",
      "In a mixing glass filled with ice, combine Scotch whisky, sweet vermouth, and bitters.",
      "Stir smoothly for 30 seconds until deeply chilled and well integrated.",
      "Strain into the chilled glass.",
      "Garnish with a brandied maraschino cherry or an expressed lemon twist."
    ],
    tags: ["scotch", "vermouth", "classic", "manhattan-riff", "spirit-forward", "in-stock"]
  },
  {
    id: "floradora",
    name: "Floradora",
    otherNames: "Broadway 1900s Classic, Raspberry Gin Cooler",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Highball / Collins",
    alcoholLevel: "Low-Medium (~12% ABV)",
    alcoholScore: 2,
    tasteProfile: "Bright Raspberry, Juniper Gin, Spicy Fiery Ginger & Tart Lime",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 3,
    popularity: 9.5,
    proTip: "Created in the early 1900s for the hit Broadway musical 'Florodora', famed for its glamorous chorus line. The pairing of raspberry syrup and fresh lime juice with fiery ginger beer provides a refreshing, spicy-sweet balance that lets Tanqueray's juniper shine.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Tanqueray London Dry Gin", substitute: "The Botanist Islay Dry Gin", inventoryId: "tanqueray-gin", ingredientGroup: "gin", preferNonPremium: true },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Raspberry Rhapsody Flavored Syrup", substitute: "Fresh raspberry puree + simple syrup", inventoryId: "raspberry-rhapsody" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-limes" },
      { amountOz: "3 oz", amountMl: "90 ml", item: "Fever-Tree Premium Ginger Beer", substitute: "Bundaberg Ginger Beer or Schweppes Ginger Soda", inventoryId: "fever-tree-ginger-beer", ingredientGroup: "ginger-beer" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Lime Wheel", substitute: "Fresh raspberries", inventoryId: "fresh-limes" }
    ],
    instructions: [
      "Fill a cocktail shaker with ice cubes.",
      "Add Tanqueray gin, raspberry syrup, and fresh lime juice.",
      "Shake vigorously for 10 seconds to chill.",
      "Strain into a tall highball or Collins glass packed with clean ice.",
      "Top with Fever-Tree ginger beer and stir gently once to lift the berry layer.",
      "Garnish with a fresh lime wheel on the rim."
    ],
    tags: ["gin", "raspberry", "ginger-beer", "broadway", "refreshing", "in-stock"]
  },
  {
    id: "french-blonde",
    name: "French Blonde",
    otherNames: "Parisian Elderflower & Grapefruit Coupe",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe",
    alcoholLevel: "Medium (~16% ABV)",
    alcoholScore: 3,
    tasteProfile: "Floral Elderflower, Bittersweet Grapefruit, Candied Orange & Crisp Botanicals",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it chilled and take small sips to follow the herbal finish.",
    difficulty: 2,
    popularity: 9.5,
    proTip: "An elegant Parisian coupe cocktail that gained immense international fame as Taylor Swift's favorite drink. The combination of Lillet Blanc and St-Germain elderflower balances tart pink grapefruit juice, while botanical gin anchors the cocktail with sophisticated dry structure.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Lillet Blanc", substitute: "Dry white vermouth", inventoryId: "lillet-blanc" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "The Botanist Islay Dry Gin", substitute: "Tanqueray London Dry Gin", inventoryId: "the-botanist-gin", ingredientGroup: "gin" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "St-Germain Elderflower Liqueur", substitute: "Elderflower syrup", inventoryId: "st-germain" },
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Grapefruit Juice / Pink Grapefruit Juice", substitute: "Fresh pink grapefruit juice", inventoryId: "grapefruit-juice" },
      { amountOz: "2 dashes", amountMl: "2 dashes", item: "Fresh Lemon Juice", substitute: "Lemon twist squeeze", inventoryId: "fresh-lemons" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Expressed Lemon Peel Twist", substitute: "Grapefruit peel", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Chill a coupe glass in the freezer.",
      "In a cocktail shaker filled with ice, combine Lillet Blanc, gin, St-Germain, grapefruit juice, and lemon juice.",
      "Shake hard for 12 seconds until frosty and well aerated.",
      "Fine strain into the chilled coupe.",
      "Express a lemon peel twist across the top to release fragrant citrus oils."
    ],
    tags: ["gin", "lillet-blanc", "st-germain", "grapefruit", "floral", "elegant", "in-stock"]
  },
  {
    id: "stengah",
    name: "Stengah",
    otherNames: "Half-and-Half Scotch Soda; Singapore Officers' Mess Highball",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Highball",
    alcoholLevel: "Low-Medium (~15% ABV)",
    alcoholScore: 2,
    tasteProfile: "Smoky Malt Scotch, Light & Refreshing, Crisp Effervescence",
    bestMoment: "Best for a calm evening after the day has slowed down, when you’re in a reflective and unhurried mood. Serve it very cold, then sip slowly as the aromas open.",
    difficulty: 2,
    popularity: 8.5,
    proTip: "The Stengah (Malay for 'half') is an iconic colonial-era drink of British Malaya and Singapore, famously served in the Raffles Hotel Long Bar and British Officers' Messes from the 1900s onward. The name refers to its defining ratio: exactly half Scotch whisky and half soda water. Serve tall, ice-cold, and without garnish — just as the colonial planters did after a long day on the rubber estates. A beautiful historical cocktail with zero fuss.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Johnnie Walker Black Label Scotch Whisky", substitute: "Any blended Scotch whisky", inventoryId: "jw-black-label", ingredientGroup: "scotch" },
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Chang Soda Water", substitute: "Any chilled soda water", inventoryId: "chang-soda-water" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Lemon Peel Twist (optional)", substitute: "Omit for purist style", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Fill a highball glass with large ice cubes.",
      "Pour 1.5 oz of Johnnie Walker Black Label Scotch whisky directly over the ice.",
      "Top with exactly 1.5 oz of chilled Chang soda water — the classic 1:1 'half-and-half' ratio.",
      "Stir gently once with a bar spoon to integrate.",
      "Optionally express a lemon peel over the top and discard — or serve as-is in true Officers' Mess tradition."
    ],
    tags: ["scotch", "soda-water", "singapore", "colonial", "malaya", "highball", "classic", "in-stock"]
  },
  {
    id: "ramos-gin-fizz",
    name: "Ramos Gin Fizz",
    otherNames: "New Orleans Fizz; Singapore Long Bar Gin Fizz",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Highball / Collins",
    alcoholLevel: "Low-Medium (~12% ABV)",
    alcoholScore: 2,
    tasteProfile: "Creamy Citrus, Floral Orange, Silky Frothy Foam & Juniper Finish",
    bestMoment: "Best for after dinner or alongside a small dessert, when you’re in an indulgent and unhurried mood. Serve it cold in the suggested glass and sip slowly, like a liquid dessert.",
    difficulty: 5,
    popularity: 9.4,
    proTip: "Invented in 1888 by Henry C. Ramos at his New Orleans bar, and historically served at the Singapore Long Bar at Raffles Hotel. The secret is the extended shake — at least 60–90 seconds (original recipe required 12 minutes of continuous shaking!) to emulsify the cream and egg white into a thick, cloud-like foam. The orange blossom water is the irreplaceable aromatic heart of this cocktail; a few drops of Cointreau make an excellent modern substitute if unavailable. Strain into a chilled Collins glass with no ice for the classic tall foam cap effect.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Tanqueray London Dry Gin", substitute: "The Botanist Islay Dry Gin", inventoryId: "tanqueray-gin", ingredientGroup: "gin", preferNonPremium: true },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lemon Juice", substitute: null, inventoryId: "fresh-lemons" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: null, inventoryId: "fresh-limes" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Simple Syrup", substitute: "Demerara Syrup (use 0.5 oz)", inventoryId: "simple-syrup" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Heavy Whipping Cream", substitute: "Half-and-half cream", inventoryId: "whipping-heavy-cream" },
      { amountOz: "1", amountMl: "1", item: "Egg White (1 fresh)", substitute: "2 tbsp aquafaba", inventoryId: "egg-white" },
      { amountOz: "3 drops", amountMl: "3 drops", item: "Cointreau (sub for orange blossom water)", substitute: "Orange blossom water if available", inventoryId: "cointreau" },
      { amountOz: "2 oz", amountMl: "60 ml", item: "Chang Soda Water (to top)", substitute: "Any chilled soda water", inventoryId: "chang-soda-water" }
    ],
    instructions: [
      "Combine gin, lemon juice, lime juice, simple syrup, heavy cream, egg white, and 3 drops of Cointreau (or orange blossom water) in a cocktail shaker WITHOUT ice.",
      "Dry shake vigorously for 20–30 seconds to begin emulsifying the cream and egg white.",
      "Add a large scoop of ice and shake again, hard, for at least 60 seconds — the longer, the better the cloud foam.",
      "Strain into a chilled Collins or highball glass with NO ice.",
      "Slowly top with chilled soda water poured down the inside of the glass — the fizz rises the foam above the rim into a tall white cap.",
      "Serve immediately without garnish — the foam cap is the presentation."
    ],
    tags: ["gin", "cream", "egg-white", "fizz", "new-orleans", "singapore", "raffles", "classic", "frothy", "in-stock"]
  },
  {
    id: "midori-splice",
    name: "Midori Splice",
    otherNames: "Melon Coconut Colada; Singapore Bar Favourite",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Highball / Hurricane",
    alcoholLevel: "Low-Medium (~12% ABV)",
    alcoholScore: 2,
    tasteProfile: "Sweet Honeydew Melon, Tropical Coconut & Tangy Pineapple",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it straight away while frosty and aromatic.",
    difficulty: 3,
    popularity: 9.0,
    proTip: "An absolute crowd-pleaser across Singapore, Australian, and Southeast Asian bars since the 1980s. The Midori Splice is essentially a tropical Colada variation that swaps rum for Malibu, making it lighter and sweeter. For a frozen version, blend all ingredients with ice for a slushy tropical split. The vivid electric-green colour makes it a visual showstopper. Serve immediately — the layers of melon and pineapple separate beautifully if left to sit.",
    ingredients: [
      { amountOz: "1 oz", amountMl: "30 ml", item: "Midori Melon Liqueur", substitute: "Any melon liqueur", inventoryId: "midori" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Malibu Coconut Rum Liqueur", substitute: "Coconut cream + white rum", inventoryId: "malibu-rum", ingredientGroup: "coconut-rum" },
      { amountOz: "3 oz", amountMl: "90 ml", item: "Pineapple Juice", substitute: "Mango juice", inventoryId: "pineapple-juice" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Lemon juice", inventoryId: "fresh-limes" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Pineapple Slice or Lime Wheel", substitute: null, inventoryId: "fresh-limes" }
    ],
    instructions: [
      "Fill a highball or hurricane glass with ice cubes.",
      "In a shaker with ice, combine Midori, Malibu, pineapple juice, and lime juice.",
      "Shake well for 10 seconds.",
      "Strain or pour over the ice in the glass.",
      "Garnish with a pineapple slice and lime wheel.",
      "Frozen version: blend all ingredients with 1 cup crushed ice until smooth and pour into a chilled glass."
    ],
    tags: ["midori", "malibu", "pineapple", "coconut", "melon", "tropical", "singapore", "sweet", "in-stock"]
  },
  {
    id: "sakura-martini",
    name: "Sakura Martini",
    otherNames: "Japanese Cherry Blossom Martini; Sake Elderflower Martini",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Martini / Nick & Nora",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Floral Elderflower, Delicate Rice Umami, Crisp Citrus & Soft Botanical",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it well chilled and enjoy it before it warms.",
    difficulty: 3,
    popularity: 9.0,
    proTip: "A Japanese-inspired modern classic that evokes the delicate beauty of cherry blossom season (花見, hanami). The key is balance — sake provides the silky umami base, St-Germain adds floral complexity, and gin gives structure. The Botanist Islay Dry Gin's 22 hand-foraged botanicals pair particularly beautifully with sake's rice elegance. Choya Ginjo Sake is the preferred choice here for its superior aromatic profile. For a fully no-gin version, increase sake to 2.5 oz and double the St-Germain. Serve in a Nick & Nora glass for maximum elegance.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "The Botanist Islay Dry Gin", substitute: "Tanqueray London Dry Gin", inventoryId: "the-botanist-gin", ingredientGroup: "gin" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Choya Rokkonshojo Junmai Ginjo Sake", substitute: "Kawashima Sake", inventoryId: "choya-rokkonshojo-sake", ingredientGroup: "sake" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "St-Germain Elderflower Liqueur", substitute: "Elderflower syrup (reduce to 0.25 oz)", inventoryId: "st-germain" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Fresh Lemon Juice", substitute: "Yuzu juice if available", inventoryId: "fresh-lemons" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Lemon Peel Twist", substitute: "Edible flower or cherry blossom", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Chill a Martini or Nick & Nora glass in the freezer for at least 5 minutes.",
      "In a cocktail shaker filled with ice, combine The Botanist gin, Choya Ginjo sake, St-Germain elderflower liqueur, and lemon juice.",
      "Shake gently for 10 seconds — just enough to chill and blend without over-diluting.",
      "Fine-strain into the chilled glass.",
      "Express a lemon peel over the surface to release its fragrant oils, then drop in or discard.",
      "Serve immediately — the floral aroma is best enjoyed fresh."
    ],
    tags: ["gin", "sake", "st-germain", "floral", "japanese", "martini", "elegant", "spring", "in-stock"]
  },
  {
    id: "peach-sake-fizz",
    name: "Peach Sake Fizz",
    otherNames: "Momo Fizz; Japanese Peach Cocktail",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Highball / Collins",
    alcoholLevel: "Low (~10% ABV)",
    alcoholScore: 2,
    tasteProfile: "Ripe Peach, Silky Rice Umami, Citrus Spritz & Floral Effervescence",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it immediately after topping so the bubbles stay lively.",
    difficulty: 2,
    popularity: 8.8,
    proTip: "Inspired by the wildly popular Japanese bar trend of peach (momo) cocktails, this fizz celebrates the marriage of sake and peach — a combination beloved across Japan, Korea, and Southeast Asian nightlife. Hoffmann Peach Liqueur brings an authentic, sun-ripened stone fruit sweetness that pairs perfectly with Choya Ginjo sake's delicate floral umami. For a creamier 'peach bellini' style, substitute soda water with chilled Prosecco. Serve immediately while effervescent.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Kawashima Sake", substitute: "Choya Rokkonshojo Ginjo Sake", inventoryId: "kawashima-sake", ingredientGroup: "sake", preferNonPremium: true },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Hoffmann Peach Liqueur", substitute: "Peach schnapps", inventoryId: "hoffmann-peach" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lemon Juice", substitute: "Yuzu juice if available", inventoryId: "fresh-lemons" },
      { amountOz: "2 oz", amountMl: "60 ml", item: "Chang Soda Water", substitute: "Fever-Tree Tonic (adds a pleasing bitterness)", inventoryId: "chang-soda-water" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Lemon Slice or Fresh Mint Sprig", substitute: null, inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Fill a highball or Collins glass with ice cubes.",
      "In a cocktail shaker with ice, combine sake, Hoffmann Peach Liqueur, and lemon juice.",
      "Shake gently for 8 seconds to chill.",
      "Strain over fresh ice in the highball glass.",
      "Top with chilled soda water and stir gently once.",
      "Garnish with a lemon slice or fresh mint sprig.",
      "Prosecco variation: replace soda water with 2 oz chilled Prosecco for a Peach Sake Bellini."
    ],
    tags: ["sake", "peach", "fizz", "japanese", "light", "refreshing", "floral", "in-stock"]
  },
  {
    id: "velvet-hammer",
    name: "Velvet Hammer",
    otherNames: "Coffee Cream Dessert Cocktail; Creamy Kahlúa After-Dinner",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Martini / Coupe",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Rich Coffee, Sweet Vanilla Cream, Orange Zest & Silky Smooth Finish",
    bestMoment: "Best for after dinner or alongside a small dessert, when you’re in an indulgent and unhurried mood. Serve it cold in the suggested glass and sip slowly, like a liquid dessert.",
    difficulty: 3,
    popularity: 8.7,
    proTip: "A beloved 1970s after-dinner cocktail that became an enduring staple of Asian hotel bars and Singapore nightlife, later popularised as a chic 'dessert in a glass'. The Velvet Hammer pairs Cointreau's bright orange with the dark richness of Kahlúa coffee liqueur, balanced by luscious heavy cream. Shake hard with plenty of ice for maximum aeration and a velvety, creamy mouthfeel. For a frozen version, blend with ice for a coffee-orange frappé. Add a Frangelico float for a Nutty Velvet Hammer twist.",
    ingredients: [
      { amountOz: "1 oz", amountMl: "30 ml", item: "Cointreau", substitute: "Lumina Triple Sec or Grand Marnier", inventoryId: "cointreau", ingredientGroup: "triple-sec" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Kahlúa Coffee Liqueur", substitute: "Walcher Premium Coffee Liqueur", inventoryId: "kahlua", ingredientGroup: "coffee-liqueur" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Heavy Whipping Cream", substitute: "Half-and-half cream or Baileys", inventoryId: "whipping-heavy-cream" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Freshly Grated Nutmeg or Coffee Bean", substitute: "Cocoa powder dusting", inventoryId: "coffee-beans" }
    ],
    instructions: [
      "Chill a Martini or coupe glass in the freezer.",
      "Combine Cointreau, Kahlúa, and heavy cream in a cocktail shaker filled with ice.",
      "Shake vigorously for 15 seconds until very cold and velvety.",
      "Fine-strain into the chilled Martini or coupe glass.",
      "Garnish with 3 roasted coffee beans floated on the surface, or a dusting of freshly grated nutmeg."
    ],
    tags: ["cointreau", "kahlua", "cream", "coffee", "dessert", "smooth", "classic", "asian-bars", "in-stock"]
  },
  {
    id: "melon-spritz",
    name: "Melon Spritz",
    otherNames: "Midori Prosecco Spritz; Japanese Melon Aperitivo",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Wine Glass / Spritz Glass",
    alcoholLevel: "Low (~10% ABV)",
    alcoholScore: 2,
    tasteProfile: "Sweet Honeydew Melon, Effervescent Bubbles, Crisp Lime & Floral Finish",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 2,
    popularity: 8.9,
    proTip: "The Melon Spritz is a modern Japanese-inspired aperitivo, born from the global love of Midori melon liqueur and the spritz cocktail trend that swept East Asian bars in the 2010s. This vivid emerald-green cocktail is a popular order across Tokyo izakayas, Singapore cocktail bars, and Korean craft cocktail spots. Keep everything ice-cold and pour the Prosecco gently to preserve the bubbles. Chang Lime Soda makes an excellent lower-ABV variant with a tangy citrus lift.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Midori Melon Liqueur", substitute: "Any melon liqueur", inventoryId: "midori" },
      { amountOz: "3 oz", amountMl: "90 ml", item: "Prosecco", substitute: "Any crisp dry sparkling wine", inventoryId: "prosecco", ingredientGroup: "prosecco" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Lemon juice", inventoryId: "fresh-limes" },
      { amountOz: "Splash", amountMl: "Splash", item: "Chang Lime Soda (optional top)", substitute: "Chang Soda Water", inventoryId: "chang-lime-soda" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Lime Wheel", substitute: "Fresh mint sprig", inventoryId: "fresh-limes" }
    ],
    instructions: [
      "Fill a large wine glass or spritz glass with ice cubes.",
      "Pour Midori melon liqueur directly over the ice.",
      "Add fresh lime juice.",
      "Gently pour in ice-cold Prosecco down the side of the glass to preserve the bubbles.",
      "Add a small splash of Chang Lime Soda for extra citrus effervescence if desired.",
      "Stir gently once with a bar spoon.",
      "Garnish with a lime wheel on the rim."
    ],
    tags: ["midori", "prosecco", "spritz", "melon", "japanese", "korean", "light", "bubbly", "aperitivo", "in-stock"]
  },
  {
    id: "peach-soju",
    name: "Peach Soju Highball",
    otherNames: "Korean Peach Soju; 복숭아 소주",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Highball",
    alcoholLevel: "Low-Medium (~11% ABV)",
    alcoholScore: 2,
    tasteProfile: "Luscious Ripe Peach, Smooth Clean Soju, Crisp Citrus & Sparkling Fizz",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it immediately after topping so the bubbles stay lively.",
    difficulty: 2,
    popularity: 9.3,
    proTip: "Flavored fruit soju exploded across South Korea with brands like Chum Churum Soonhari and Jinro Chamisul Peach. Crafting your own fresh highball with real Soju and Hoffmann Peach Liqueur yields a far cleaner, more natural stone-fruit flavor than commercial artificial versions. Topped with chilled Chang Soda Water and fresh lemon juice, this is delightfully refreshing and sessionable.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Soju (Korean Spirit)", substitute: "Absolut Vodka Original Blue", inventoryId: "soju", ingredientGroup: "soju" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Hoffmann Peach Liqueur", substitute: "Peach schnapps", inventoryId: "hoffmann-peach", ingredientGroup: "peach-liqueur" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lemon Juice", substitute: "Fresh lime juice", inventoryId: "fresh-lemons" },
      { amountOz: "2.5 oz", amountMl: "75 ml", item: "Chang Soda Water", substitute: "Any chilled soda water", inventoryId: "chang-soda-water" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Lemon Wheel", substitute: "Mint sprig", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Fill a tall highball glass with fresh ice cubes.",
      "Pour in Soju, Hoffmann Peach Liqueur, and freshly squeezed lemon juice.",
      "Top with chilled Chang Soda Water.",
      "Stir gently once or twice from the bottom up to marry the flavours without losing fizz.",
      "Garnish with a fresh lemon wheel on the rim."
    ],
    tags: ["soju", "peach", "korean", "highball", "fruity", "refreshing", "in-stock"]
  },
  {
    id: "soju-tonic",
    name: "Soju Tonic",
    otherNames: "Korean Sojutonic; 소주토닉",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Highball / Rocks",
    alcoholLevel: "Low-Medium (~10% ABV)",
    alcoholScore: 2,
    tasteProfile: "Clean Botanical Quinine, Crisp Citrus, Gentle Sweet Grain & Effervescent",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 2,
    popularity: 9.4,
    proTip: "Korea's beloved answer to the Gin & Tonic and Japanese Highball. Known as 'Sojutonic' across Seoul izakayas and pochas, the ritual combines Soju with premium tonic water and an abundance of fresh lemon or lime slices. The mild grain sweetness of Soju softens the quinine snap of Fever-Tree tonic, creating a remarkably crisp, food-friendly thirst quencher that pairs extraordinarily well with Korean BBQ and spicy dishes.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Soju (Korean Spirit)", substitute: "Absolut Vodka Original Blue", inventoryId: "soju", ingredientGroup: "soju" },
      { amountOz: "3.5 oz", amountMl: "105 ml", item: "Fever-Tree Premium Indian Tonic Water", substitute: "Any chilled tonic water", inventoryId: "fever-tree-indian-tonic", ingredientGroup: "tonic-water" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lemon Juice", substitute: "Fresh lime juice", inventoryId: "fresh-lemons" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Lemon Wheels", substitute: "Fresh lime wheels", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Fill a highball glass to the brim with fresh ice cubes.",
      "Pour in Soju and freshly squeezed lemon juice.",
      "Slowly top with chilled Fever-Tree Indian Tonic Water down the side of the glass.",
      "Stir gently once with a bar spoon to combine.",
      "Tuck 2 thin lemon wheels down the inside of the glass and serve immediately."
    ],
    tags: ["soju", "tonic-water", "korean", "highball", "citrus", "clean", "refreshing", "in-stock"]
  },
  {
    id: "yakult-soju",
    name: "Yogurt Soju (Yakult Soju)",
    otherNames: "Korean Pocha Yakult Cocktail; 요구르트 소주",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Highball / Tumbler",
    alcoholLevel: "Low (~7% ABV)",
    alcoholScore: 1,
    tasteProfile: "Creamy Probiotic Citrus, Sweet & Tart, Ultra-Smooth & Fizzy",
    bestMoment: "Best for after dinner or alongside a small dessert, when you’re in an indulgent and unhurried mood. Serve it cold in the suggested glass and sip slowly, like a liquid dessert.",
    difficulty: 3,
    popularity: 9.6,
    proTip: "The undisputed cult favourite of Korean pocha (tent bars) and Asian karaoke lounges worldwide! The sweet-tart, creamy flavor of Yakult completely smooths away any alcohol burn from the Soju, while lemon-lime soda provides refreshing effervescence. Traditionally prepared in a 1:1:1 ratio (equal parts Soju, Yakult, and Chilsung Cider / Lemon-Lime Soda). For hot summer nights, blend with ice for a frozen Yakult Soju slushie!",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Soju (Korean Spirit)", substitute: "Absolut Vodka Original Blue (use 1.5 oz)", inventoryId: "soju", ingredientGroup: "soju" },
      { amountOz: "2 oz", amountMl: "60 ml", item: "Yakult Probiotic Fermented Drink", substitute: "Sweetened kefir or probiotic yogurt drink", inventoryId: "yakult" },
      { amountOz: "2 oz", amountMl: "60 ml", item: "Lemon-Lime Soda (or Chang Lime Soda)", substitute: "Chang Soda Water + 0.25 oz simple syrup", inventoryId: "lemon-lime-soda" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Lemon Wheel", substitute: "Fresh mint sprig", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Fill a highball glass or tumbler with ice cubes.",
      "Pour in Soju and chilled Yakult.",
      "Top with chilled lemon-lime soda.",
      "Stir gently to integrate the creamy probiotic layer with the citrus fizz.",
      "Garnish with a fresh lemon wheel on the rim."
    ],
    tags: ["soju", "yakult", "korean", "pocha", "sweet", "creamy", "refreshing", "low-abv", "in-stock"]
  },
  {
    id: "yakult-fizz",
    name: "Yakult Lemon Fizz",
    otherNames: "Taiwanese / Singaporean Yakult Soda Mocktail; 养乐多气泡饮",
    category: "Mocktail",
    baseSpirit: "Non-Alcoholic",
    glassware: "Highball / Tumbler",
    alcoholLevel: "Zero Proof (0.0% ABV)",
    alcoholScore: 1,
    tasteProfile: "Creamy Sweet-Tart Yogurt, Zesty Citrus, Effervescent Fizz & Cooling Mint",
    bestMoment: "Best for an after-dinner treat or a relaxed alcohol-free nightcap, when you’re in an easygoing and inclusive mood. Pour over fresh ice and enjoy it while its fresh flavors are at their brightest.",
    difficulty: 2,
    popularity: 9.5,
    proTip: "A staple across night markets, bubble tea shops, and cafes from Taipei and Hong Kong to Singapore. The pairing of creamy, tangy Yakult with sparkling soda water and fresh lemon juice creates a crisp, effervescent probiotic cooler that is completely irresistible in tropical heat. Serve ice-cold with fresh mint.",
    ingredients: [
      { amountOz: "3 oz", amountMl: "90 ml", item: "Yakult Probiotic Fermented Drink", substitute: "Any cultured probiotic drink", inventoryId: "yakult" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lemon Juice", substitute: "Fresh lime juice", inventoryId: "fresh-lemons" },
      { amountOz: "3 oz", amountMl: "90 ml", item: "Chang Soda Water", substitute: "Any chilled sparkling water", inventoryId: "chang-soda-water" },
      { amountOz: "3 leaves", amountMl: "3 leaves", item: "Fresh Spearmint", substitute: null, inventoryId: "fresh-mint" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Lemon Slice & Fresh Mint Sprig", substitute: null, inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Lightly clap 3 fresh mint leaves to express their aroma and drop into a tall highball glass filled with ice.",
      "Pour in Yakult and fresh lemon juice.",
      "Top with chilled Chang Soda Water.",
      "Stir gently once to lift the creamy probiotic swirls through the sparkling bubbles.",
      "Garnish with a fresh lemon wheel and a vibrant mint sprig."
    ],
    tags: ["yakult", "mocktail", "non-alcoholic", "singapore", "taiwan", "refreshing", "citrus", "fizzy", "in-stock"]
  },
  {
    id: "somaek",
    name: "Somaek (소맥)",
    otherNames: "Korean Soju & Beer; Soju Bomb",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Beer Glass / Pint",
    alcoholLevel: "Low-Medium (~8% ABV)",
    alcoholScore: 2,
    tasteProfile: "Crisp Malt Lager, Clean Silky Grain, Frothy Cascade & Refreshing Snap",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it well chilled and enjoy it before it warms.",
    difficulty: 1,
    popularity: 9.7,
    proTip: "Somaek (a portmanteau of Soju + Maekju, the Korean word for beer) is the ultimate Korean drinking ritual. The classic golden ratio is '3 parts Soju to 7 parts crisp beer'. While crisp Asian lagers are classic, using authentic Bavarian wheat beer (Erdinger Weissbier or Paulaner) yields an extraordinarily rich, creamy, and velvety head that elevates this into a gourmet pocha experience! The party trick: after pouring Soju into the beer, strike the bottom of the glass firmly with a spoon or tap a metal chopstick — this instantly triggers acoustic cavitation, erupting into a cascading vortex of micro-foam throughout the entire glass!",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Soju (Korean Spirit)", substitute: "Kawashima Junmai Sake", inventoryId: "soju", ingredientGroup: "soju" },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Premium Beer (Stella Artois, Erdinger Weissbier, or Paulaner)", substitute: "Stella Artois for classic crisp Somaek, or Erdinger/Paulaner for a creamier head", inventoryId: "beer-lager", ingredientGroup: "beer" }
    ],
    instructions: [
      "Fill a chilled beer glass or pint with 4 oz of cold Erdinger Weissbier or Paulaner.",
      "Pour 1.5 oz of Soju directly into the beer.",
      "Insert a metal spoon or chopsticks and strike the base of the glass to release a sudden rush of frothy micro-bubbles.",
      "Drink immediately in one or two hearty gulps while foaming!"
    ],
    tags: ["soju", "beer", "korean", "ritual", "somaek", "party", "bomb", "in-stock"]
  },
  {
    id: "sake-bomb",
    name: "Sake Bomb",
    otherNames: "Japanese Beer Bomb Shot; 酒ボム",
    category: "Shot",
    baseSpirit: "Liqueur/Wine",
    glassware: "Shot Glass & Pint Glass",
    alcoholLevel: "Low-Medium (~8% ABV)",
    alcoholScore: 2,
    tasteProfile: "Warm Earthy Rice Umami, Crisp Bitter Lager & Effervescent Foam",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 1,
    popularity: 9.6,
    proTip: "An iconic Japanese-American izakaya ritual! A shot glass of sake is balanced across two parallel chopsticks resting on top of a pint glass of beer. The drinkers chant 'Ichi... Ni... San... SAKE BOMB!' and pound the table with both fists until the vibration drops the sake into the beer, erupting in a fountain of foam. Erdinger Weissbier or Paulaner brings complex bready wheat esters that pair marvelously with Kawashima Junmai's clean rice umami.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Kawashima Sake", substitute: "Choya Rokkonshojo Junmai Ginjo Sake", inventoryId: "kawashima-sake", ingredientGroup: "sake", preferNonPremium: true },
      { amountOz: "6 oz", amountMl: "180 ml", item: "Premium Beer (Stella Artois, Erdinger Weissbier, or Paulaner)", substitute: "Stella Artois for a classic crisp lager bomb, or Erdinger/Paulaner", inventoryId: "beer-lager", ingredientGroup: "beer" }
    ],
    instructions: [
      "Fill a pint glass halfway with cold Erdinger Weissbier or Paulaner.",
      "Place two wooden or metal chopsticks parallel across the top rim of the pint glass.",
      "Carefully balance a full shot glass of sake on top of the chopsticks.",
      "Count 'Ichi, Ni, San... SAKE BOMB!' and slam both fists on the table to knock the shot into the beer.",
      "Chug immediately while effervescing vigorously!"
    ],
    tags: ["sake", "beer", "japanese", "shot", "ritual", "party", "bomb", "in-stock"]
  },
  {
    id: "baijiu-sour",
    name: "Baijiu Sour",
    otherNames: "Chinese Baijiu Citrus Sour; 白酒酸酒",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Coupe / Rocks",
    alcoholLevel: "High (~22% ABV)",
    alcoholScore: 4,
    tasteProfile: "Complex Fermented Tropical Fruit, Savory Anise, Tart Lemon & Silky Egg White Foam",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 3,
    popularity: 9.1,
    proTip: "The flagship cocktail bridging traditional Chinese baijiu culture with modern international craft bartending, championed by pioneering cocktail bars in Shanghai (Speak Low), Beijing (Jing-A), and Guangzhou (Hope & Sesame). Baijiu's intense ester-rich aromatics (pineapple, green apple, earthy grain) are brilliantly tamed by fresh lemon juice, sugar, and an egg-white foam cap. A dash of Angostura bitters grounds the exotic florals.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Baijiu (Chinese Grain Spirit)", substitute: "Topanito Mezcal Artesanal (for similarly intense savory-ester complexity)", inventoryId: "baijiu", ingredientGroup: "baijiu" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lime juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Simple Syrup", substitute: "Honey Syrup (3:1)", inventoryId: "simple-syrup" },
      { amountOz: "1", amountMl: "1", item: "Egg White (1 fresh)", substitute: "2 tbsp aquafaba", inventoryId: "egg-white" },
      { amountOz: "2 dashes", amountMl: "2 dashes", item: "Angostura Bitters", substitute: null, inventoryId: "angostura-bitters" }
    ],
    instructions: [
      "Add Baijiu, fresh lemon juice, simple syrup, and egg white to a cocktail shaker without ice.",
      "Dry shake vigorously for 15 seconds to create a silky, emulsified foam.",
      "Add ice cubes and wet shake hard for 12 seconds until frosty cold.",
      "Fine-strain into a chilled coupe glass.",
      "Garnish by dropping 2 dashes of Angostura bitters onto the creamy white foam, dragging a cocktail pick through to create a heart pattern."
    ],
    tags: ["baijiu", "chinese", "sour", "egg-white", "craft", "complex", "spirit-forward"]
  },
  {
    id: "maksa",
    name: "Maksa (막사)",
    otherNames: "Korean Makgeolli & Sprite; Rice Wine Shandy",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Tumbler / Ceramic Bowl",
    alcoholLevel: "Low (~4% ABV)",
    alcoholScore: 1,
    tasteProfile: "Tangy Effervescent Rice Wine, Sweet Lemon-Lime, Creamy & Refreshing",
    bestMoment: "Best for after dinner or alongside a small dessert, when you’re in an indulgent and unhurried mood. Serve it cold in the suggested glass and sip slowly, like a liquid dessert.",
    difficulty: 2,
    popularity: 9.6,
    proTip: "Maksa (막사) is a portmanteau of Makgeolli (막걸리) + Cider/Sprite (사이다) and is South Korea's ultimate casual social drink. Traditionally served cold in shallow yellow-brass or ceramic bowls after outdoor hikes or alongside Korean pancakes (jeon) and spicy barbecue. The golden ratio is 2 parts Makgeolli to 1 part Lemon-Lime Soda (or Chang Lime Soda). Gently invert the Makgeolli bottle before opening to integrate the creamy rice sediment.\n\nPopular 1-Ingredient Makgeolli Variants:\n• Peach Makgeolli (복숭아 막걸리): Add 0.75 oz Hoffmann Peach Liqueur for a luscious ripe stone-fruit craft twist.\n• Yakult Makgeolli (요구르트 막걸리): Swap the soda for chilled Yakult for an ultra-creamy probiotic blend.",
    ingredients: [
      { amountOz: "4 oz", amountMl: "120 ml", item: "Makgeolli (Korean Sparkling Rice Wine)", substitute: "Any unfiltered Korean rice brew", inventoryId: "makgeolli", ingredientGroup: "makgeolli" },
      { amountOz: "2 oz", amountMl: "60 ml", item: "Lemon-Lime Soda", substitute: "Chang Lime Soda or Schweppes Manao Soda", inventoryId: "lemon-lime-soda" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Lemon Wheel", substitute: "Lime wedge", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Gently invert the Makgeolli bottle back and forth 2-3 times to evenly distribute the creamy rice sediment (do not shake vigorously).",
      "Fill a tumbler, highball, or traditional ceramic bowl with fresh ice cubes.",
      "Pour in chilled Makgeolli.",
      "Top with crisp Lemon-Lime Soda (or Chang Lime Soda).",
      "Stir gently once and enjoy immediately."
    ],
    tags: ["makgeolli", "korean", "maksa", "rice-wine", "refreshing", "low-abv", "pocha", "in-stock"]
  },
  {
    id: "honey-makgeolli",
    name: "Honey Makgeolli (꿀막걸리)",
    otherNames: "Korean Honeyed Rice Wine; Kkul Makgeolli",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Tumbler / Ceramic Bowl",
    alcoholLevel: "Low (~5% ABV)",
    alcoholScore: 1,
    tasteProfile: "Floral Wildflower Honey, Tangy Probiotic Rice Wine, Velvety & Gentle Fizz",
    bestMoment: "Best for after dinner or alongside a small dessert, when you’re in an indulgent and unhurried mood. Serve it cold in the suggested glass and sip slowly, like a liquid dessert.",
    difficulty: 3,
    popularity: 9.5,
    proTip: "An absolute culinary craze across Seoul's hip nightlife districts (Hongdae, Gangnam, and Euljiro). Upscale modern pochas serve large wooden or brass bowls of ice-cold Makgeolli swirled with artisanal wild honey. The floral richness of honey harmonizes flawlessly with the natural acidity and creamy fizz of unfiltered rice wine. Squeeze a few drops of fresh lemon juice to brighten the finish.",
    ingredients: [
      { amountOz: "5 oz", amountMl: "150 ml", item: "Makgeolli (Korean Sparkling Rice Wine)", substitute: "Any unfiltered Korean rice brew", inventoryId: "makgeolli", ingredientGroup: "makgeolli" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Honey Syrup (3:1)", substitute: "Pure honey warmed with a splash of water", inventoryId: "honey-syrup" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Fresh Lemon Juice", substitute: null, inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "In a tumbler or shallow bowl, add honey syrup and a squeeze of fresh lemon juice.",
      "Gently tilt and invert the Makgeolli bottle to blend the sediment.",
      "Pour in 5 oz of chilled Makgeolli.",
      "Whisk gently with a spoon until the honey syrup is fully dissolved into the milky rice wine.",
      "Add 2-3 ice cubes and serve cold."
    ],
    tags: ["makgeolli", "honey", "korean", "sweet", "creamy", "pocha", "dessert", "in-stock"]
  },
  {
    id: "bavarian-russ",
    name: "Bavarian Russ (Weissbier Radler)",
    otherNames: "Russ'n Maß; German Wheat Beer Shandy",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Weizen Glass / Beer Stein",
    alcoholLevel: "Low (~3% ABV)",
    alcoholScore: 1,
    tasteProfile: "Bready Wheat & Banana Esters, Crisp Lemon-Lime Citrus, Effervescent & Thirst-Quenching",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it immediately after topping so the bubbles stay lively.",
    difficulty: 1,
    popularity: 9.2,
    proTip: "Originating in Munich during the turbulent 1918 German Revolution (frequented by the communist 'Russians' or workers' councils, giving rise to its name 'Russ'), this is Bavaria's signature summer cooler. Made with authentic Bavarian wheat beer (Erdinger Weissbier or Paulaner Hefe-Weißbier) and Lemon-Lime Soda in equal parts. Always pour the chilled soda first, then gently tilt the glass and pour the cloudy wheat beer down the inside to maintain a gorgeous creamy foam head without bubbling over.",
    ingredients: [
      { amountOz: "6 oz", amountMl: "180 ml", item: "Premium Beer (Erdinger Weissbier or Paulaner)", substitute: "Any crisp wheat beer or German lager", inventoryId: "beer-lager", ingredientGroup: "beer" },
      { amountOz: "6 oz", amountMl: "180 ml", item: "Lemon-Lime Soda", substitute: "Chang Lime Soda or Sprite", inventoryId: "lemon-lime-soda" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Lemon Wheel", substitute: null, inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Chill a tall Weizen glass or beer mug.",
      "Pour chilled Lemon-Lime Soda (or Chang Lime Soda) into the glass first.",
      "Slowly pour Erdinger Weissbier or Paulaner down the side of the tilted glass to marry the two without erupting into excessive foam.",
      "Allow the dense, creamy white foam collar to rise naturally to the rim.",
      "Garnish with a fresh lemon wheel on the rim and enjoy ice-cold."
    ],
    tags: ["beer", "weissbier", "german", "bavarian", "shandy", "radler", "low-abv", "refreshing", "in-stock"]
  },
  {
    id: "hanky-panky",
    name: "Hanky Panky",
    otherNames: "Ada Coleman Savoy Classic (1903)",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe / Nick & Nora",
    alcoholLevel: "High (~29% ABV)",
    alcoholScore: 4,
    tasteProfile: "Botanical Juniper, Rich Sweet Vermouth, Minty Bitter Myrrh & Citrus",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it very cold and let each slow sip open up.",
    difficulty: 2,
    popularity: 9.5,
    proTip: "Created by Ada Coleman at the American Bar in the Savoy Hotel for actor Sir Charles Hawtrey. The key is just 2 dashes (about 0.25 oz or a barspoon) of Fernet-Branca—any more will overpower the botanicals of the gin and vermouth.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Tanqueray London Dry Gin", substitute: "The Botanist Islay Dry Gin", inventoryId: "tanqueray-gin", ingredientGroup: "gin" },
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Martini Rosso Red Vermouth", substitute: "Sweet red vermouth", inventoryId: "martini-rosso", ingredientGroup: "sweet-vermouth" },
      { amountOz: "2 dashes", amountMl: "5 ml", item: "Fernet-Branca", substitute: "Amaro Nonino or Averna with a drop of mint", inventoryId: "fernet-branca", ingredientGroup: "fernet-branca" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Expressed Orange Peel Twist", substitute: "Orange peel", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Add Tanqueray gin, Martini Rosso sweet vermouth, and Fernet-Branca into a mixing glass with plenty of ice.",
      "Stir smoothly for 30 seconds until thoroughly chilled and diluted.",
      "Strain into a chilled coupe or Nick & Nora glass.",
      "Express an orange peel twist over the surface to release fragrant citrus oils, and drop it into the glass."
    ],
    tags: ["gin", "vermouth", "fernet", "savoy", "classic", "spirit-forward", "bittersweet", "in-stock"]
  },
  {
    id: "fernet-con-coca",
    name: "Fernet con Coca",
    otherNames: "Fernando, Fernet Cola; Argentina's National Highball",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Highball / Collins",
    alcoholLevel: "Medium (~12% ABV)",
    alcoholScore: 2,
    tasteProfile: "Effervescent Cola, Peppermint Coolness, Herbaceous Bitter & Caramel",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it chilled and take small sips to follow the herbal finish.",
    difficulty: 1,
    popularity: 9.6,
    proTip: "The undisputed national obsession of Argentina (especially Córdoba). Pour Fernet-Branca over plenty of ice, then gently pour Coca-Cola at a tilt to build a dense, aromatic creamy foam head (known as 'la espuma').",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Fernet-Branca", substitute: "Amaro Averna or Amaro Nonino", inventoryId: "fernet-branca", ingredientGroup: "fernet-branca" },
      { amountOz: "5 oz", amountMl: "150 ml", item: "Coca-Cola", substitute: "Cola", inventoryId: "cola" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Lemon or Lime Wedge", substitute: "Lemon slice", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Fill a tall highball glass to the brim with large ice cubes.",
      "Pour in Fernet-Branca over the ice.",
      "Slowly top with chilled Coca-Cola, tilting the glass to create a thick, aromatic head of foam.",
      "Gently give one light lift with a bar spoon to combine without extinguishing the fizz.",
      "Garnish with a fresh lemon or lime wedge."
    ],
    tags: ["fernet", "cola", "argentina", "highball", "low-effort", "refreshing", "in-stock"]
  },
  {
    id: "montenegroni",
    name: "Montenegroni",
    otherNames: "Monte Negroni, Amaro Montenegro Negroni",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Rocks / Old Fashioned",
    alcoholLevel: "High (~26% ABV)",
    alcoholScore: 4,
    tasteProfile: "Floral Botanicals, Bittersweet Orange, Warming Spices & Velvety Herbal Finish",
    bestMoment: "Best for after dinner or alongside a small dessert, when you’re in an indulgent and unhurried mood. Serve it cold in the suggested glass and sip slowly, like a liquid dessert.",
    difficulty: 2,
    popularity: 9.5,
    proTip: "Swapping Campari for Amaro Montenegro creates a much softer, more approachable, and floral Negroni variant with gentle notes of dried orange peel, vanilla, and coriander that complement Tanqueray gin brilliantly.",
    ingredients: [
      { amountOz: "1 oz", amountMl: "30 ml", item: "Tanqueray London Dry Gin", substitute: "The Botanist Islay Dry Gin", inventoryId: "tanqueray-gin", ingredientGroup: "gin" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Amaro Montenegro", substitute: "Amaro Nonino Quintessentia", inventoryId: "amaro-montenegro", ingredientGroup: "amaro" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Martini Rosso Red Vermouth", substitute: "Sweet red vermouth", inventoryId: "martini-rosso", ingredientGroup: "sweet-vermouth" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Orange Peel Twist", substitute: "Orange slice", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Fill a rocks glass or mixing glass with ice.",
      "Add Tanqueray gin, Amaro Montenegro, and Martini Rosso red vermouth.",
      "Stir smoothly for 25-30 seconds until ice cold.",
      "Strain over fresh ice or a single large rock in a rocks glass.",
      "Express an orange peel over the glass and drop it in."
    ],
    tags: ["gin", "amaro", "montenegro", "negroni", "aperitivo", "bittersweet", "twist"]
  },
  {
    id: "toronto",
    name: "Toronto",
    otherNames: "Fernet Manhattan, Rye & Fernet",
    category: "Cocktail",
    baseSpirit: "Whiskey/Bourbon",
    glassware: "Coupe / Nick & Nora",
    alcoholLevel: "High (~32% ABV)",
    alcoholScore: 5,
    tasteProfile: "Rye Spice, Herbal Bitterness, Caramel & Minty Finish",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it very cold and let each slow sip open up.",
    difficulty: 2,
    popularity: 9.2,
    proTip: "Use only 0.25 oz of Fernet-Branca — it punches far above its volume. The rye's pepper and grain backbone is the star; Fernet adds a herbal, mentholated backbone without overwhelming the spirit. Stir very gently: over-dilution washes out the Fernet's complexity.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Jack Daniel's Bonded Rye", substitute: "Rittenhouse Straight Rye Whisky | Jim Beam Black Bourbon", inventoryId: "jd-bonded-rye", ingredientGroup: "rye-bourbon" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Fernet-Branca", substitute: "Amaro Nonino (less intense)", inventoryId: "fernet-branca", ingredientGroup: "fernet-branca" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Simple Syrup", substitute: "Demerara syrup for deeper caramel", inventoryId: "simple-syrup", ingredientGroup: "simple-syrup" },
      { amountOz: "2 dashes", amountMl: "2 dashes", item: "Angostura Bitters", substitute: "Orange bitters", inventoryId: "angostura-bitters" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Expressed Orange Peel Twist", substitute: "Lemon peel", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Combine rye whiskey, Fernet-Branca, simple syrup, and Angostura bitters in a mixing glass with ice.",
      "Stir smoothly for 25–30 seconds until very cold and properly diluted.",
      "Strain into a chilled coupe or Nick & Nora glass.",
      "Express an orange peel twist over the surface to release fragrant oils, and drop it in."
    ],
    tags: ["whiskey", "rye", "fernet", "classic", "spirit-forward", "bittersweet", "stirred", "in-stock"]
  },
  {
    id: "fernet-shot",
    name: "Fernet-Branca Shot",
    otherNames: "Fernet Digestif, Italian Bitter Shot",
    category: "Shot",
    baseSpirit: "Liqueur/Wine",
    glassware: "Shot Glass",
    alcoholLevel: "High (~39% ABV)",
    alcoholScore: 5,
    tasteProfile: "Medicinal Mint, Bitter Myrrh, Saffron & Herbal Heat",
    bestMoment: "Best for a lively group toast or a playful party round, when you’re in a fun and informal mood. Serve it well chilled, and take time to notice the flavor rather than treating it as a race.",
    difficulty: 1,
    popularity: 9.0,
    proTip: "Served neat and chilled as the definitive Italian after-dinner digestif ritual. Refrigerate the bottle briefly before service for a cleaner, crisper edge. It is an acquired taste — but once it clicks, it clicks.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Fernet-Branca", substitute: "Amaro Nonino (gentler) or Jägermeister (sweeter)", inventoryId: "fernet-branca", ingredientGroup: "fernet-branca" }
    ],
    instructions: [
      "Pour Fernet-Branca into a shot glass.",
      "Serve neat, slightly chilled (from the fridge), or over a single small ice cube.",
      "Sip slowly as a digestif — traditionally served after a heavy meal."
    ],
    tags: ["fernet", "digestif", "shot", "herbal", "bitter", "italian", "neat", "in-stock"]
  },
  {
    id: "fernet-and-mint",
    name: "Fernet & Fresh Mint",
    otherNames: "Fernet con Menta, Argentine Digestif",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Rocks / Old Fashioned",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Cooling Mint, Herbal Bitterness, Saffron & Clean Finish",
    bestMoment: "Best for the quiet moment before dinner or the first round of an evening, when you’re in a curious and conversation-ready mood. Serve it chilled and take small sips to follow the herbal finish.",
    difficulty: 4,
    popularity: 9.1,
    proTip: "A beloved Argentine bar ritual — Fernet-Branca is already rich in natural menthol and mint botanicals, so adding fresh mint amplifies that cooling quality to a spectacular degree. Use crushed ice to give the mint room to perfume the entire drink.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Fernet-Branca", substitute: "Amaro Nonino + a few drops of mint extract", inventoryId: "fernet-branca", ingredientGroup: "fernet-branca" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Simple Syrup", substitute: "Honey syrup for a floral sweetness", inventoryId: "simple-syrup", ingredientGroup: "simple-syrup" },
      { amountOz: "Handful", amountMl: "Handful", item: "Fresh Spearmint Leaves", substitute: "Fresh mint", inventoryId: "fresh-mint", ingredientGroup: "fresh-mint" },
      { amountOz: "Top", amountMl: "Top", item: "Chang Soda Water", substitute: "Still water", inventoryId: "chang-soda-water", ingredientGroup: "soda-water" }
    ],
    instructions: [
      "Lightly muddle fresh mint leaves with simple syrup in a rocks glass — just enough to bruise and release the oils.",
      "Fill the glass with crushed ice.",
      "Pour Fernet-Branca over the mint and ice.",
      "Top gently with a splash of soda water.",
      "Garnish with a fresh sprig of mint and serve with a straw."
    ],
    tags: ["fernet", "mint", "digestif", "argentina", "herbal", "refreshing", "low-effort", "in-stock"]
  },
  {
    id: "brazilian-mule",
    name: "Brazilian Mule",
    otherNames: "Caipirinha Mule, Cachaça Mule",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Copper Mug / Highball",
    alcoholLevel: "Medium (~14% ABV)",
    alcoholScore: 2,
    tasteProfile: "Grassy Cane, Zingy Ginger, Tart Lime & Tropical Brightness",
    bestMoment: "Best for a relaxed sunny gathering, weekend lunch, or easygoing catch-up, when you’re in a playful and carefree mood. Serve it cold over fresh ice and enjoy it while the fruit is vivid.",
    difficulty: 2,
    popularity: 9.1,
    proTip: "The Brazilian cousin of the Moscow Mule: cachaça's fresh sugarcane and herbal notes make it even more tropical than vodka. Use Giffard Cachaça Thoquino for its clean, bright grassy profile — it won't fight the ginger. Squeeze the lime wedge directly into the mug rather than juicing, to get the essential oils from the skin.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Giffard Cachaça Thoquino", substitute: "Bacardi Superior White Rum", inventoryId: "giffard-cachaca-thoquino", ingredientGroup: "cachaca", preferNonPremium: false },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh lime wedges squeezed in", inventoryId: "fresh-limes", ingredientGroup: "fresh-lime" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Simple Syrup (optional)", substitute: "Agave syrup", inventoryId: "simple-syrup", ingredientGroup: "simple-syrup" },
      { amountOz: "Top", amountMl: "~4 oz / 120 ml", item: "Fever-Tree Premium Ginger Beer", substitute: "Bundaberg Ginger Beer", inventoryId: "fever-tree-ginger-beer", ingredientGroup: "ginger-beer" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Lime Wedge & Fresh Mint", substitute: "Lime wheel", inventoryId: "fresh-limes" }
    ],
    instructions: [
      "Fill a copper mug or highball glass with ice cubes.",
      "Squeeze the juice of half a lime directly into the glass.",
      "Pour in Giffard Cachaça Thoquino and simple syrup.",
      "Top with chilled Fever-Tree Ginger Beer and stir gently once from the bottom.",
      "Garnish with a fresh lime wedge and a sprig of mint."
    ],
    tags: ["cachaca", "ginger-beer", "lime", "brazil", "mule", "tropical", "refreshing", "low-effort", "in-stock"]
  },
  {
    id: "batida-de-limao",
    name: "Batida de Limão",
    otherNames: "Brazilian Lime Batida, Batida Paulista",
    category: "Cocktail",
    baseSpirit: "Rum",
    glassware: "Rocks / Lowball",
    alcoholLevel: "Medium (~18% ABV)",
    alcoholScore: 3,
    tasteProfile: "Creamy, Zesty Lime, Tropical Sweetness & Fresh Sugarcane",
    bestMoment: "Best for after dinner or alongside a small dessert, when you’re in an indulgent and unhurried mood. Serve it cold in the suggested glass and sip slowly, like a liquid dessert.",
    difficulty: 2,
    popularity: 9.0,
    proTip: "Batida means 'beaten' or 'shaken' in Portuguese. The key is to shake aggressively for at least 20 seconds — the condensed milk emulsifies with the cachaça to create a velvety, almost milkshake-like texture that is unique to the Brazilian beach bar tradition. Serve immediately while cold and frothy.\n\nNo condensed milk? Substitute 1 oz simple syrup plus 1 oz whipping cream for a similar result.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Giffard Cachaça Thoquino", substitute: "Bacardi Superior White Rum", inventoryId: "giffard-cachaca-thoquino", ingredientGroup: "cachaca", preferNonPremium: false },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Lime Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-limes", ingredientGroup: "fresh-lime" },
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Simple Syrup (or Condensed Milk)", substitute: "Condensed milk (1 oz) for creamier Brazilian-authentic version", inventoryId: "simple-syrup", ingredientGroup: "simple-syrup" }
    ],
    instructions: [
      "Add Giffard Cachaça Thoquino, fresh lime juice, and simple syrup (or condensed milk) into a cocktail shaker.",
      "Fill with ice and shake hard for 20 seconds until the shaker is very cold and frosted.",
      "Strain into a rocks glass filled with fresh ice.",
      "Garnish with a fresh lime wheel on the rim and serve immediately."
    ],
    tags: ["cachaca", "lime", "brazil", "creamy", "tropical", "refreshing", "low-effort", "in-stock"]
  },
  {
    id: "water-lily",
    name: "Water Lily",
    otherNames: "Boccato's Violette Sour",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe / Nick & Nora",
    alcoholLevel: "Medium-High (~24% ABV)",
    alcoholScore: 4,
    tasteProfile: "Floral Violet, Bright Citrus, Orange Zest & Delicate Botanical",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it well chilled and enjoy it before it warms.",
    difficulty: 2,
    popularity: 9.3,
    proTip: "Created in 2007 by Richard Boccato at Little Branch in NYC. Built on the harmonious equal-parts quadrilateral architecture (like the Last Word and Corpse Reviver No. 2), it balances the intense floral sweetness of Crème de Violette with crisp dry gin, Cointreau orange brightness, and fresh lemon. Express an orange peel over the surface for aromatic oils.",
    ingredients: [
      {
        amountOz: "0.75 oz",
        amountMl: "22.5 ml",
        item: "Tanqueray London Dry Gin",
        substitute: "The Botanist Islay Dry Gin",
        inventoryId: "tanqueray-gin",
        ingredientGroup: "gin",
        preferNonPremium: false
      },
      {
        amountOz: "0.75 oz",
        amountMl: "22.5 ml",
        item: "Cointreau",
        substitute: "Lumina Triple Sec or Grand Marnier",
        inventoryId: "cointreau",
        ingredientGroup: "triple-sec",
        preferNonPremium: false
      },
      {
        amountOz: "0.75 oz",
        amountMl: "22.5 ml",
        item: "Giffard Crème de Violette",
        substitute: "Violet floral liqueur",
        inventoryId: "creme-de-violette",
        ingredientGroup: "creme-de-violette",
        preferNonPremium: false
      },
      {
        amountOz: "0.75 oz",
        amountMl: "22.5 ml",
        item: "Fresh Lemon Juice",
        substitute: "Fresh lemon juice",
        inventoryId: "fresh-lemons"
      }
    ],
    instructions: [
      "Chill a coupe or Nick & Nora glass.",
      "Add gin, Cointreau, Giffard Crème de Violette, and freshly squeezed lemon juice into a cocktail shaker with ice.",
      "Shake vigorously for 12 seconds until thoroughly chilled and frosted.",
      "Fine strain into the chilled coupe glass to achieve a translucent periwinkle hue.",
      "Express essential oils from an orange peel over the surface and discard or rest on the rim."
    ],
    tags: ["gin", "cointreau", "violette", "floral", "sour", "modern-classic", "equal-parts"]
  },
  {
    id: "tequila-lime-lagerita",
    name: "Tequila Chelada (Mexican Lager Cooler)",
    otherNames: "Tequila Lime Lagerita, Simple Beerita, Tequila Michelada",
    category: "Cocktail",
    baseSpirit: "Tequila/Mezcal",
    glassware: "Beer Glass / Pint",
    alcoholLevel: "Medium (varies with the beer's ABV)",
    alcoholScore: 3,
    tasteProfile: "Crisp Lager, Bright Lime, Clean Agave & Lively Bubbles",
    bestMoment: "Best for a warm afternoon barbecue or casual game-night with friends, when you want something bright, cold, and easy to sip. Build it in a chilled large beer glass and drink while the lager is still sparkling.",
    difficulty: 1,
    popularity: 8.5,
    proTip: "Beer, lime, and salt is commonly called a Chelada; the Michelada name and seasonings vary by region. Adding tequila makes this a tequila-spiked Mexican lager cooler, in the same broad family as a simple Lagerita or Beerita. Your build has no orange liqueur or added sweetener, so the lager's malt and the tequila's agave carry the balance. Budweiser Magnum's ABV varies by market, so use the label on your can if estimating the finished drink's strength.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Teremana Tequila Blanco", substitute: "Any blanco tequila", inventoryId: "teremana-tequila", ingredientGroup: "tequila" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Lime Juice", substitute: "Freshly squeezed lime juice", inventoryId: "fresh-limes" },
      { amountOz: "16.9 oz", amountMl: "500 ml", item: "Chilled Crisp Lager (Stella Artois or Budweiser Magnum)", substitute: "Any chilled crisp lager", inventoryId: "stella-artois", ingredientGroup: "beer" },
      { amountOz: "To rim", amountMl: "To rim", item: "Coarse Salt", substitute: "Tajín or chili salt", inventoryId: "coarse-salt" }
    ],
    instructions: [
      "Chill a large beer glass and the lager well, then rub the rim with lime and dip it in coarse salt.",
      "Pour the tequila and fresh lime juice into the glass.",
      "Slowly add the Budweiser Magnum, tilting the glass to control the foam.",
      "Stir once gently and serve immediately while cold and fizzy."
    ],
    tags: ["tequila", "beer", "lager", "lime", "chelada", "michelada", "beerita", "lagerita", "refreshing", "in-stock"]
  },
  {
    id: "blue-moon",
    name: "Blue Moon",
    otherNames: "Vintage Violette Sour",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe",
    alcoholLevel: "Medium-High (~25% ABV)",
    alcoholScore: 4,
    tasteProfile: "Crisp Botanical Gin, Fragrant Violet Bloom & Sharp Lemon",
    bestMoment: "Best for a warm afternoon, a sunny lunch, or the first round with friends, when you’re in a bright and sociable mood. Serve it well chilled and enjoy it before it warms.",
    difficulty: 2,
    popularity: 9.1,
    proTip: "The classic mid-century sour sibling to the Aviation—stripping away the Maraschino liqueur so that the pairing between botanical dry gin and floral Crème de Violette shines cleanly against tart lemon. A splash (0.25 oz) of simple syrup can be added if your palate prefers a gentler sour balance.",
    ingredients: [
      {
        amountOz: "2 oz",
        amountMl: "60 ml",
        item: "Tanqueray London Dry Gin",
        substitute: "The Botanist Islay Dry Gin",
        inventoryId: "tanqueray-gin",
        ingredientGroup: "gin",
        preferNonPremium: false
      },
      {
        amountOz: "0.5 oz",
        amountMl: "15 ml",
        item: "Giffard Crème de Violette",
        substitute: "Violet floral liqueur",
        inventoryId: "creme-de-violette",
        ingredientGroup: "creme-de-violette",
        preferNonPremium: false
      },
      {
        amountOz: "0.75 oz",
        amountMl: "22.5 ml",
        item: "Fresh Lemon Juice",
        substitute: "Fresh lemon juice",
        inventoryId: "fresh-lemons"
      }
    ],
    instructions: [
      "Chill a cocktail coupe glass.",
      "Add Tanqueray gin, Giffard Crème de Violette, and fresh lemon juice to a cocktail shaker filled with ice.",
      "Shake vigorously for 10 to 12 seconds until frosted.",
      "Fine strain into the chilled coupe.",
      "Garnish with a lemon twist or brandied maraschino cherry."
    ],
    tags: ["gin", "violette", "floral", "sour", "vintage", "classic"]
  },
  {
    id: "the-spaghett",
    name: "The Spaghett",
    otherNames: "Spagett, Wet City Beer Aperol Spritz",
    category: "Cocktail",
    baseSpirit: "Liqueur/Wine",
    glassware: "Beer Bottle / Pint Glass",
    alcoholLevel: "Low (~5% ABV)",
    alcoholScore: 1,
    tasteProfile: "Crisp Lager, Bittersweet Orange Aperitivo & Bright Lemon",
    bestMoment: "Best for a sunny afternoon, casual patio hangout, or low-ABV first round with friends, when you want something effortless and refreshing. Serve ice-cold straight from the bottle while the carbonation is brisk.",
    difficulty: 1,
    popularity: 8.9,
    proTip: "Created in 2016 by Reed Cahill at Wet City Brewing in Baltimore as a low-brow, built-in-the-bottle riff on the Aperol Spritz using Miller High Life.\n\nVariants:\n• Campari Spaghett (Bitter Spaghett): Swap Aperol for 1 oz Campari (or split 0.5 oz Aperol / 0.5 oz Campari) and pair with a crisp European pilsner like Stella Artois for a drier, punchier bitter edge.\n• Pour slowly down the neck or use a small funnel so the citrus and aperitivo do not cause the beer to foam over.",
    ingredients: [
      { amountOz: "11 oz", amountMl: "325 ml", item: "Ice-Cold Light Lager / Pilsner (Stella Artois or Miller High Life)", substitute: "Any crisp lager (Erdinger / Paulaner)", inventoryId: "stella-artois", ingredientGroup: "beer" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Aperol", substitute: "Campari (for a drier, more bitter Spaghett)", inventoryId: "aperol", ingredientGroup: "aperol" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lemon Juice", substitute: "Generous squeeze from a fresh lemon wedge", inventoryId: "fresh-lemons" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Lemon Wedge", substitute: "Lemon wheel", inventoryId: "fresh-lemons" }
    ],
    instructions: [
      "Open an ice-cold 12 oz (330–355 ml) bottle of crisp light lager and sip or pour off about 1 to 1.5 oz (30–45 ml) to leave headspace in the neck.",
      "Slowly pour in 1 oz (30 ml) of Aperol and 0.5 oz (15 ml) of fresh lemon juice directly into the bottle.",
      "Let any initial fizz settle, then gently swirl or tilt the bottle to combine.",
      "Tuck a fresh lemon wedge into the neck of the bottle and enjoy straight from the bottle—or pour into a chilled pint glass if preferred."
    ],
    tags: ["aperol", "campari", "beer", "lager", "lemon", "spritz", "low-abv", "refreshing", "in-stock"]
  },
  {
    id: "army-and-navy",
    name: "Army & Navy",
    otherNames: "Prohibition Almond Gin Sour",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe / Nick & Nora",
    alcoholLevel: "High (~27% ABV)",
    alcoholScore: 4,
    tasteProfile: "Bold Juniper & Finger Lime, Nutty Almond Orgeat, Tart Lemon & Warm Spice",
    bestMoment: "Best for an unhurried evening aperitif or a thoughtful first round before dinner, when you want a classic sour with rich almond texture and a crisp botanical backbone. Serve up in a chilled coupe and sip while frosty.",
    difficulty: 2,
    popularity: 9.0,
    proTip: "First published in David Embury's 1948 classic 'The Fine Art of Mixing Drinks'. A Navy Strength gin like Four Pillars (58.8% ABV) is the ideal match here: its high proof and bright finger lime, ginger, and turmeric cut cleanly through the silky, nutty richness of orgeat syrup so the drink finishes crisp rather than cloying.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Four Pillars Navy Strength Gin", substitute: "Tanqueray London Dry Gin | The Botanist Islay Dry Gin", inventoryId: "four-pillars-navy-strength-gin", ingredientGroup: "gin" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Orgeat Syrup (Almond)", substitute: "0.5 oz if using a sweeter orgeat", inventoryId: "orgeat-syrup" },
      { amountOz: "2 dashes", amountMl: "2 dashes", item: "Angostura Bitters", substitute: "Aromatic bitters", inventoryId: "angostura-bitters" }
    ],
    instructions: [
      "Chill a coupe or Nick & Nora glass.",
      "Combine Four Pillars Navy Strength Gin, fresh lemon juice, orgeat syrup, and Angostura bitters in a cocktail shaker with ice.",
      "Shake vigorously for 12 seconds until well chilled and lightly frothy.",
      "Double strain into the chilled glass and garnish with a lemon twist."
    ],
    tags: ["gin", "navy-strength", "orgeat", "lemon", "sour", "classic", "prohibition", "in-stock"]
  },
  {
    id: "pegu-club",
    name: "Pegu Club",
    otherNames: "Rangoon Gin Sour (1920s)",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe / Nick & Nora",
    alcoholLevel: "High (~27% ABV)",
    alcoholScore: 4,
    tasteProfile: "Zesty Lime, Candied Orange, Crisp Botanical Gin & Spiced Bitters",
    bestMoment: "Best for a warm evening aperitivo or a lively pre-dinner round, when you want something sharper and drier than a Margarita or White Lady. Serve ice-cold straight up and enjoy while brisk.",
    difficulty: 2,
    popularity: 8.9,
    proTip: "Named after the famous British officers' club in Rangoon (Yangon) in the 1920s, the Pegu Club sits between a Gin Sidecar and a Gimlet. High-proof Four Pillars Navy Strength Gin (58.8% ABV) keeps the gin's juniper, finger lime, and whole-orange notes front and center against Cointreau and fresh lime.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Four Pillars Navy Strength Gin", substitute: "Tanqueray London Dry Gin | The Botanist Islay Dry Gin", inventoryId: "four-pillars-navy-strength-gin", ingredientGroup: "gin" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Cointreau", substitute: "Grand Marnier or Lumina Triple Sec", inventoryId: "cointreau", ingredientGroup: "triple-sec" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lime Juice", substitute: "Fresh lime juice", inventoryId: "fresh-limes" },
      { amountOz: "2 dashes", amountMl: "2 dashes", item: "Angostura Bitters", substitute: "1 dash Angostura + 1 dash orange bitters", inventoryId: "angostura-bitters" }
    ],
    instructions: [
      "Chill a coupe or Nick & Nora glass.",
      "Add gin, Cointreau, fresh lime juice, and Angostura bitters to a shaker filled with ice.",
      "Shake hard for 12 seconds until frosted.",
      "Fine strain into the chilled glass and garnish with a lime wheel or expressed orange peel."
    ],
    tags: ["gin", "navy-strength", "cointreau", "lime", "bitters", "classic", "in-stock"]
  },
  {
    id: "eastside",
    name: "Eastside",
    otherNames: "Cucumber Mint Gin Sour",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Coupe",
    alcoholLevel: "Medium-High (~24% ABV)",
    alcoholScore: 3,
    tasteProfile: "Cooling Cucumber, Fresh Spearmint, Bright Lime & Crisp Juniper",
    bestMoment: "Best for a humid afternoon, sunny terrace, or refreshing reset before dinner, when you want something garden-fresh yet punchy. Serve double-strained into a frosted coupe while the aromatics are vivid.",
    difficulty: 2,
    popularity: 9.1,
    proTip: "Created by George Delgado at Libation in New York as a cucumber-infused riff on the Southside. Four Pillars Navy Strength Gin's 58.8% ABV and native finger lime + ginger botanicals prevent the delicate cucumber and mint from tasting watered down.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Four Pillars Navy Strength Gin", substitute: "Tanqueray London Dry Gin | The Botanist Islay Dry Gin", inventoryId: "four-pillars-navy-strength-gin", ingredientGroup: "gin" },
      { amountOz: "1 oz", amountMl: "30 ml", item: "Fresh Lime Juice", substitute: "Fresh lime juice", inventoryId: "fresh-limes" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Simple Syrup", substitute: "Rich simple syrup", inventoryId: "simple-syrup" },
      { amountOz: "3 slices", amountMl: "3 slices", item: "Japanese Cucumber (Fresh)", substitute: "English cucumber slices", inventoryId: "fresh-cucumber" },
      { amountOz: "6-8 leaves", amountMl: "6-8 leaves", item: "Fresh Spearmint Leaves", substitute: "Fresh mint sprigs", inventoryId: "fresh-mint" }
    ],
    instructions: [
      "Chill a coupe glass.",
      "Gently muddle the Japanese cucumber slices and simple syrup in the bottom of a cocktail shaker.",
      "Add Four Pillars Navy Strength Gin, fresh lime juice, and fresh spearmint leaves, then fill with ice.",
      "Shake vigorously for 12 seconds and double strain through a fine-mesh strainer into the chilled coupe.",
      "Garnish with a thin cucumber ribbon or fresh mint leaf."
    ],
    tags: ["gin", "navy-strength", "cucumber", "mint", "lime", "refreshing", "modern-classic", "in-stock"]
  },
  {
    id: "navy-strength-ginger-mule",
    name: "Navy Strength Ginger Mule",
    otherNames: "Four Pillars Ginger Mule",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Highball",
    alcoholLevel: "Medium (~14% ABV)",
    alcoholScore: 2,
    tasteProfile: "Fiery Ginger, Native Finger Lime, Bright Citrus & Peppery Botanicals",
    bestMoment: "Best for a warm-weather sundowner or easygoing Friday evening catch-up, when you want a crisp, spicy highball with real botanical backbone. Serve tall over plenty of ice while the ginger beer is brisk.",
    difficulty: 1,
    popularity: 8.9,
    proTip: "Recommended by Four Pillars Distillery to showcase Navy Strength Gin's 58.8% ABV, fresh ginger, and turmeric botanicals against fiery ginger beer. If using Fever-Tree Ginger Beer, stir gently once from the bottom so carbonation stays sharp.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Four Pillars Navy Strength Gin", substitute: "Tanqueray London Dry Gin | The Botanist Islay Dry Gin", inventoryId: "four-pillars-navy-strength-gin", ingredientGroup: "gin" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh squeezed lime juice", inventoryId: "fresh-limes" },
      { amountOz: "2 dashes", amountMl: "2 dashes", item: "Angostura Bitters", substitute: "Aromatic bitters", inventoryId: "angostura-bitters" },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Fever-Tree Premium Ginger Beer", substitute: "Bundaberg Ginger Beer", inventoryId: "fever-tree-ginger-beer", ingredientGroup: "ginger-beer" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Spearmint Sprig & Lime Wedge", substitute: "Lime wheel", inventoryId: "fresh-mint" }
    ],
    instructions: [
      "Fill a tall highball glass with fresh ice cubes.",
      "Pour in Four Pillars Navy Strength Gin, fresh lime juice, and Angostura bitters.",
      "Top with chilled ginger beer and stir gently once from the bottom to combine.",
      "Garnish with a lime wedge and a fresh mint sprig."
    ],
    tags: ["gin", "navy-strength", "ginger-beer", "lime", "highball", "refreshing", "in-stock"]
  },
  {
    id: "gin-gin-mule",
    name: "Gin-Gin Mule",
    otherNames: "Pegu Club Ginger Mint Gin Mule",
    category: "Cocktail",
    baseSpirit: "Gin",
    glassware: "Highball",
    alcoholLevel: "Medium (~15% ABV)",
    alcoholScore: 2,
    tasteProfile: "Zesty Lime, Cooling Spearmint, Spicy Ginger Beer & Punchy Juniper",
    bestMoment: "Best for a lively backyard gathering or humid afternoon, when you want something brighter and more aromatic than a Moscow Mule. Serve immediately over cracked or cubed ice while the mint aroma is fresh.",
    difficulty: 2,
    popularity: 9.2,
    proTip: "Created by Audrey Saunders at Bemelmans Bar in New York as a cross between a Moscow Mule and a Mojito. Four Pillars Navy Strength Gin's 58.8% ABV and native finger lime + ginger botanicals cut right through the mint and ginger beer.",
    ingredients: [
      { amountOz: "1.5 oz", amountMl: "45 ml", item: "Four Pillars Navy Strength Gin", substitute: "Tanqueray London Dry Gin | The Botanist Islay Dry Gin", inventoryId: "four-pillars-navy-strength-gin", ingredientGroup: "gin" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lime Juice", substitute: "Fresh lime juice", inventoryId: "fresh-limes" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Simple Syrup", substitute: "Rich simple syrup", inventoryId: "simple-syrup" },
      { amountOz: "6-8 leaves", amountMl: "6-8 leaves", item: "Fresh Spearmint Leaves", substitute: "Fresh mint sprigs", inventoryId: "fresh-mint" },
      { amountOz: "3 oz", amountMl: "90 ml", item: "Fever-Tree Premium Ginger Beer", substitute: "Bundaberg Ginger Beer", inventoryId: "fever-tree-ginger-beer", ingredientGroup: "ginger-beer" }
    ],
    instructions: [
      "Gently muddle the fresh mint leaves with simple syrup and lime juice in a cocktail shaker.",
      "Add Four Pillars Navy Strength Gin and ice, then shake hard for 10 seconds.",
      "Strain into a highball glass filled with fresh ice.",
      "Top with chilled ginger beer, stir gently once, and garnish with a slapped mint sprig."
    ],
    tags: ["gin", "navy-strength", "mint", "ginger-beer", "lime", "modern-classic", "refreshing", "in-stock"]
  },
  {
    id: "white-dog-sour",
    name: "White Dog Sour",
    otherNames: "Prohibition Moonshine Sour",
    category: "Cocktail",
    baseSpirit: "Whiskey",
    glassware: "Coupe / Rocks",
    alcoholLevel: "Medium-High (~21% ABV)",
    alcoholScore: 3,
    tasteProfile: "Sweet Corn Grain, Crisp Lemon, Silky Foam & Aromatic Bitters",
    bestMoment: "Best for an unhurried evening drink when you want to explore unaged grain whiskey in a familiar, silky-smooth sour format. Serve freshly shaken and sip while the foam cap is thick and aromatic.",
    difficulty: 2,
    popularity: 8.6,
    proTip: "Unaged moonshine (white dog) has no barrel oak tannins, so it behaves like a rustic, sweet-corn white spirit. A thorough dry shake with egg white followed by a cold wet shake tames the 93-proof warmth and lets the clean grain sweetness shine.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Moonshine Original Unaged Grain Spirit 93 Proof", substitute: "Jim Beam Black Bourbon", inventoryId: "moonshine-original", ingredientGroup: "moonshine" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Simple Syrup", substitute: "Honey syrup (3:1)", inventoryId: "simple-syrup" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Egg White (or Aquafaba)", substitute: "Omit for a crisp non-foamy sour", inventoryId: "egg-white" },
      { amountOz: "3 drops", amountMl: "3 drops", item: "Angostura Bitters", substitute: "Aromatic bitters", inventoryId: "angostura-bitters" }
    ],
    instructions: [
      "Add moonshine, fresh lemon juice, simple syrup, and egg white to a shaker without ice.",
      "Dry shake vigorously for 10 seconds to build a dense foam.",
      "Add ice and shake hard for 12–15 seconds until well chilled.",
      "Double strain into a chilled coupe or rocks glass over fresh ice, and dot the foam with Angostura bitters."
    ],
    tags: ["moonshine", "whiskey", "unaged", "sour", "egg-white", "lemon", "in-stock"]
  },
  {
    id: "mountain-mule",
    name: "Mountain Mule",
    otherNames: "Moonshine Ginger Highball",
    category: "Cocktail",
    baseSpirit: "Whiskey",
    glassware: "Highball",
    alcoholLevel: "Medium (~14% ABV)",
    alcoholScore: 2,
    tasteProfile: "Sweet Corn Spirit, Fiery Ginger Beer, Tart Lime & Crisp Spice",
    bestMoment: "Best for a casual evening hangout or weekend barbecue, when you want a punchy, effervescent highball that opens up unaged grain aromas. Serve ice-cold in a tall glass.",
    difficulty: 1,
    popularity: 8.7,
    proTip: "Effervescent ginger beer and fresh lime lift the sweet corn notes of 93-proof unaged moonshine while keeping the finish clean and refreshing. Add 2 dashes of Angostura bitters on top for extra spice.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Moonshine Original Unaged Grain Spirit 93 Proof", substitute: "Jameson Irish Whiskey", inventoryId: "moonshine-original", ingredientGroup: "moonshine" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Fresh Lime Juice", substitute: "Fresh lime juice", inventoryId: "fresh-limes" },
      { amountOz: "4 oz", amountMl: "120 ml", item: "Fever-Tree Premium Ginger Beer", substitute: "Bundaberg Ginger Beer", inventoryId: "fever-tree-ginger-beer", ingredientGroup: "ginger-beer" },
      { amountOz: "2 dashes", amountMl: "2 dashes", item: "Angostura Bitters", substitute: "Aromatic bitters", inventoryId: "angostura-bitters" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Spearmint Sprig & Lime Wedge", substitute: "Lime wheel", inventoryId: "fresh-mint" }
    ],
    instructions: [
      "Fill a tall highball glass completely with ice cubes.",
      "Pour in the unaged moonshine and fresh lime juice.",
      "Top with chilled ginger beer and stir gently once from bottom to top.",
      "Float 2 dashes of Angostura bitters on top and garnish with a lime wedge and fresh mint sprig."
    ],
    tags: ["moonshine", "whiskey", "unaged", "ginger-beer", "lime", "highball", "refreshing", "in-stock"]
  },
  {
    id: "blackberry-moonshine-sour",
    name: "Blackberry Moonshine Sour",
    otherNames: "Bramble Moonshine Sour",
    category: "Cocktail",
    baseSpirit: "Whiskey",
    glassware: "Rocks / Old Fashioned",
    alcoholLevel: "Medium-High (~20% ABV)",
    alcoholScore: 3,
    tasteProfile: "Jammy Wild Blackberry, Sweet Corn Grain & Bright Tart Lemon",
    bestMoment: "Best for a relaxed weekend afternoon or casual get-together, when you want a vibrant, berry-driven sour with rustic grain warmth underneath. Serve over fresh ice.",
    difficulty: 1,
    popularity: 8.8,
    proTip: "Rich wild blackberry liqueur (Giffard Crème de Mûre) naturally complements the sweet-corn backbone of unaged 93-proof moonshine, rounding out its spirited edge into a juicy, balanced sour.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Moonshine Original Unaged Grain Spirit 93 Proof", substitute: "Jim Beam Black Bourbon", inventoryId: "moonshine-original", ingredientGroup: "moonshine" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Giffard Crème de Mûre (Blackberry Liqueur)", substitute: "L'Heritier Guyot Crème de Cassis", inventoryId: "creme-de-mure" },
      { amountOz: "0.75 oz", amountMl: "22.5 ml", item: "Fresh Lemon Juice", substitute: "Fresh lemon juice", inventoryId: "fresh-lemons" },
      { amountOz: "0.5 oz", amountMl: "15 ml", item: "Simple Syrup", substitute: "Honey syrup (3:1)", inventoryId: "simple-syrup" }
    ],
    instructions: [
      "Combine moonshine, Crème de Mûre, fresh lemon juice, and simple syrup in a shaker with ice.",
      "Shake vigorously for 12 seconds until well chilled.",
      "Strain into a rocks glass filled with fresh ice.",
      "Garnish with a lemon wheel."
    ],
    tags: ["moonshine", "whiskey", "unaged", "blackberry", "creme-de-mure", "lemon", "sour", "in-stock"]
  },
  {
    id: "white-dog-old-fashioned",
    name: "White Dog Old Fashioned",
    otherNames: "Unaged Corn Spirit Old Fashioned",
    category: "Cocktail",
    baseSpirit: "Whiskey",
    glassware: "Rocks / Old Fashioned",
    alcoholLevel: "High (~34% ABV)",
    alcoholScore: 4,
    tasteProfile: "Toasted Demerara, Sweet Corn Grain, Aromatic Spice & Orange Oil",
    bestMoment: "Best for a quiet nightcap or tasting session when you want to appreciate the pure corn and grain character of unaged moonshine softened by demerara and bitters. Stir well and sip slowly.",
    difficulty: 1,
    popularity: 8.4,
    proTip: "Because unaged grain spirit lacks barrel-aged caramel and vanillin, using rich 2:1 Demerara syrup instead of white simple syrup supplies the missing molasses warmth while preserving the bright, sweet-corn distillate.",
    ingredients: [
      { amountOz: "2 oz", amountMl: "60 ml", item: "Moonshine Original Unaged Grain Spirit 93 Proof", substitute: "Jim Beam Black Bourbon", inventoryId: "moonshine-original", ingredientGroup: "moonshine" },
      { amountOz: "0.25 oz", amountMl: "7.5 ml", item: "Demerara Syrup (2:1 Rich Syrup)", substitute: "Simple syrup or maple/agave syrup", inventoryId: "demerara-syrup", ingredientGroup: "old-fashioned-sweetener" },
      { amountOz: "2 dashes", amountMl: "2 dashes", item: "Angostura Bitters", substitute: "Aromatic bitters", inventoryId: "angostura-bitters" },
      { amountOz: "Garnish", amountMl: "Garnish", item: "Fresh Orange Peel", substitute: "Lemon twist", inventoryId: "fresh-oranges" }
    ],
    instructions: [
      "Add Demerara syrup, Angostura bitters, and moonshine to a mixing glass or rocks glass.",
      "Add a large ice block (or dense ice cubes) and stir gently for 20–25 seconds until chilled and lightly diluted.",
      "Express a fresh orange peel over the surface and drop it into the glass."
    ],
    tags: ["moonshine", "whiskey", "unaged", "old-fashioned", "spirit-forward", "bitters", "in-stock"]
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { INVENTORY_CATEGORIES, INVENTORY_LAST_UPDATED, INVENTORY_SYNC_VERSION, INVENTORY_UPDATE_OVERRIDES, DEFAULT_INVENTORY, DEFAULT_DRINKS, INGREDIENT_GROUPS };
}

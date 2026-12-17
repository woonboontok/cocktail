/* Curated, purpose-led tasting journeys for newcomers and experienced drinkers. */
(function (root) {
  "use strict";

  const JOURNEY_COURSES = [
    {
      key: "opening",
      title: "Open the palate",
      purpose: "Begin with a lighter aperitif or crisp opener. It wakes the palate and sets an easy, unhurried pace."
    },
    {
      key: "brightener",
      title: "Find the bright line",
      purpose: "Move into citrus, ginger, or lively acidity. This course shows how brightness and texture create a crisp change of pace."
    },
    {
      key: "feature",
      title: "Choose the feature pour",
      purpose: "Make this the centre of the journey: a balanced, expressive drink worth slowing down to savour."
    },
    {
      key: "slow-sip",
      title: "Slow the pace",
      purpose: "Shift toward deeper spirit character or unhurried structure. Give the aroma and dilution time to unfold."
    },
    {
      key: "soft-landing",
      title: "Land on something soft",
      purpose: "Close the core flight with a rounder, velvety, or fruit-cushioned profile that feels like a final chapter rather than another opener."
    },
    {
      key: "reset",
      title: "Reset with zero proof",
      purpose: "Give the palate a real pause with a crisp, alcohol-free drink before deciding whether to continue."
    },
    {
      key: "digestif",
      title: "Finish with a digestif-style sip",
      purpose: "If you want one last small pour, choose a contemplative close with warmth, herbal depth, or a lingering finish."
    }
  ];

  const COURSE_PLANS = {
    "1": [2],
    "2": [0, 2],
    "3": [0, 2, 4],
    "4": [0, 1, 2, 4],
    "5": [0, 1, 2, 3, 4],
    open: [0, 1, 2, 3, 4, 5, 6]
  };

  const MOCKTAIL_ALCOHOLIC_ALTERNATIVES = {
    "cucumber-mint-cooler": "southside",
    "rosemary-grapefruit-spritzer": "paloma",
    "sunset-sparkler": "cosmopolitan",
    "virgin-gin-tonic": "classic-gin-and-tonic",
    "virgin-strawberry-daiquiri": "daiquiri",
    "raspberry-lime-rickey": "floradora",
    "virgin-pina-colada": "pina-colada",
    "virgin-mojito": "mojito",
    "pomegranate-ginger-spritz": "el-diablo",
    "spiced-apple-cider": "fireball-old-fashioned",
    cinderella: "mai-tai",
    "mango-mule": "moscow-mule",
    "yakult-fizz": "yakult-soju",
    gunner: "dark-n-stormy",
    "shirley-temple": "tequila-sunrise",
    "coconut-lime-mocktail": "batida-de-limao",
    "virgin-apple-martini": "lemon-drop-martini",
    "faux-mopolitan": "cosmopolitan",
    "virgin-mary": "bloody-mary",
    "virgin-mai-tai": "mai-tai",
    "virgin-moscow-mule": "moscow-mule",
    "lemon-berry-fizz": "bramble",
    "safe-sex-on-the-beach": "sex-on-the-beach",
    "arnold-palmer": "bourbon-and-ginger"
  };

  const JOURNEY_PURPOSES = {
    unwind: {
      label: "Unwind after work",
      description: "Ease out of the day with a slower, softer arc.",
      drinks: {
        beginner: [
          { drinkId: "americano", note: "The Americano cushions bitter orange with sweet vermouth and soda, so the first sip feels light and unhurried." },
          { drinkId: "whiskey-sour", note: "Fresh lemon lifts the bourbon oak into a clean, velvety citrus bridge between aperitif and evening pours." },
          { drinkId: "bourbon-renewal", note: "A lesser-known modern classic: blackcurrant cassis and lemon wrap around bourbon for a jammy, expressive centerpiece." },
          { drinkId: "old-fashioned", note: "Take small sips of the Old Fashioned and revisit it as the ice slowly opens the whiskey and aromatic bitters." },
          { drinkId: "white-russian", note: "Coffee liqueur and cream bring a familiar, dessert-like landing; enjoy it slowly while it stays cold." },
          { drinkId: "cucumber-mint-cooler", note: "Crisp cucumber, cool mint, and bubbles clear the palate cleanly before you decide on a final pour." },
          { drinkId: "french-connection", note: "Cognac and amaretto make a simple, warm final sip over ice, letting the toasted almond aroma lead." }
        ],
        advanced: [
          { drinkId: "negroni", note: "Use the Negroni to compare gin botanicals, sweet vermouth, and bitter orange as a little dilution softens the edges." },
          { drinkId: "pisco-sour", note: "Floral grape pisco and tart lime meet silky egg-white foam; notice how the bitters change the nose on each sip." },
          { drinkId: "paper-plane", note: "Equal parts bourbon, Amaro Nonino, Aperol, and lemon deliver a bittersweet, caramel-herbal balance worth savouring." },
          { drinkId: "black-manhattan", note: "Swapping sweet vermouth for Averna amaro turns the Manhattan darker, spicier, and deeply suited to a slow evening." },
          { drinkId: "velvet-hammer", note: "A rare, retro nightcap: coffee liqueur, Cointreau, and cream fold into a smooth, orange-scented velvet finish." },
          { drinkId: "rosemary-grapefruit-spritzer", note: "Woody rosemary and tart pink grapefruit reset the palate with bright bitterness and zero alcohol." },
          { drinkId: "hanky-panky", note: "Let the measured dash of Fernet-Branca sit behind the gin and vermouth to lengthen the herbal finish without dominating." }
        ]
      }
    },
    quick: {
      label: "Quick drink",
      description: "A single, clear choice for a short pause. Pick one course and savour it at an easy pace.",
      drinks: {
        beginner: [
          { drinkId: "aperol-spritz", note: "Three ingredients built straight in the glass: bittersweet orange, Prosecco, and soda for an effortless opener." },
          { drinkId: "navy-strength-ginger-mule", note: "Four ingredients built over ice: Four Pillars Navy Strength Gin's finger lime and ginger botanicals cut right through fiery ginger beer." },
          { drinkId: "gimlet", note: "Sharp lime and botanical gin in a focused, three-ingredient pour that rewards a short, unhurried pause." },
          { drinkId: "godmother", note: "A rarely ordered two-ingredient classic: clean vodka softens sweet amaretto into a quick, warming sip over ice." },
          { drinkId: "nutty-irishman", note: "Built straight over ice with Irish cream and Frangelico for a fast, roasted-hazelnut dessert pour." },
          { drinkId: "sunset-sparkler", note: "Orange, cranberry, grenadine, and fizz give you a bright, zero-proof reset with almost no prep." },
          { drinkId: "rusty-nail", note: "Just Scotch and Drambuie stirred over ice—honeyed heather spice and gentle smoke in a classic two-pour finish." }
        ],
        advanced: [
          { drinkId: "kir-royale", note: "Crème de cassis and chilled sparkling wine make a crisp, one-step aperitif with tart blackcurrant depth." },
          { drinkId: "daiquiri", note: "Rum, fresh lime, and sugar shaken hard—a fast benchmark that shows how balance alone carries a drink." },
          { drinkId: "saketini", note: "A rare, silky martini riff: Junmai Ginjo sake softens London Dry gin into a delicate, umami-laced pour." },
          { drinkId: "dry-martini", note: "Stirred icy cold with dry vermouth, this is the purest quick study in botanical aroma and dilution." },
          { drinkId: "lawrenny-ready-espresso-martini", note: "Pour straight over ice or shake briefly for a toasted wattleseed and cold-brew espresso nightcap in under a minute." },
          { drinkId: "virgin-gin-tonic", note: "Bitter quinine tonic, rosemary, and citrus deliver grown-up structure in a zero-proof glass." },
          { drinkId: "fernet-con-coca", note: "Argentina's beloved two-ingredient classic: herbal, minty Fernet-Branca lengthened by caramel cola fizz." }
        ]
      }
    },
    refresh: {
      label: "Thirst-quenching",
      description: "Lean toward tall, bright, sparkling drinks; keep water alongside your cocktail.",
      drinks: {
        beginner: [
          { drinkId: "stengah", note: "A rare colonial-era highball: light Scotch and chilled soda water over plenty of ice for a crisp, dry start." },
          { drinkId: "mountain-mule", note: "93-proof unaged moonshine meets tart lime and fiery ginger beer for a snappy, grain-forward highball." },
          { drinkId: "paloma", note: "Tart grapefruit soda, fresh lime, and a pinch of salt make tequila bright, snappy, and endlessly refreshing." },
          { drinkId: "pineapple-cooler", note: "Juicy pineapple, spiced rum, mint, and ginger fizz slow the pace while keeping every sip tropical and light." },
          { drinkId: "peach-sake-fizz", note: "A delicate, rare spritz combining ripe peach, silky sake, and citrus bubbles for a soft, airy landing." },
          { drinkId: "raspberry-lime-rickey", note: "Sharp lime, raspberry, and high carbonation give your palate a lively, alcohol-free recharge." },
          { drinkId: "irish-whiskey-highball", note: "Smooth Irish whiskey lengthened with cold soda and a lemon twist makes a clean, light finish." }
        ],
        advanced: [
          { drinkId: "melon-spritz", note: "A bright, uncommon aperitivo: honeydew Midori lifted by crisp Prosecco and fresh lime." },
          { drinkId: "gin-gin-mule", note: "Audrey Saunders's modern classic: Four Pillars Navy Strength Gin, muddled spearmint, fresh lime, and spicy ginger beer." },
          { drinkId: "paloma-mezcal", note: "Woodsmoke mezcal cuts through tart pink grapefruit and salt, adding savory depth to a tall fizz." },
          { drinkId: "brazilian-mule", note: "Grassy cachaça steps in for vodka, giving this ginger-and-lime mule an aromatic sugarcane lift." },
          { drinkId: "pisco-punch", note: "San Francisco's 19th-century classic: floral grape pisco, pineapple, and citrus meet in a silky, cooling pour." },
          { drinkId: "virgin-mojito", note: "Notice how bruised mint aroma, sharp lime, and soda create a complete, crisp zero-proof pause." },
          { drinkId: "classic-gin-and-tonic", note: "Bitter quinine and bright botanicals over clear ice give a brisk, palate-cleansing final highball." }
        ]
      }
    },
    solo: {
      label: "A quiet moment alone",
      description: "A personal tasting with room to notice aroma, texture, and how the drink changes in the glass.",
      drinks: {
        beginner: [
          { drinkId: "french-blonde", note: "Elderflower, grapefruit, and gin open softly, letting floral and citrus aromatics greet you first." },
          { drinkId: "bees-knees", note: "Wildflower honey rounds out tart lemon and juniper gin—sip slowly to taste how honey coats the palate." },
          { drinkId: "white-dog-sour", note: "A Prohibition-style sour showcasing 93-proof unaged moonshine—silky egg-white foam tames the heat and highlights sweet corn." },
          { drinkId: "godfather", note: "Peated Scotch and sweet amaretto evolve gently as the ice melts, shifting from smoke to toasted marzipan." },
          { drinkId: "frangelico-brandy-alexander", note: "Hazelnut liqueur meets brandy and cream for a quiet, nutty, dessert-like close." },
          { drinkId: "virgin-apple-martini", note: "Crisp green apple and lemon offer a clean, alcohol-free intermission without heavy sweetness." },
          { drinkId: "honey-makgeolli", note: "Wildflower honey folded into lightly sparkling rice wine gives a gentle, velvety, contemplative final sip." }
        ],
        advanced: [
          { drinkId: "sakura-martini", note: "A rare, poetic pour: gin, elderflower, and sake create a delicate, floral-umami study in restraint." },
          { drinkId: "white-lady", note: "Botanical gin, Cointreau, and lemon shaken with egg white reward attention to silky texture and bright peel oils." },
          { drinkId: "army-and-navy", note: "David Embury's 1948 classic: Four Pillars Navy Strength Gin's finger lime and spice cut cleanly through nutty almond orgeat." },
          { drinkId: "sazerac", note: "No ice in the glass—just an absinthe rinse, rye, and Peychaud's bitters opening drop by drop as it warms." },
          { drinkId: "blood-and-sand", note: "From 1922: smoky Scotch, Cherry Heering, sweet vermouth, and orange juice blend into a remarkably unified sip." },
          { drinkId: "arnold-palmer", note: "Tannic black tea and tart lemonade give a grounded, zero-proof reset between complex pours." },
          { drinkId: "toronto", note: "Rye whiskey meets a measured spoon of Fernet-Branca and bitters—minty, resinous, and built for quiet reflection." }
        ]
      }
    },
    company: {
      label: "Long conversation",
      description: "Choose sociable, easy-to-sip serves, and let conversation set the pace.",
      drinks: {
        beginner: [
          { drinkId: "bellini", note: "Sweet white peach purée and chilled Prosecco make a welcoming, low-ABV opener while everyone settles in." },
          { drinkId: "irish-maid", note: "A modern hidden gem: smooth Irish whiskey, elderflower, muddled cucumber, and lemon stay light and conversational." },
          { drinkId: "margarita", note: "Tequila, lime, and orange liqueur stay crisp across a long chat; try one side of the rim salted and one plain." },
          { drinkId: "mint-julep", note: "Packed crushed ice melts gradually into bourbon and mint, keeping the drink evolving at the pace of the table." },
          { drinkId: "pina-colada", note: "Lush coconut and pineapple turn the conversation toward an easy, tropical dessert-style pause." },
          { drinkId: "pomegranate-ginger-spritz", note: "Ruby pomegranate and crisp ginger fizz keep the table refreshed with a lively zero-proof reset." },
          { drinkId: "parisian-cocktail", note: "A classic 1920s sipper: gin, dry vermouth, and a touch of cassis finish dry, fruity, and unhurried." }
        ],
        advanced: [
          { drinkId: "french-75", note: "Botanical gin, lemon, and sparkling wine bring lively effervescence to kick off a spirited evening." },
          { drinkId: "eastside", note: "Cooling cucumber, fresh spearmint, and Four Pillars Navy Strength Gin keep the palate crisp and aromatic between stories." },
          { drinkId: "aviation", note: "Floral crème de violette, maraschino, and lemon give everyone at the table something intriguing to unpack." },
          { drinkId: "manhattan", note: "Stirred rye, sweet vermouth, and bitters sit comfortably in the hand for a slow, lingering round." },
          { drinkId: "espresso-martini", note: "Fresh espresso crema and coffee liqueur bring a welcome second wind late in the conversation." },
          { drinkId: "faux-mopolitan", note: "Tart cranberry, lime, and orange zest in a cocktail glass keep the zero-proof pause feeling just as festive." },
          { drinkId: "bobby-burns", note: "A rare Scottish classic: peated Scotch, sweet vermouth, and Bénédictine offer honeyed, herbal warmth to close." }
        ]
      }
    },
    celebrate: {
      label: "Celebrate",
      description: "Start bright, build to a festive feature, then finish when the moment feels complete.",
      drinks: {
        beginner: [
          { drinkId: "mimosa", note: "Fresh orange juice and sparkling wine bring instant brightness and an effortless first toast." },
          { drinkId: "clover-club", note: "Pre-Prohibition charm: raspberry, lemon, gin, and silky foam make a showstopping ruby pour." },
          { drinkId: "singapore-sling", note: "A celebratory heritage classic—pineapple, cherry, herbal liqueur, and gin layered for a memorable centerpiece." },
          { drinkId: "air-mail", note: "A rare 1930s toast: aged rum, wildflower honey, and lime topped with sparkling wine to keep the mood buoyant." },
          { drinkId: "pink-russian", note: "Strawberry cream liqueur and coffee vodka create a playful, velvety celebration dessert in a glass." },
          { drinkId: "virgin-strawberry-daiquiri", note: "Frosty crushed strawberries and tart lime offer a bright, alcohol-free breather mid-celebration." },
          { drinkId: "french-95", note: "Bourbon steps in for gin under sparkling wine and lemon—warm, bubbly, and celebratory to the last sip." }
        ],
        advanced: [
          { drinkId: "death-in-the-afternoon", note: "Hemingway's rare sparkling classic: a measured pour of absinthe turns Prosecco opalescent and aromatic." },
          { drinkId: "singapore-gin-sling-classic", note: "The drier 1915 style: gin, Cherry Heering, Bénédictine, lemon, and soda—crisp, herbal, and deeply historic." },
          { drinkId: "last-word", note: "Equal parts gin, Chartreuse, maraschino, and lime deliver vibrant herbal-citrus fireworks worth savouring." },
          { drinkId: "vieux-carre", note: "New Orleans in a glass: rye, cognac, sweet vermouth, and Bénédictine layered for a grand, slow-sipping toast." },
          { drinkId: "frangelico-espresso-martini", note: "Toasted hazelnut liqueur elevates fresh espresso and vodka into a rich, celebratory after-dinner pour." },
          { drinkId: "virgin-mai-tai", note: "Almond orgeat, lime, orange, and pineapple foam give the zero-proof pause full tiki flair." },
          { drinkId: "water-lily", note: "A modern violet-hued classic: gin, crème de violette, Cointreau, and lemon finish floral, dry, and luminous." }
        ]
      }
    },
    party: {
      label: "Party with friends",
      description: "Keep the gathering lively with shareable punch and bowl-style pours, a coordinated optional shot toast, and a zero-proof refresh. Pour standard serves and let everyone set their own pace.",
      drinks: {
        beginner: [
          { drinkId: "bavarian-russ", note: "Wheat beer and lemon-lime soda make a crisp, low-ABV German radler that is effortless to pour for a crowd." },
          { drinkId: "soju-tonic", note: "Clean soju, tonic water, and citrus keep everyone's glass light, bubbly, and easy to pace." },
          { drinkId: "barbados-rum-punch", note: "Built on the classic 'one of sour, two of sweet, three of strong, four of weak' ratio—easy to scale into a party jug." },
          { drinkId: "batida-de-limao", note: "A Brazilian crowd-pleaser: cachaça, lime, and condensed milk blended or shaken into a creamy, zesty sipper." },
          { drinkId: "blackberry-moonshine-sour", note: "Jammy wild blackberry liqueur rounds out 93-proof unaged moonshine and fresh lemon into an easy crowd-pleaser." },
          { drinkId: "safe-sex-on-the-beach", note: "Peach nectar, orange, and cranberry keep the zero-proof pitcher colourful, fruity, and welcoming for everyone." },
          { drinkId: "maksa", note: "Korean makgeolli topped with lemon-lime soda creates a tangy, lightly creamy, low-ABV table pour to wind down." }
        ],
        advanced: [
          { drinkId: "somaek", note: "Crisp lager and soju cascade together cleanly—an interactive, sessionable opener for the whole table." },
          { drinkId: "el-diablo", note: "A rare 1940s gem: tequila, blackcurrant cassis, lime, and fiery ginger beer bring vibrant colour and spice." },
          { drinkId: "jungle-bird", note: "Bittersweet Campari, dark rum, lime, and pineapple turn a tiki favourite into a bold, grown-up party centerpiece." },
          { drinkId: "caipirinha", note: "Muddled fresh lime, sugar, and cachaça over cracked ice give the group a punchy, aromatic cane-spirit classic." },
          { drinkId: "bahama-mama", note: "Coconut, dark rum, and a subtle coffee liqueur undertone add depth to a tropical, crowd-pleasing close." },
          { drinkId: "mango-mule", note: "Lush mango purée, lime, and spicy ginger beer make a bold, zero-proof refresher between rounds." },
          { drinkId: "fernet-and-mint", note: "A rare, invigorating digestif: Fernet-Branca shaken or stirred cold with fresh mint to settle the palate." }
        ]
      }
    },
    game: {
      label: "Truth or Dare · party game",
      description: "Add a playful game to the gathering with globally inspired, quick-build drinks and familiar ingredients. Drinks are optional and never a forfeit; everyone chooses their own pace and can switch to a zero-proof option.",
      drinks: {
        beginner: [
          { drinkId: "peach-soju", note: "A 2-minute highball of smooth soju, peach, and soda—low-ABV and easy to sip while the first prompts fly." },
          { drinkId: "sea-breeze", note: "Vodka, cranberry, and tart grapefruit build straight over ice in seconds with zero special tools." },
          { drinkId: "blue-lagoon", note: "Bright electric-blue curaçao, vodka, and lemonade bring instant party-game colour with a simple pour." },
          { drinkId: "bourbon-and-ginger", note: "Two accessible ingredients—caramel bourbon and crisp ginger ale—keep rounds moving without slowing the game." },
          { drinkId: "japanese-slipper", note: "Equal parts Midori, Cointreau, and lemon juice: vibrant emerald green, sweet-tart, and super simple to mix." },
          { drinkId: "lemon-berry-fizz", note: "Ripe raspberry, sharp lemon, and soda give players a crisp, colourful zero-proof option at any point." },
          { drinkId: "u-boat", note: "A rare German pub classic: a small shot of herbal liqueur dropped into cool lager for a playful final round." }
        ],
        advanced: [
          { drinkId: "vodka-tonic", note: "Clean, crisp, and built in seconds with a squeeze of lemon so the focus stays on the game." },
          { drinkId: "irish-mule", note: "Smooth Irish whiskey, lime, and ginger beer build straight in the mug for a zesty, no-fuss round." },
          { drinkId: "tequila-sunrise", note: "Orange juice, tequila, and sinking grenadine create a dramatic sunrise gradient with everyday bar staples." },
          { drinkId: "rum-and-tonic", note: "A rare, breezy highball pairing crisp white rum with quinine tonic and lime—light and unexpectedly refreshing." },
          { drinkId: "midori-illusion", note: "Honeydew melon, vodka, pineapple, and lemon mix quickly into a bright, tropical crowd-pleaser." },
          { drinkId: "yakult-fizz", note: "Tangy Yakult, lemon, and sparkling water offer a playful, creamy zero-proof pause between rounds." },
          { drinkId: "sake-bomb", note: "Warm or chilled sake and crisp lager make a classic, interactive group toast to wrap up the game." }
        ]
      }
    },
    comfort: {
      label: "Looking for comfort",
      description: "Choose something gentle and familiar. If you are feeling low, an alcohol-free option or a conversation with someone you trust may be a kinder fit.",
      drinks: {
        beginner: [
          { drinkId: "shirley-temple", note: "Bubbly ginger ale, grenadine, and a cherry keep the first glass nostalgic, gentle, and alcohol-free." },
          { drinkId: "lemon-berry-fizz", note: "Sweet raspberry and crisp lemon bring a bright, cheerful lift without feeling heavy." },
          { drinkId: "cinderella", note: "Orange, pineapple, lemon, and a touch of grenadine create a sunny, rounded zero-proof centerpiece." },
          { drinkId: "arnold-palmer", note: "Cool black tea and soft-tart lemonade offer a grounded, familiar sip you can take at your own speed." },
          { drinkId: "virgin-pina-colada", note: "Creamy coconut and sweet pineapple make a soothing, dessert-like zero-proof landing." },
          { drinkId: "coconut-lime-mocktail", note: "Light, hydrating coconut and zesty lime keep things clean and refreshing." },
          { drinkId: "spiced-apple-cider", note: "Cinnamon, baking spices, and sweet apple—served warm or over ice—wrap the journey in cozy calm." }
        ],
        advanced: [
          { drinkId: "virgin-gin-tonic", note: "Botanical rosemary, citrus, and bitter quinine give you adult complexity in a completely alcohol-free pour." },
          { drinkId: "rosemary-grapefruit-spritzer", note: "Tart pink grapefruit and woody rosemary wake the palate gently with crisp, savory-citrus balance." },
          { drinkId: "virgin-mai-tai", note: "Toasted almond orgeat, fresh lime, and pineapple foam bring layered tiki craft with zero proof." },
          { drinkId: "virgin-mary", note: "Savory tomato, celery salt, and gentle spice make a slow, comforting sip that feels substantial and grounded." },
          { drinkId: "yakult-fizz", note: "Creamy probiotic yogurt, lemon, and mint offer a playful, silky-tart zero-proof treat." },
          { drinkId: "cucumber-mint-cooler", note: "Cool cucumber and fresh mint keep the palate light, calm, and hydrated." },
          { drinkId: "gunner", note: "Hong Kong's classic club mocktail: ginger beer, ginger ale, lime, and aromatic bitters finish crisp and soothing." }
        ]
      }
    },
    decompress: {
      label: "Wind down · measured pours",
      description: "Choose a familiar, balanced cocktail and take your time with a standard serve. Keep water and food nearby; this is for a relaxed pause, not to make yourself pass out.",
      drinks: {
        beginner: [
          { drinkId: "whiskey-highball", note: "A single measured pour of whiskey lengthened with cold soda water—light, paced, and easy to enjoy slowly." },
          { drinkId: "amaretto-sour", note: "Rich almond, a touch of bourbon, fresh lemon, and silky foam create a balanced, unhurried citrus course." },
          { drinkId: "mojito", note: "Fresh mint, lime, and plenty of sparkling soda keep this classic breezy, aromatic, and naturally paced." },
          { drinkId: "ward-8", note: "A rare 1898 Boston classic: rye whiskey softened by fresh orange, lemon, and pomegranate grenadine." },
          { drinkId: "irish-coffee", note: "Warm brewed coffee, Irish whiskey, and lightly whipped cream make a comforting, slow-sipping evening close." },
          { drinkId: "virgin-moscow-mule", note: "Fiery ginger beer, lime, and mint deliver all the zing of a mule in a restorative zero-proof pause." },
          { drinkId: "fireball-old-fashioned", note: "Toasted oak and warm cinnamon spice over a large ice cube give a cozy, measured final sip." }
        ],
        advanced: [
          { drinkId: "sunflower", note: "A rare modern classic: gin, elderflower, Cointreau, and lemon kissed with an absinthe rinse for a delicate, paced start." },
          { drinkId: "penicillin", note: "Honey, fresh ginger, lemon, and a float of smoky Islay Scotch over blended malt—warm, bright, and deeply soothing." },
          { drinkId: "boulevardier", note: "Bourbon replaces gin in this Negroni sibling, trading crisp juniper for caramel oak and bittersweet warmth." },
          { drinkId: "camerons-kick", note: "A rare 1922 prohibition classic blending Scotch and Irish whiskey with nutty almond orgeat and bright lemon." },
          { drinkId: "baijiu-sour", note: "An adventurous East-meets-West sour: aromatic baijiu, tart lemon, and silky foam create a memorable, measured pour." },
          { drinkId: "gunner", note: "Double ginger, fresh lime, and a dash of bitters give your palate a crisp, cooling zero-proof reset." },
          { drinkId: "blue-moon", note: "A rare pre-Prohibition nightcap: dry gin, fragrant crème de violette, and lemon finish clean and contemplative." }
        ]
      }
    },
    spiritForward: {
      label: "Spirit-forward tasting · paced",
      description: "For bold base-spirit character: choose aromatic, spirit-led classics and take time with each standard serve. Keep water and food alongside; this is about flavor intensity, not drinking more.",
      drinks: {
        beginner: [
          { drinkId: "monkey-gland-botanist", note: "A rare 1920s Paris classic: botanical gin, fresh orange, grenadine, and an absinthe kiss open the palate with poise." },
          { drinkId: "hemingway-daiquiri", note: "Dry white rum, tart pink grapefruit, maraschino, and lime—no heavy syrup, just crisp spirit and citrus." },
          { drinkId: "sidecar", note: "Warm cognac, candied orange Cointreau, and lemon form one of the great spirit-led sour benchmarks." },
          { drinkId: "white-dog-old-fashioned", note: "93-proof unaged moonshine stirred with 2:1 Demerara syrup and bitters—a pure study in sweet-corn distillate without barrel oak." },
          { drinkId: "between-the-sheets", note: "Cognac and rum share the stage with Cointreau and lemon for a rich, warming, oak-driven landing." },
          { drinkId: "coconut-lime-mocktail", note: "Hydrating coconut and sharp lime give your palate a clean, zero-proof rest between bold spirits." },
          { drinkId: "oaxaca-old-fashioned", note: "Reposado tequila and smoky mezcal stirred with agave and bitters deliver an expressive, slow-sipping agave finish." }
        ],
        advanced: [
          { drinkId: "obituary-cocktail", note: "A rare New Orleans cult classic: gin, dry vermouth, and absinthe stirred icy cold for pure, unapologetic botanicals." },
          { drinkId: "pegu-club", note: "1920s Rangoon classic: Four Pillars Navy Strength Gin keeps its juniper, finger lime, and orange peel vivid against Cointreau and lime." },
          { drinkId: "montenegroni", note: "A rare, velvety Negroni riff where floral Amaro Montenegro softens the bitter edge and spotlights the gin." },
          { drinkId: "vesper", note: "Gin, vodka, and Lillet Blanc shaken icy cold—silky, quinine-laced, and built for tiny, attentive sips." },
          { drinkId: "naked-and-famous", note: "Equal parts smoky mezcal, Aperol, Chartreuse, and lime—intense, herbal, and remarkably balanced." },
          { drinkId: "shirley-temple", note: "A crisp, light ginger-and-grenadine reset gives your palate a real break after intense spirits." },
          { drinkId: "black-widower-cocktail", note: "A rare, darkly aromatic botanical closer where gin, anise, and citrus linger long after the last sip." }
        ]
      }
    },
    neat: {
      label: "Neat sippers · pure pour",
      description: "A slow, undiluted tasting flight across your shelf—from delicate sakes and botanicals to high-proof spirits and after-dinner digestifs. Pour small 20–30 ml tastes, keep water and your Barsoul drip bottle nearby, and pace yourself.",
      drinks: {
        beginner: [
          { neatId: "choya-rokkonshojo-sake", note: "Start light and chilled at 15% ABV: Junmai Ginjo sake wakes the palate with delicate floral aroma and clean rice umami." },
          { neatId: "monkey-47-dry-gin", note: "47 botanicals—including lingonberry and spruce—show how a complex gin drinks cleanly neat before moving to darker spirits." },
          { neatId: "jameson-irish-whiskey", note: "Triple-distilled Irish whiskey is soft, honeyed, and approachable—an ideal centerpiece for learning to nose and sip neat." },
          { neatId: "jim-beam-black", note: "Extra-aged bourbon brings deeper caramel, vanilla, and toasted oak; add 1–2 drops of spring water if you want to soften the warmth." },
          { neatId: "disaronno-amaretto", note: "Sweet almond and apricot-kernel warmth give a gentle, dessert-like neat landing." },
          { drinkId: "cucumber-mint-cooler", note: "Give your palate a crisp, alcohol-free breather with cool cucumber, mint, and soda before deciding on a final digestif." },
          { neatId: "drambuie", note: "Aged Scotch infused with heather honey and warm spices makes a soothing, traditional after-dinner neat sip." }
        ],
        advanced: [
          { neatId: "pisco", note: "Begin with unaged Quebranta grape pisco at 41.3% ABV—pure floral and dried-fruit aromatics with zero oak interference." },
          { neatId: "four-pillars-navy-strength-gin", note: "At 58.8% ABV, native finger lime, ginger, and turmeric jump out of the glass; add 3–5 drops of spring water from your Barsoul drip bottle to unlock the aromatics." },
          { neatId: "moonshine-original", note: "93-proof unaged grain spirit offers a rare benchmark: pure sweet-corn distillate without barrel oak. Taste it neat, then add 1–2 drops of water." },
          { neatId: "otard-xo-gold-cognac", note: "Long-aged XO Cognac rewards slow nosing and tiny sips—layered dried fig, candied orange peel, and toasted oak unfold over minutes." },
          { neatId: "mount-gay-black-barrel", note: "Double-cask Barbados rum finished in charred bourbon barrels delivers rich toffee, warm spice, and velvety oak depth." },
          { drinkId: "rosemary-grapefruit-spritzer", note: "Bitter pink grapefruit and woody rosemary reset the palate cleanly with zero alcohol." },
          { neatId: "amaro-nonino", note: "Grappa-based alpine amaro with saffron, bitter orange, and honeyed herbs—one of Italy's finest contemplative neat digestifs." }
        ]
      }
    }
  };

  function create(context) {
    const {
      getAllDrinks,
      getInventory = () => [],
      getDrinkStockStatus,
      getDrinkStatus = () => ({}),
      toggleDrinkStatus = () => {},
      escapeHTML,
      openDrinkModal,
      openNeatSippers = () => {}
    } = context;
    let courseCount = "3";
    let audience = "beginner";
    let purpose = "unwind";
    let container = null;

    function render() {
      if (!container) return;
      const drinksById = new Map(getAllDrinks().map(drink => [drink.id, drink]));
      const inventoryById = new Map((getInventory() || []).map(item => [item.id, item]));
      const neatEntries = root.BoonBarNeatSippers?.NEAT_SIPPER_ENTRIES || [];
      const neatById = new Map(neatEntries.map(entry => [entry.inventoryId, entry]));
      const selectedCourses = COURSE_PLANS[courseCount].map(index => JOURNEY_COURSES[index]);
      const planTitle = courseCount === "open" ? "Unlimited · open-ended tasting" : `${courseCount}-course journey`;
      const audienceLabel = audience === "beginner" ? "New to cocktails" : "Experienced drinker";
      const partyGuide = purpose === "party" ? `
        <aside class="journey-party-guide" aria-label="Sharing drinks at a party">
          <h3>Make it a shared pour</h3>
          <p>Scale the Barbados Rum Punch recipe evenly for a jug, or pour Maksa into small cups for the table. Keep a zero-proof jug and water nearby so everyone has an easy choice.</p>
          <p class="journey-party-toast">Optional coordinated toast: <button type="button" class="journey-inline-drink" data-journey-drink="${audience === "beginner" ? "kamikaze" : "green-tea-shot"}">${audience === "beginner" ? "Kamikaze Shot" : "Green Tea Shot"}</button>. Make one measured serving per person who opts in; skip the round or toast with a zero-proof drink instead.</p>
        </aside>
      ` : "";
      const gameGuide = purpose === "game" ? `
        <aside class="journey-game-guide" aria-label="Truth or Dare game rules">
          <h3>Play a few rounds</h3>
          <p>Take turns choosing Truth or Dare. Let the group offer a light prompt, and let anyone pass or swap prompts without penalty. Keep score for completed prompts; after three rounds, the lowest scorer chooses a Truth or Dare prompt. No one owes a drink—pause for an optional sip only if each person wants one.</p>
          <div class="journey-game-prompts">
            <p><strong>Truth:</strong> What song always improves your mood?</p>
            <p><strong>Dare:</strong> Give a 10-second dramatic toast to the host.</p>
          </div>
        </aside>
      ` : "";
      const courseCards = selectedCourses.map((course, index) => {
        const purposeProfile = JOURNEY_PURPOSES[purpose];
        const purposePicks = purposeProfile.drinks[audience];
        const courseIndex = JOURNEY_COURSES.indexOf(course);
        const pick = purposePicks[courseIndex];
        const suggestion = typeof pick === "string"
          ? { drinkId: pick, note: `${course.title} for ${purposeProfile.label.toLowerCase()}.` }
          : pick;
        const courseName = course.key.replace(/-/g, " ");

        if (suggestion.neatId) {
          const item = inventoryById.get(suggestion.neatId);
          if (!item) return "";
          const neatEntry = neatById.get(suggestion.neatId);
          const inStock = Boolean(item.inStock);
          const stockClass = inStock ? "journey-stock-ready" : "journey-stock-missing";
          const stockLabel = inStock ? "Ready on your shelf" : "Out of stock";
          const abvLabel = item.abv ? `${item.abv}% ABV` : (item.proof || "Neat pour");
          const serveLabel = neatEntry?.serve || "Neat in a tasting glass";
          const whyNeat = neatEntry?.whyNeat || "Crafted to be sipped slowly undiluted.";
          const neatStatus = getDrinkStatus(`neat:${item.id}`);
          const tried = Boolean(neatStatus.tried);
          const favorite = Boolean(neatStatus.favorite);
          return `
            <article class="journey-course-card">
              <div class="journey-course-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</div>
              <div class="journey-course-purpose">
                <span class="journey-course-kicker">Course ${index + 1} · ${escapeHTML(courseName)}</span>
                <h3>${escapeHTML(course.title)}</h3>
                <p>${escapeHTML(course.purpose)}</p>
              </div>
              <div class="journey-course-pick">
                <div class="journey-pick-heading">Suggested for ${escapeHTML(audienceLabel)}</div>
                <button type="button" class="journey-drink-button" data-journey-open-neat="${escapeHTML(item.id)}">
                  <span class="journey-drink-name">${escapeHTML(item.name)}</span>
                  <span class="journey-stock ${stockClass}">${escapeHTML(stockLabel)}</span>
                  <span class="journey-taste">${escapeHTML(whyNeat)}</span>
                  <span class="journey-drink-meta">${escapeHTML(serveLabel)} · ${escapeHTML(abvLabel)}</span>
                </button>
                <p class="journey-tasting-note">${escapeHTML(suggestion.note)}</p>
                <div class="journey-neat-actions">
                  <button type="button" class="status-action neat-tried-btn ${favorite ? "active" : ""}" data-journey-neat-favorite="${escapeHTML(item.id)}" aria-pressed="${favorite}">
                    ${favorite ? "★ Favorited" : "☆ Favorite"}
                  </button>
                  <button type="button" class="status-action neat-tried-btn ${tried ? "active" : ""}" data-journey-neat-tried="${escapeHTML(item.id)}" aria-pressed="${tried}">
                    ${tried ? "✓ Tried neat" : "Mark as tried"}
                  </button>
                  <button type="button" class="journey-inline-drink" data-journey-open-neat="${escapeHTML(item.id)}">Open Neat Sippers</button>
                </div>
              </div>
            </article>
          `;
        }

        const drink = drinksById.get(suggestion.drinkId);
        if (!drink) return "";
        const alternativeId = drink.category === "Mocktail" ? MOCKTAIL_ALCOHOLIC_ALTERNATIVES[drink.id] : null;
        const alternative = alternativeId ? drinksById.get(alternativeId) : null;
        const stock = getDrinkStockStatus(drink);
        const stockClass = stock.canMake ? "journey-stock-ready" : "journey-stock-missing";
        const stockLabel = stock.canMake
          ? "Ready with your bar"
          : stock.missingCount
            ? `Needs ${stock.missingCount} ingredient${stock.missingCount === 1 ? "" : "s"}`
            : "Check unlinked ingredients";
        return `
          <article class="journey-course-card">
            <div class="journey-course-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</div>
            <div class="journey-course-purpose">
              <span class="journey-course-kicker">Course ${index + 1} · ${escapeHTML(courseName)}</span>
              <h3>${escapeHTML(course.title)}</h3>
              <p>${escapeHTML(course.purpose)}</p>
            </div>
            <div class="journey-course-pick">
              <div class="journey-pick-heading">Suggested for ${escapeHTML(audienceLabel)}</div>
              <button type="button" class="journey-drink-button" data-journey-drink="${escapeHTML(drink.id)}">
                <span class="journey-drink-name">${escapeHTML(drink.name)}</span>
                <span class="journey-stock ${stockClass}">${escapeHTML(stockLabel)}</span>
                <span class="journey-taste">${escapeHTML(drink.tasteProfile || "Balanced & expressive")}</span>
                <span class="journey-drink-meta">${escapeHTML(drink.glassware || "Cocktail glass")} · Difficulty ${Number(drink.difficulty) || 2}/5</span>
              </button>
              <p class="journey-tasting-note">${escapeHTML(suggestion.note)}</p>
              ${alternative ? `<p class="journey-alcoholic-alternative">Alcoholic alternative (optional): <button type="button" class="journey-inline-drink" data-journey-drink="${escapeHTML(alternative.id)}">${escapeHTML(alternative.name)}</button></p>` : ""}
            </div>
          </article>
        `;
      }).join("");

      container.innerHTML = `
        <section class="journey-page" aria-labelledby="journey-title">
          <header class="journey-header">
            <div class="journey-eyebrow">Guided tasting</div>
            <h2 id="journey-title">Build a drink journey</h2>
            <p>Start with the moment you want the drink to suit. Then set the course count and choose how much tasting guidance you prefer.</p>
          </header>

          <section class="journey-controls" aria-label="Tasting journey choices">
            <div class="journey-control-block journey-purpose-control">
              <h3>What is the moment?</h3>
              <div class="journey-choice-row" role="group" aria-label="Choose the occasion">
                ${Object.entries(JOURNEY_PURPOSES).map(([key, profile]) => `<button type="button" class="journey-choice ${purpose === key ? "active" : ""}" data-journey-purpose="${key}" aria-pressed="${purpose === key}">${escapeHTML(profile.label)}</button>`).join("")}
              </div>
            </div>
            <div class="journey-secondary-controls">
              <div class="journey-control-block">
                <h3>How many courses?</h3>
                <div class="journey-choice-row" role="group" aria-label="Choose number of courses">
                  ${["1", "2", "3", "4", "5"].map(count => `<button type="button" class="journey-choice ${courseCount === count ? "active" : ""}" data-journey-count="${count}" aria-pressed="${courseCount === count}">${count} ${count === "1" ? "course" : "courses"}</button>`).join("")}
                  <button type="button" class="journey-choice ${courseCount === "open" ? "active" : ""}" data-journey-count="open" aria-pressed="${courseCount === "open"}">∞ Unlimited</button>
                </div>
              </div>
              <div class="journey-control-block">
                <h3>Choose your guide</h3>
                <div class="journey-choice-row" role="group" aria-label="Choose tasting guidance level">
                  <button type="button" class="journey-choice ${audience === "beginner" ? "active" : ""}" data-journey-audience="beginner" aria-pressed="${audience === "beginner"}">New to cocktails</button>
                  <button type="button" class="journey-choice ${audience === "advanced" ? "active" : ""}" data-journey-audience="advanced" aria-pressed="${audience === "advanced"}">Experienced drinker</button>
                </div>
              </div>
            </div>
          </section>

          <div class="journey-plan-heading">
            <div>
              <span class="journey-eyebrow">Your selection</span>
              <h2>${escapeHTML(planTitle)} · ${escapeHTML(JOURNEY_PURPOSES[purpose].label)}</h2>
            </div>
            <p>${escapeHTML(JOURNEY_PURPOSES[purpose].description)} ${courseCount === "open" ? "The open-ended arc includes a zero-proof reset and optional close." : courseCount === "1" ? "One drink chosen for this moment." : "Each course changes the flavor or pace; use the recipe link to see the full build."}</p>
          </div>

          <div class="journey-flight-tip">
            <span aria-hidden="true">◉</span>
            <p>For a multi-course flight, share standard serves or reduce every ingredient in the same proportion for small tasting pours. Keep water nearby so each course gets a fresh start.</p>
          </div>

          ${gameGuide}
          ${partyGuide}
          <div class="journey-courses">${courseCards}</div>
          ${courseCount === "open" ? `
            <aside class="journey-continuation">
              <h3>Want to linger?</h3>
              <p>Repeat the zero-proof reset, revisit a favourite in a smaller pour, or finish here. The journey is a guide, not a drinking target.</p>
            </aside>
          ` : ""}
        </section>
      `;
    }

    function setup(target) {
      container = target;
      if (!container || container.dataset.journeysReady) return;
      container.dataset.journeysReady = "true";
      container.addEventListener("click", event => {
        const countButton = event.target.closest("[data-journey-count]");
        if (countButton) {
          courseCount = countButton.getAttribute("data-journey-count");
          render();
          container.querySelector(`[data-journey-count="${courseCount}"]`)?.focus();
          return;
        }
        const audienceButton = event.target.closest("[data-journey-audience]");
        if (audienceButton) {
          audience = audienceButton.getAttribute("data-journey-audience");
          render();
          container.querySelector(`[data-journey-audience="${audience}"]`)?.focus();
          return;
        }
        const purposeButton = event.target.closest("[data-journey-purpose]");
        if (purposeButton) {
          purpose = purposeButton.getAttribute("data-journey-purpose");
          render();
          container.querySelector(`[data-journey-purpose="${purpose}"]`)?.focus();
          return;
        }
        const neatFavoriteButton = event.target.closest("[data-journey-neat-favorite]");
        if (neatFavoriteButton) {
          const id = neatFavoriteButton.getAttribute("data-journey-neat-favorite");
          toggleDrinkStatus(`neat:${id}`, "favorite");
          container.querySelector(`[data-journey-neat-favorite="${id}"]`)?.focus();
          return;
        }
        const neatTriedButton = event.target.closest("[data-journey-neat-tried]");
        if (neatTriedButton) {
          const id = neatTriedButton.getAttribute("data-journey-neat-tried");
          toggleDrinkStatus(`neat:${id}`, "tried");
          container.querySelector(`[data-journey-neat-tried="${id}"]`)?.focus();
          return;
        }
        const openNeatButton = event.target.closest("[data-journey-open-neat]");
        if (openNeatButton) {
          openNeatSippers();
          return;
        }
        const drinkButton = event.target.closest("[data-journey-drink]");
        if (drinkButton) openDrinkModal(drinkButton.getAttribute("data-journey-drink"));
      });
    }

    return { setup, render };
  }

  root.BoonBarDrinkJourneys = { create };
  if (typeof module !== "undefined" && module.exports) module.exports = root.BoonBarDrinkJourneys;
})(typeof window !== "undefined" ? window : globalThis);

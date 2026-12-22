// market-looks.js — Market Traders: what every item LOOKS like (written by Claude, 2026-12-22).
// Daniel: "all of the visuals need to be WAY better including the items". Items used to be emojis. Now each item gets an
// `art` spec (the words are explained in market-art.js / market-art-a.js / market-art-b.js), and code draws it.
// Stones, shells, crystals and fossils already had art in the items files: they are not here.
// One line per item: { art: kind, shape or type, c: [colors], ...extras }. Loads AFTER the four items files.

const MK_LOOKS = {
  // ═════════════════════════════ ISRAEL (Machane Yehuda, the Old City, the Dead Sea, Jaffa) ═════════════════════════════
  il: {
    // ── produce ──
    "tomato": { art: "produce", shape: "tomato", c: ["#d8321e", "#f26b4b", "#3f8a2e"], n: 3 },
    "cucumber": { art: "produce", shape: "long", c: ["#3f7d2c", "#8cc46a", "#2d5e1f"], n: 3 },            // small Israeli cucumbers
    "pomegranate": { art: "produce", shape: "pomegranate", c: ["#a3162b", "#d9455a", "#6b8a3a"], n: 2 }, // deep red with a crown
    "figs": { art: "produce", shape: "fig", c: ["#5b2a4e", "#a35a86", "#5e8a3a"], n: 3 },
    "watermelon": { art: "produce", shape: "watermelon", c: ["#2f6e2a", "#e8384a", "#8cc46a"], n: 1 },
    "avocado": { art: "produce", shape: "avocado", c: ["#4e7a2a", "#d6e08a", "#6b4a2a"], n: 2 },        // green Ettinger, not Hass
    "lemon": { art: "produce", shape: "citrus", c: ["#f5d228", "#fff08a", "#4f8a2e"], n: 3 },
    // ── spices, nuts & dried fruit: the spice towers of the shuk ──
    "zaatar": { art: "pile", container: "cone", grain: "powder", c: ["#6b7a32", "#e8dcb8"] },           // olive green + sesame
    "sumac": { art: "pile", container: "cone", grain: "powder", c: ["#8e1f2a", "#b8434a"] },
    "turmeric": { art: "pile", container: "cone", grain: "powder", c: ["#e8a317", "#f6c84a"] },
    "cumin": { art: "pile", container: "cone", grain: "powder", c: ["#9a6a35", "#c89a5a"] },
    "pistachios": { art: "pile", container: "sack", grain: "nuts", c: ["#d9c49a", "#7fa34a"] },
    "garinim": { art: "pile", container: "sack", grain: "seeds", c: ["#2a2a2a", "#e8e2d0"] },          // black with white stripes
    "dates": { art: "produce", shape: "date", c: ["#6b3418", "#a0582a", "#c9a05a"], n: 4 },            // fat Medjool dates
    // ── sweets ──
    "halva": { art: "dessert", shape: "halva", c: ["#dcc79c", "#7a4a2a"] },                            // marbled with chocolate
    "rugelach": { art: "bread", shape: "rugelach", c: ["#b8732a", "#4a2a18"] },
    "baklava": { art: "dessert", shape: "baklava", c: ["#d9a04a", "#6f9a3a"] },                        // honey + green pistachio
    "babka": { art: "bread", shape: "loaf", c: ["#a8692a", "#3f2415"] },                               // chocolate swirl
    "malabi": { art: "dessert", shape: "pudding", c: ["#f6efe4", "#d94a6a", "#7fa34a"] },              // rose syrup, pistachio
    "sufganiya": { art: "bread", shape: "concha", c: ["#d08a40", "#fbf7f0"] },                         // a round bun with powdered sugar
    // ── deli ──
    "olives": { art: "produce", shape: "olive", c: ["#6b7a2a", "#2f2430", "#4f7a2a"], n: 5 },
    "pickles": { art: "jar", shape: "pickles", c: ["#6b8a2e", "#d8d0b0"], label: false },
    "hummus": { art: "dish", shape: "hummus", c: ["#e6cf9a", "#c9502a", "#8a9a2a"] },                  // paprika + olive oil
    "labneh": { art: "dairy", shape: "tub", c: ["#fbf8f0", "#5f8a3a"] },
    "bulgarian-cheese": { art: "dairy", shape: "block", c: ["#f7f4ea", "#e8e2d0"], holes: false },
    "tahini": { art: "jar", shape: "jar", c: ["#c9a06a", "#d8321e"], label: true },
    "olive-oil": { art: "jar", shape: "oil", c: ["#b8a02a", "#2f5a2a"], label: true },
    // ── jewelry ──
    "hamsa-necklace": { art: "jewelry", type: "pendant", metal: "silver", stone: "#2f6fc0", sym: "hamsa" },
    "eilat-pendant": { art: "jewelry", type: "pendant", metal: "silver",
      stone: { art: "stone", shape: "tumbled", c: ["#1f8a70", "#2b6cb0", "#7fd1b9"], pat: "veins", gloss: 0.8 } },
    "silver-ring": { art: "jewelry", type: "ring", metal: "silver" },
    "star-of-david": { art: "jewelry", type: "pendant", metal: "silver", sym: "star" },
    // ── crafts ──
    "armenian-plate": { art: "pottery", type: "plate", pat: "armenian", c: ["#f6f1e6", "#1f5fa8", "#2f8a5a"] },
    "armenian-tile": { art: "pottery", type: "tile", pat: "armenian", c: ["#f6f1e6", "#1f5fa8", "#e8b03a"] },
    "hamsa-wall": { art: "object", type: "hamsa", c: ["#2f6fc0", "#f2f2f2"] },
    "olive-wood-camel": { art: "pottery", type: "figurine", pat: "plain", c: ["#e6cd9f", "#8c6840", "#6b4824"] }, // creamy olive wood, dark grain
    "havdalah-candle": { art: "object", type: "candle", c: ["#3a6fc0", "#f6e6b0"] },                   // braided, blue and white
    "hanukkiah": { art: "object", type: "hanukkiah", c: ["#c8ccd2", "#f6c84a"] },
    "mezuzah": { art: "object", type: "mezuzah", c: ["#3f7ab8", "#e8c86a"] },
    // ── flowers & plants ──
    "anemones": { art: "plant", shape: "anemone", c: ["#d61f2a", "#4f8a2e"] },                         // kalaniyot!
    "roses": { art: "plant", shape: "rose", c: ["#c8102e", "#3f7a2a"] },
    "sunflowers": { art: "plant", shape: "sunflower", c: ["#f6c21c", "#4f8a2e", "#5a3a1a"] },
    "basil": { art: "plant", shape: "herbpot", c: ["#4f9a3a", "#3f7a2a", "#c4643a"] },
    "mint": { art: "plant", shape: "herbpot", c: ["#6ab84a", "#3f8a2e", "#b8562e"] },
    "cactus": { art: "plant", shape: "cactus", c: ["#f27aa0", "#4f8a3a", "#c4643a"] },                 // a sabra in a pot
    "olive-sapling": { art: "plant", shape: "potted", c: ["#9aaa8a", "#6b7a5a", "#a0522d"] },          // silvery olive leaves
    // ── souvenirs (David Street) ──
    "scarf": { art: "textile", type: "scarf", pat: "embroidered", c: ["#2a2a3a", "#c8102e", "#e8b03a"] },
    "magnet": { art: "book", type: "postcard", c: ["#e8d8a8", "#d9a91c"] },                             // a picture of the golden dome
    "kippah": { art: "clothes", type: "kippah", pat: "knit", c: ["#1f4fa8", "#f2f2f2"] },
    "red-string": { art: "material", shape: "cord", c: ["#d0142a", "#9a0a1e"] },                       // a coil of red string
    "shofar": { art: "object", type: "shofar", c: ["#c9a26a", "#6b4a2a"] },
    // ── kaak cart ──
    "jerusalem-bagel": { art: "bread", shape: "kaak", c: ["#c98a3e", "#f2ead8"] },                     // long ring with sesame
    "sachlab": { art: "drink", shape: "mug", c: ["#f4e8d2", "#f2f2f2"] },
    "orange-juice": { art: "drink", shape: "juice", c: ["#f7941d", "#f2f2f2"] },
    "falafel": { art: "dish", shape: "falafel", c: ["#7a4a1e", "#e8c88a"] },
    "burekas": { art: "bread", shape: "burekas", c: ["#d9a04a", "#f2e6c8"] },
    "water": { art: "drink", shape: "bottle", c: ["#cfeaf8", "#2f6fc0"] },
    // ── Dead Sea shop ──
    "mud-jar": { art: "beauty", shape: "mudjar", c: ["#2a2420", "#f2f2f2"] },
    "bath-salts": { art: "beauty", shape: "bathsalt", c: ["#f4f6f8", "#8fc6e0"] },
    "hand-cream": { art: "beauty", shape: "tube", c: ["#f6f6f2", "#2f8ab8"] },
    "tembel-hat": { art: "clothes", type: "sunhat", pat: "plain", c: ["#3f6fb0", "#2a4a80"] },        // soft cotton kova tembel
    "sunscreen": { art: "beauty", shape: "tube", c: ["#f7941d", "#f6f6f2"] },
    // ── beach kiosk ──
    "artik": { art: "dessert", shape: "icecream", c: ["#5a3418", "#f2e6c8"] },                         // chocolate-coated bar
    "kartiv": { art: "dessert", shape: "icecream", c: ["#e83a4a", "#f2a0a8"] },                        // red ice pop
    "matkot": { art: "toy", type: "matkot", c: ["#2f8ab8", "#f6c21c"] },
    "bamba": { art: "jar", shape: "pouch", c: ["#f6c21c", "#d8321e"], label: true },
    // ── Jaffa flea market ──
    "stamp": { art: "book", type: "stamp", c: ["#2f6fc0", "#e8d8b0"] },
    "record": { art: "book", type: "vinyl", c: ["#1a1a1a", "#d8321e"] },
    "brass-lamp": { art: "pottery", type: "oillamp", pat: "plain", c: ["#c9a03a", "#8a6a1a", "#f2d878"] }, // a shiny brass genie lamp
    // ── things you find on the ground ──
    "pigeon-feather": { art: "plant", shape: "palmfrond", c: ["#9a9aa5", "#6a6a75"] },                 // (no feather shape: a frond looks like one)
    "raven-feather": { art: "plant", shape: "palmfrond", c: ["#1e1e26", "#3a3a52"] },
    "acacia-pod": { art: "wood", shape: "carob", wood: "almond", c: ["#a0703a", "#6b4a2a"] },          // a curly brown pod
    "sodom-apple": { art: "produce", shape: "mango", c: ["#9ab84a", "#d8e09a", "#6b8a3a"], n: 1 },     // a puffy green balloon fruit
    "pine-cone": { art: "wood", shape: "pinecone", wood: "pine" },
    "driftwood": { art: "wood", shape: "log", wood: "olive" },                                        // a gray, washed-out log
    "fishing-float": { art: "toy", type: "ball", c: ["#f26a1b", "#f2f2f2"] },
    "sunglasses": { art: "clothes", type: "sunglasses", c: ["#1a1a1a", "#3a3a3a"] },
    "bottle-cap": { art: "material", shape: "buttons", c: ["#d8321e", "#f2f2f2"] },
    "marble": { art: "glass", type: "marble", c: ["#2f6fc0", "#9fd3f5"] },
    "old-key": { art: "object", type: "key", c: ["#5a5a5e", "#3a3a3a"] },
    // ── coins & banknotes ──
    "shekel-coin": { art: "coin", metal: "nickel", sym: "number", value: "1", worn: 0 },
    "old-shekel": { art: "coin", metal: "nickel", sym: "number", value: "1", worn: 0.35 },
    "lira-note": { art: "note", c: ["#4a8a5a", "#c8b87a"], value: "50", pat: "portrait" },
    "asimon": { art: "coin", metal: "brass", sym: "slot", worn: 0.2 },                                 // the payphone token with grooves
    "mandate-coin": { art: "coin", metal: "bronze", sym: "hole", worn: 0.4 },
    "roman-coin": { art: "coin", metal: "bronze", sym: "head", worn: 0.75, shape: "irregular" },       // worn emperor's head
    "prutah": { art: "coin", metal: "bronze", sym: "pomegranate", worn: 0.6, shape: "irregular" },     // tiny Hasmonean coin
    "tyre-shekel": { art: "coin", metal: "silver", sym: "eagle", worn: 0.3 },
    "bar-kokhba": { art: "coin", metal: "silver", sym: "lyre", worn: 0.35 },
    // ── antiques & special finds ──
    "oil-lamp": { art: "pottery", type: "oillamp", pat: "ancient", c: ["#b8875a", "#8a5a3a"] },
    "arrowhead": { art: "stone", shape: "point", c: ["#8a6a4a", "#c4a07a", "#5a3e2a"], pat: "plain", gloss: 0.4 },
    "roman-glass-bottle": { art: "glass", type: "roman", c: ["#9fd3c7", "#d6b4f0"], iridescent: true },
    "message-bottle": { art: "object", type: "messagebottle", c: ["#4f9a6a", "#e8dcb8"] },
  },

  // ═════════════════════════════ MEXICO (Mercado de Coyoacán, the town, the pyramids, Puerto Escondido) ═════════════════════════════
  mx: {
    // ── frutas y verduras ──
    "tomatoes": { art: "produce", shape: "tomato", c: ["#d8321e", "#f26b4b", "#3f8a2e"], n: 3 },
    "avocados": { art: "produce", shape: "avocado", c: ["#2f3a1e", "#d6e08a", "#6b4a2a"], n: 2 },      // dark bumpy Hass
    "limes": { art: "produce", shape: "citrus", c: ["#5aa63a", "#c8e48a", "#3f7a2a"], n: 4 },
    "tomatillos": { art: "produce", shape: "round", c: ["#8ab83a", "#e8e0b0", "#c8b87a"], n: 3 },      // with papery husks
    "nopales": { art: "produce", shape: "oval", c: ["#4f8a3a", "#8ab85a", "#3f6e2a"], n: 2 },         // cactus paddles
    "tunas": { art: "produce", shape: "pear", c: ["#7ab04a", "#c84a6a", "#4f8a3a"], n: 3 },
    "mangos": { art: "produce", shape: "mango", c: ["#f2b51c", "#e85a2a", "#4f8a2e"], n: 2 },         // yellow Ataulfo
    "oranges": { art: "produce", shape: "citrus", c: ["#f7941d", "#fbc06a", "#3f8a2e"], n: 3 },
    // ── bebidas ──
    "orange-juice": { art: "drink", shape: "juice", c: ["#f7941d", "#f2f2f2"] },
    "licuado": { art: "drink", shape: "glass", c: ["#f2e2a8", "#f2f2f2"] },
    "agua-jamaica": { art: "drink", shape: "glass", c: ["#a3162b", "#f2f2f2"] },
    "horchata": { art: "drink", shape: "glass", c: ["#f4ecdc", "#f2f2f2"] },
    "green-juice": { art: "drink", shape: "juice", c: ["#6ab04a", "#f2f2f2"] },
    "atole": { art: "drink", shape: "mug", c: ["#efe2c8", "#c4643a"] },                               // clay jarrito
    "champurrado": { art: "drink", shape: "mug", c: ["#5a3418", "#c4643a"] },
    "cafe-de-olla": { art: "drink", shape: "mug", c: ["#3a2214", "#b8562e"] },                         // clay jarrito
    "water-bottle": { art: "drink", shape: "bottle", c: ["#cfeaf8", "#2f6fc0"] },
    "coconut": { art: "drink", shape: "coconut", c: ["#f4f4ea", "#6b9a3a"] },                          // green coconut with a straw
    // ── chiles y especias ──
    "chile-ancho": { art: "produce", shape: "chili", c: ["#4a1612", "#6b2a1e", "#6b5a2a"], n: 3 },    // dark, wrinkly, dried
    "chile-guajillo": { art: "produce", shape: "chili", c: ["#9a1a14", "#c43a2a", "#6b5a2a"], n: 3 },
    "chipotle": { art: "produce", shape: "chili", c: ["#6b3a24", "#8a5a3a", "#5a4a2a"], n: 4 },
    "mole-poblano": { art: "pile", container: "bowl", grain: "powder", c: ["#5a2418", "#8a3a24"] },   // a mound of mole paste
    "mole-negro": { art: "pile", container: "bowl", grain: "powder", c: ["#1e1412", "#3a2418"] },
    "cinnamon": { art: "wood", shape: "logs", wood: "cedar" },                                          // rolled canela quills, seen from the end
    "chapulines": { art: "pile", container: "basket", grain: "dried", c: ["#b8321e", "#e85a2a"] },
    // ── dulces típicos ──
    "table-chocolate": { art: "dessert", shape: "chocolate", c: ["#5a2e18", "#e8c84a"] },
    "alegria": { art: "bread", shape: "cookie", c: ["#e6cf96", "#7a2a3a"] },                            // amaranth with raisins
    "cocada": { art: "bread", shape: "cookie", c: ["#f4ead4", "#d9a06a"] },
    "jamoncillo": { art: "dessert", shape: "halva", c: ["#f8efe2", "#e88aa0"] },                       // white milk fudge with pink
    "cajeta": { art: "jar", shape: "jam", c: ["#8a4a1e", "#d8321e"], label: true },
    "mazapan": { art: "bread", shape: "cookie", c: ["#d9b07a", "#c99d68"] },                          // round peanut discs
    "palanqueta": { art: "bread", shape: "cookie", c: ["#c8862a", "#f0d098"] },                       // amber brittle with peanuts
    // ── antojitos ──
    "elote": { art: "produce", shape: "corn", c: ["#f6d24a", "#f6f2e6", "#c8b87a"], n: 1 },
    "esquites": { art: "pile", container: "bowl", grain: "beans", c: ["#f6d24a", "#d8321e"] },
    "tamal": { art: "jar", shape: "pouch", c: ["#d9c48a", "#f2e2a8"], label: false },                  // wrapped in a corn husk
    "guajolota": { art: "bread", shape: "roll", c: ["#d9a04a", "#e8c860"] },                           // a tamal inside a bolillo
    // ── artesanías ──
    "alebrije": { art: "toy", type: "alebrije", c: ["#e83a8a", "#2fb0d8", "#f6c21c"] },
    "black-clay-pot": { art: "pottery", type: "pot", pat: "plain", c: ["#1e1e22", "#3a3a40"] },       // glossy barro negro
    "talavera-plate": { art: "pottery", type: "plate", pat: "talavera", c: ["#f6f1e6", "#1f3f9a", "#f6c21c"] },
    "catrina": { art: "toy", type: "doll", c: ["#8a2a8a", "#f2f2f2", "#e83a4a"] },
    "tree-of-life": { art: "plant", shape: "potted", c: ["#e83a4a", "#2fa05a", "#f6c21c"] },          // a colorful clay tree
    "molcajete": { art: "pottery", type: "bowl", pat: "plain", c: ["#4a4a4e", "#2e2e32"] },            // gray volcanic stone
    "obsidian-figure": { art: "art", type: "sculpture", c: ["#1a1a1e", "#4a4a55"] },
    // ── plata y joyería (Taxco) ──
    "silver-ring": { art: "jewelry", type: "ring", metal: "silver",
      stone: { art: "stone", shape: "tumbled", c: ["#2bb3b1", "#7fdcd3", "#4a3b2a"], pat: "veins", gloss: 0.7 } }, // turquoise
    "silver-earrings": { art: "jewelry", type: "earrings", metal: "silver" },
    "silver-bracelet": { art: "jewelry", type: "bracelet", metal: "silver" },
    "silver-necklace": { art: "jewelry", type: "necklace", metal: "silver" },
    "shell-necklace": { art: "jewelry", type: "necklace", metal: "bead", c: ["#f6efe0", "#e8c8a8", "#c8a07a"] },
    // ── juguetes ──
    "loteria": { art: "toy", type: "cards", c: ["#e83a4a", "#2f6fc0", "#f6c21c"] },
    "trompo": { art: "toy", type: "top", c: ["#d8321e", "#f6c21c"] },
    "balero": { art: "toy", type: "yoyo", c: ["#d8321e", "#f6c21c"] },
    "pinata": { art: "toy", type: "pinata", c: ["#f6c21c", "#e83a8a", "#2fb0d8"] },
    "luchador-mask": { art: "toy", type: "luchamask", c: ["#1f4fa8", "#f6c21c", "#f2f2f2"] },
    "jaguar-whistle": { art: "toy", type: "alebrije", c: ["#d8901e", "#2a1a12", "#c4743a"] },          // a clay jaguar with spots
    "marble": { art: "glass", type: "marble", c: ["#2f6fc0", "#9fd3f5"] },
    // ── antigüedades, libros y papeles ──
    "vinyl-record": { art: "book", type: "vinyl", c: ["#1a1a1a", "#f6c21c"] },
    "pocket-watch": { art: "object", type: "watch", c: ["#d9b04a", "#f6f1e6"] },
    "old-key": { art: "object", type: "key", c: ["#b8923a", "#6b4a1a"] },
    "exvoto": { art: "art", type: "painting", c: ["#c8b07a", "#2f6fc0", "#d8321e"] },
    "old-button": { art: "material", shape: "buttons", c: ["#d9b04a", "#8a6a1a"] },
    "old-postcard": { art: "book", type: "postcard", c: ["#e8d8b0", "#8a5a3a"] },
    "stamp": { art: "book", type: "stamp", c: ["#d8321e", "#e8d8b0"] },
    "bottle-cap": { art: "material", shape: "buttons", c: ["#d8321e", "#f2f2f2"] },
    "metro-ticket": { art: "object", type: "ticket", c: ["#f7941d", "#f2f2f2"] },
    "used-book": { art: "book", type: "book", c: ["#b8321e", "#e8d8b0"] },
    "comic": { art: "book", type: "comic", c: ["#f6c21c", "#d8321e", "#2f6fc0"] },
    // ── monedas y billetes ──
    "coin-1-peso": { art: "coin", metal: "nickel", sym: "number", value: "1", worn: 0.1 },
    "coin-10-pesos": { art: "coin", metal: "brass", sym: "number", value: "10", worn: 0.1 },
    "coin-20-commemorative": { art: "coin", metal: "gold", sym: "head", value: "20", worn: 0 },
    "silver-peso": { art: "coin", metal: "silver", sym: "eagle", worn: 0.3 },                          // eagle with the snake
    "eight-reales": { art: "coin", metal: "silver", sym: "head", worn: 0.5, shape: "irregular" },      // the king's head
    "old-banknote": { art: "note", c: ["#4a7a5a", "#c8a06a"], value: "1000", pat: "portrait" },
    // ── recuerdos, ropa y playa ──
    "palm-hat": { art: "clothes", type: "sunhat", pat: "plain", c: ["#e8cc8a", "#8a5a2a"] },           // woven palm
    "aztec-calendar": { art: "pottery", type: "plate", pat: "ancient", c: ["#9a968c", "#5a5650", "#c8c0b0"] }, // a round carved stone
    "sunglasses": { art: "clothes", type: "sunglasses", c: ["#1a1a1a", "#3a3a3a"] },
    "sunscreen": { art: "beauty", shape: "tube", c: ["#f7941d", "#f6f6f2"] },
    "cap": { art: "clothes", type: "cap", pat: "plain", c: ["#d8321e", "#f2f2f2"] },
    "flip-flop": { art: "clothes", type: "sandals", c: ["#2f6fc0", "#f2f2f2"] },
    // ── mariscos ──
    "red-snapper": { art: "fish", shape: "whole", c: ["#d8443a", "#f2b0a0"] },
    "shrimp": { art: "fish", shape: "shrimp", c: ["#f28a6a", "#f6c4b0"] },
    "octopus": { art: "fish", shape: "octopus", c: ["#9a4a7a", "#e8a0c0"] },                           // (no octopus shape yet)
    // ── hallazgos de la naturaleza y la playa ──
    "shark-tooth": { art: "stone", shape: "point", c: ["#f2ede0", "#d8d0c0", "#8a8070"], pat: "plain", gloss: 0.6 },
    "driftwood": { art: "wood", shape: "log", wood: "olive" },
    "message-bottle": { art: "object", type: "messagebottle", c: ["#4f9a6a", "#e8dcb8"] },
    "pelican-feather": { art: "plant", shape: "palmfrond", c: ["#8a7a6a", "#5a4a3a"] },
    "zanate-feather": { art: "plant", shape: "palmfrond", c: ["#1a1a2a", "#3a3a6a"] },
    "pigeon-feather": { art: "plant", shape: "palmfrond", c: ["#9a9aa5", "#6a6a75"] },
    "deer-eye-seed": { art: "produce", shape: "nut", c: ["#6b3a1e", "#1e1210", "#c8a06a"], n: 1 },    // brown with a black band
    "colorin-seed": { art: "produce", shape: "nut", c: ["#c8241a", "#8a140e", "#3a2a1a"], n: 3 },
    "cochineal": { art: "pile", container: "bowl", grain: "seeds", c: ["#a8a0a8", "#a3162b"] },        // gray bugs, red dye
    "mesquite-pod": { art: "wood", shape: "carob", wood: "almond", c: ["#c8a06a", "#8a6a3a"] },
  },

  // ═════════════════════════════ USA (Seattle: Pike Place, Ballard, Discovery Park, Alki) ═════════════════════════════
  us: {
    // ── coins & bills ──
    "wheat-penny": { art: "coin", metal: "copper", sym: "head", value: "1", worn: 0.4 },               // Lincoln
    "loonie": { art: "coin", metal: "brass", sym: "eagle", value: "1", worn: 0.1 },                    // (a loon: nearest bird)
    "buffalo-nickel": { art: "coin", metal: "nickel", sym: "head", worn: 0.6 },
    "silver-dollar": { art: "coin", metal: "silver", sym: "head", worn: 0.3 },                         // Morgan: Lady Liberty
    "gold-coin": { art: "coin", metal: "gold", sym: "eagle", value: "10", worn: 0.2 },
    "two-dollar-bill": { art: "note", c: ["#5a7a5a", "#d8d8c8"], value: "2", pat: "portrait" },
    "bus-token": { art: "coin", metal: "brass", sym: "hole", worn: 0.3 },
    // ── antiques ──
    "skeleton-key": { art: "object", type: "key", c: ["#6b4a2a", "#3a2a1a"] },
    "worlds-fair-postcard": { art: "book", type: "postcard", c: ["#2fa0d8", "#e85a2a"] },
    "space-needle-pin": { art: "jewelry", type: "brooch", metal: "gold", stone: "#d8321e", c: ["#d8321e", "#f2f2f2"] },
    "old-bottle": { art: "glass", type: "bottle", c: ["#bfe0d8"] },                                    // old aqua glass
    // ── beach & nature finds ──
    "driftwood": { art: "wood", shape: "log", wood: "olive" },
    "glass-float": { art: "glass", type: "ornament", c: ["#4f9a7a"] },
    "message-bottle": { art: "object", type: "messagebottle", c: ["#4f9a6a", "#e8dcb8"] },
    "fir-cone": { art: "wood", shape: "pinecone", wood: "cedar" },
    "maple-leaf": { art: "plant", shape: "palmfrond", c: ["#e8641e", "#c8a01e"] },                     // (no leaf shape yet)
    // ── little street finds ──
    "marble": { art: "glass", type: "marble", c: ["#2f6fc0", "#9fd3f5"] },
    "bottle-cap": { art: "material", shape: "buttons", c: ["#c8ccd2", "#8a8e96"] },
    "guitar-pick": { art: "stone", shape: "point", c: ["#d8321e", "#f26b4b", "#9a1a14"], pat: "plain", gloss: 0.9 },
    // ── produce ──
    "rainier-cherries": { art: "produce", shape: "cherry", c: ["#f6c84a", "#e8504a", "#4f8a2e"], n: 4 }, // yellow with a red blush
    "honeycrisp": { art: "produce", shape: "apple", c: ["#c8282e", "#f6c84a", "#4f8a2e"], n: 3 },
    "blueberries": { art: "produce", shape: "berry", c: ["#3a4a8a", "#7a8ac8", "#4f8a2e"], n: 5 },
    "peaches": { art: "produce", shape: "peach", c: ["#f7943a", "#e8504a", "#4f8a2e"], n: 2 },
    "walla-walla-onions": { art: "produce", shape: "onion", c: ["#e8c88a", "#f6ecd0", "#a0804a"], n: 2 },
    "blackberries": { art: "produce", shape: "berry", c: ["#1e1428", "#4a2a5a", "#4f8a2e"], n: 5 },
    // ── fish stand ──
    "king-salmon": { art: "fish", shape: "whole", c: ["#8a9aa8", "#f2a07a"] },
    "sockeye": { art: "fish", shape: "fillet", c: ["#d8402a", "#f2f2f2"] },
    "dungeness-crab": { art: "fish", shape: "crab", c: ["#e8642a", "#f6c4a0"] },
    "oysters": { art: "shell", shape: "oyster", c: ["#6a6a60", "#e8eef2", "#b7c9d6"], pat: "pearl" },
    "smoked-salmon": { art: "fish", shape: "smoked", c: ["#f2844a", "#c8a06a"] },
    "halibut": { art: "fish", shape: "fillet", c: ["#f6f2ea", "#d8d0c0"] },
    "geoduck": { art: "shell", shape: "clam", c: ["#e8dcc0", "#c8a070", "#8a6a4a"], pat: "rings" },
    // ── flowers ──
    "tulips": { art: "plant", shape: "tulip", c: ["#d8243a", "#4f8a2e"] },
    "dahlias": { art: "plant", shape: "flower", c: ["#e8508a", "#4f8a2e"] },
    "peonies": { art: "plant", shape: "rose", c: ["#f4a0b8", "#4f8a2e"] },
    "sunflowers": { art: "plant", shape: "sunflower", c: ["#f6c21c", "#4f8a2e", "#5a3a1a"] },
    "mixed-bouquet": { art: "plant", shape: "bouquet", c: ["#e8508a", "#4f8a2e", "#f6c21c"] },
    "lavender": { art: "plant", shape: "lavender", c: ["#8a6ac8", "#6b8a5a"] },
    "rose": { art: "plant", shape: "rose", c: ["#c8102e", "#3f7a2a"] },
    // ── bakery ──
    "piroshky": { art: "bread", shape: "roll", c: ["#c88a3e", "#f2e6c8"] },
    "mini-doughnuts": { art: "bread", shape: "donut", c: ["#d9a04a", "#f6efe0"] },                     // cinnamon sugar
    "croissant": { art: "bread", shape: "croissant", c: ["#d9a04a", "#8a5a2a"] },
    "cinnamon-roll": { art: "bread", shape: "roll", c: ["#c8823a", "#f6efe0"] },
    "apple-fritter": { art: "bread", shape: "donut", c: ["#c8823a", "#e8c88a"] },
    "marionberry-pie": { art: "bread", shape: "pie", c: ["#d9a04a", "#4a1a3a"] },
    "cookie": { art: "bread", shape: "cookie", c: ["#d9a04a", "#3a2214"] },
    // ── honey, jam & maple ──
    "wildflower-honey": { art: "jar", shape: "honey", c: ["#e8a51c", "#f2e6c8"], label: true },
    "fireweed-honey": { art: "jar", shape: "honey", c: ["#f6d878", "#d8508a"], label: true },          // very light honey
    "honeycomb": { art: "dessert", shape: "honeycomb", c: ["#f2b51c", "#c8822a"] },
    "huckleberry-jam": { art: "jar", shape: "jam", c: ["#4a1a4a", "#e8d8b0"], label: true },
    "maple-syrup": { art: "jar", shape: "bottle", c: ["#9a4a1a", "#e8d8b0"], label: true },
    "beeswax-candle": { art: "beauty", shape: "candle", c: ["#f2c44a", "#e8a51c"] },
    // ── spice & tea shop ──
    "spice-tea": { art: "jar", shape: "tin", c: ["#c8321e", "#f6c21c"], label: true },
    "smoked-salt": { art: "pile", container: "jar", grain: "powder", c: ["#8a8580", "#3a3a3a"] },
    "salmon-rub": { art: "jar", shape: "jar", c: ["#c8321e", "#2a2a2a"], label: true },
    "cinnamon-sticks": { art: "wood", shape: "logs", wood: "cedar" },
    "saffron": { art: "pile", container: "jar", grain: "dried", c: ["#c8241a", "#f6a01c"] },
    // ── crafts ──
    "mug": { art: "pottery", type: "mug", pat: "plain", c: ["#2f6fa8", "#e8e0d0"] },
    "glass-ornament": { art: "glass", type: "ornament", c: ["#d8508a", "#2fa0d8"] },
    "silver-earrings": { art: "jewelry", type: "earrings", metal: "silver" },
    "sea-glass-necklace": { art: "jewelry", type: "pendant", metal: "silver",
      stone: { art: "stone", shape: "flat", c: ["#5aa66e", "#a8d8b0", "#2f7a46"], pat: "glass", gloss: 0.3 } },
    "agate-pendant": { art: "jewelry", type: "pendant", metal: "silver",
      stone: { art: "stone", shape: "tumbled", c: ["#e8a85c", "#f6dcb0", "#c4622d"], pat: "bands", gloss: 0.6 } },
    // ── books & comics ──
    "paperback": { art: "book", type: "book", c: ["#c8321e", "#f2ead8"] },
    "comic-book": { art: "book", type: "comic", c: ["#f6c21c", "#d8321e", "#2f6fc0"] },
    "vintage-comic": { art: "book", type: "comic", c: ["#e8d8a0", "#2f6fc0", "#d8321e"] },            // yellowed old paper
    "cookbook": { art: "book", type: "book", c: ["#3f8a4a", "#f2ead8"] },
    "vinyl-record": { art: "book", type: "vinyl", c: ["#1a1a1a", "#2fa0d8"] },
    // ── coffee & hot dog cart ──
    "drip-coffee": { art: "drink", shape: "coffee", c: ["#3a2214", "#f2f2f2"] },
    "latte": { art: "drink", shape: "mug", c: ["#d8b48a", "#f2f2f2"] },
    "hot-chocolate": { art: "drink", shape: "mug", c: ["#5a2e18", "#d8321e"] },
    "seattle-dog": { art: "dish", shape: "hotdog", c: ["#c8642e", "#f2ecd8"] },                        // with cream cheese
    "pretzel": { art: "bread", shape: "pretzel", c: ["#9a5a24", "#f2f2f2"] },
    "water": { art: "drink", shape: "bottle", c: ["#cfeaf8", "#2f6fc0"] },
    // ── nature center gift shop ──
    "bird-guide": { art: "book", type: "book", c: ["#2f6fc0", "#f2ead8"] },
    "park-pin": { art: "jewelry", type: "brooch", metal: "gold", stone: "#3f8a4a", c: ["#3f8a4a", "#f2f2f2"] },
    "trail-map": { art: "book", type: "map", c: ["#e8dcb0", "#4f8a4a"] },
    "binoculars": { art: "object", type: "binoculars", c: ["#2a2a2a", "#5a5a5a"] },
    "orca-plush": { art: "toy", type: "teddy", c: ["#1a1a1a", "#f2f2f2"] },
    // ── Alki beach kiosk ──
    "ice-cream": { art: "dessert", shape: "icecream", c: ["#f4a0b8", "#d9a04a"] },
    "fish-and-chips": { art: "dish", shape: "plate", c: ["#e0a040", "#f6d878"] },
    "clam-chowder": { art: "dish", shape: "soup", c: ["#f2ead8", "#c8a06a"] },
    "popsicle": { art: "dessert", shape: "icecream", c: ["#d8321e", "#f6c21c"] },
    "saltwater-taffy": { art: "dessert", shape: "candy", c: ["#f4a0b8", "#f2f2f2"] },
    // ── beach shop ──
    "kite": { art: "toy", type: "kite", c: ["#d8321e", "#f6c21c", "#2f6fc0"] },
    "sand-bucket": { art: "object", type: "bucket", c: ["#d8321e", "#f6c21c"] },
    "sunglasses": { art: "clothes", type: "sunglasses", c: ["#1a1a1a", "#3a3a3a"] },
    "beach-ball": { art: "toy", type: "ball", c: ["#d8321e", "#f6c21c", "#2f6fc0"] },
    "sunscreen": { art: "beauty", shape: "tube", c: ["#f6f6f2", "#2f8ab8"] },
  },

  // ═════════════════════════════ GERMANY (Berlin markets and flea markets, Rügen) ═════════════════════════════
  de: {
    // ── coins & banknotes ──
    "ddr-pfennig": { art: "coin", metal: "nickel", sym: "tree", value: "1", worn: 0.3 },              // light aluminium, oak leaves
    "ddr-mark": { art: "coin", metal: "nickel", sym: "number", value: "1", worn: 0.3 },
    "groschen": { art: "coin", metal: "brass", sym: "number", value: "10", worn: 0.3 },
    "d-mark": { art: "coin", metal: "nickel", sym: "eagle", worn: 0.2 },
    "five-mark": { art: "coin", metal: "silver", sym: "number", value: "5", worn: 0.2 },
    "old-pfennig": { art: "coin", metal: "copper", sym: "eagle", worn: 0.55 },                         // the Kaiser's eagle
    "inflation-note": { art: "note", c: ["#c8b08a", "#7a3a6a"], value: "1 Mio", pat: "building" },
    "ddr-banknote": { art: "note", c: ["#4a7a5a", "#c8b07a"], value: "20", pat: "portrait" },         // Goethe, green
    "gold-mark": { art: "coin", metal: "gold", sym: "head", value: "10", worn: 0.15 },
    // ── antiques and Berlin treasures ──
    "stamp": { art: "book", type: "stamp", c: ["#c8321e", "#e8d8b0"] },
    "old-postcard": { art: "book", type: "postcard", c: ["#c8b08a", "#5a4a3a"] },                      // sepia
    "old-key": { art: "object", type: "key", c: ["#6b4a2a", "#3a2a1a"] },
    "pioneer-badge": { art: "object", type: "medal", c: ["#1f4fa8", "#f6c21c"] },
    "wall-piece": { art: "stone", shape: "chunky", c: ["#a8a8a0", "#e83a8a", "#2fa0d8"], pat: "spots", gloss: 0.1 }, // concrete + graffiti
    "pocket-watch": { art: "object", type: "watch", c: ["#c8ccd2", "#f6f1e6"] },
    "bottle-cap": { art: "material", shape: "buttons", c: ["#c8ccd2", "#8a8e96"] },
    // ── beach and forest finds ──
    "driftwood": { art: "wood", shape: "log", wood: "olive" },
    "message-bottle": { art: "object", type: "messagebottle", c: ["#4f9a6a", "#e8dcb8"] },
    "net-float": { art: "glass", type: "ornament", c: ["#4f9a7a"] },
    "gull-feather": { art: "plant", shape: "palmfrond", c: ["#f2f2f2", "#a8b0b8"] },
    "pinecone": { art: "wood", shape: "pinecone", wood: "pine" },
    "jay-feather": { art: "plant", shape: "palmfrond", c: ["#3a7ad8", "#1a1a2a"] },                    // blue with black bars
    "antler": { art: "wood", shape: "branch", wood: "birch" },                                         // pale and branched
    "four-leaf-clover": { art: "plant", shape: "seedling", c: ["#3f9a3a", "#2f7a2a"] },
    "acorn": { art: "wood", shape: "acorn", wood: "oak" },
    "chestnut": { art: "produce", shape: "nut", c: ["#6b3418", "#c8a06a", "#3a2a1a"], n: 2 },         // glossy brown
    "birch-bark": { art: "wood", shape: "bark", wood: "birch" },
    "duck-feather": { art: "plant", shape: "palmfrond", c: ["#8a6a4a", "#4a3a2a"] },
    // ── amber jewelry ──
    "amber-necklace": { art: "jewelry", type: "necklace", metal: "bead", c: ["#e8901a", "#f6c04a", "#a8520e"] },
    // ── books ──
    "mosaik": { art: "book", type: "comic", c: ["#f6c21c", "#d8321e", "#2f6fc0"] },
    "asterix": { art: "book", type: "comic", c: ["#f6c21c", "#2f6fc0", "#d8321e"] },
    "city-map": { art: "book", type: "map", c: ["#e8dcb0", "#c8321e"] },
    "fairy-tales": { art: "book", type: "book", c: ["#a8241e", "#d9b04a"] },
    "hiking-map": { art: "book", type: "map", c: ["#e8dcb0", "#3f8a4a"] },
    // ── records, radios, cameras ──
    "record": { art: "book", type: "vinyl", c: ["#1a1a1a", "#f2f2f2"] },
    "cassette": { art: "book", type: "cassette", c: ["#1a1a1a", "#f2ead8"] },
    "record-player": { art: "object", type: "radio", c: ["#2a2a2a", "#c8ccd2"] },
    "radio": { art: "object", type: "radio", c: ["#c8321e", "#f2ead8"] },
    "walkman": { art: "object", type: "radio", c: ["#f6c21c", "#2a2a2a"] },
    "praktica": { art: "object", type: "camera", c: ["#2a2a2a", "#c8ccd2"] },
    "leica": { art: "object", type: "camera", c: ["#c8ccd2", "#1a1a1a"] },
    // ── second-hand clothes ──
    "jeans-jacket": { art: "clothes", type: "jacket", pat: "denim", c: ["#3a5a8a", "#c8a06a"] },
    "leather-jacket": { art: "clothes", type: "jacket", pat: "plain", c: ["#1a1a1a", "#4a4a4a"] },
    "track-jacket": { art: "clothes", type: "jacket", pat: "stripes", c: ["#1f4fa8", "#f2f2f2"] },
    "sweater": { art: "clothes", type: "sweater", pat: "knit", c: ["#b8241e", "#f2f2f2"] },
    "sunglasses": { art: "clothes", type: "sunglasses", c: ["#1a1a1a", "#3a3a3a"] },
    "beanie": { art: "clothes", type: "beanie", pat: "knit", c: ["#3f7a4a", "#f2f2f2"] },
    "scarf": { art: "clothes", type: "scarf", pat: "knit", c: ["#6a3a8a", "#c8b0d8"] },
    // ── old toys ──
    "marble": { art: "glass", type: "marble", c: ["#d8321e", "#2f6fc0", "#f6c21c"] },
    "teddy": { art: "toy", type: "teddy", c: ["#a0683a", "#e8c8a0"] },
    "toy-car": { art: "toy", type: "car", c: ["#d8321e", "#c8ccd2"] },
    "board-game": { art: "toy", type: "board", c: ["#2f6fc0", "#f6c21c", "#d8321e"] },
    "sandman": { art: "toy", type: "doll", c: ["#d8321e", "#f2f2f2"] },                                // red pointy hat, white beard
    "gameboy": { art: "object", type: "radio", c: ["#b8b8b0", "#4a4a8a"] },                            // (no game console type)
    "playmobil": { art: "toy", type: "doll", c: ["#f6c21c", "#d8321e", "#2f6fc0"] },
    // ── Imbiss, Späti, kiosk ──
    "currywurst": { art: "meat", shape: "sausage", c: ["#c8321e", "#f6c21c"] },
    "bratwurst": { art: "meat", shape: "sausage", c: ["#a8642e", "#e8d0a0"] },
    "fries": { art: "dessert", shape: "churro", c: ["#f2c040", "#e23a3a", "#ffffff"] },               // fries in a striped paper cup
    "bulette": { art: "meat", shape: "steak", c: ["#7a4a2a", "#a8683a"] },
    "chips": { art: "jar", shape: "pouch", c: ["#f6c21c", "#d8321e"], label: true },
    "club-mate": { art: "drink", shape: "bottle", c: ["#c8962a", "#6b4a1a"] },
    "apple-spritzer": { art: "drink", shape: "glass", c: ["#e8c84a", "#f2f2f2"] },
    "gummy-bears": { art: "dessert", shape: "jelly", c: ["#d8321e", "#f6c21c", "#3f9a3a"] },
    "chocolate": { art: "dessert", shape: "chocolate", c: ["#5a2e18", "#7a3a8a"] },                    // purple wrapper
    "sherbet": { art: "jar", shape: "pouch", c: ["#f4a0b8", "#f6f2f0"], label: true },
    "ice-pop": { art: "dessert", shape: "icecream", c: ["#f4a0b8", "#f2f2f2"] },
    "hot-cocoa": { art: "drink", shape: "mug", c: ["#5a2e18", "#f2f2f2"] },
    // ── fruit and vegetables ──
    "apples": { art: "produce", shape: "apple", c: ["#c8282e", "#f6c84a", "#4f8a2e"], n: 3 },
    "potatoes": { art: "produce", shape: "potato", c: ["#c8a06a", "#a07a4a"], n: 3 },
    "strawberries": { art: "produce", shape: "heart", c: ["#d8243a", "#f6c84a", "#3f8a2e"], n: 4 },
    "cherries": { art: "produce", shape: "cherry", c: ["#a3162b", "#d8321e", "#3f8a2e"], n: 3 },
    "asparagus": { art: "produce", shape: "long", c: ["#f2ecd8", "#e8dcb8", "#c8c0a0"], n: 4 },       // white Spargel
    "chanterelles": { art: "produce", shape: "mushroom", c: ["#f2b51c", "#f6d878"], n: 3 },
    "pickles": { art: "jar", shape: "pickles", c: ["#6b8a2e", "#d8d0b0"], label: true },
    // ── bakery ──
    "pretzel": { art: "bread", shape: "pretzel", c: ["#9a5a24", "#f2f2f2"] },
    "schrippe": { art: "bread", shape: "roll", c: ["#d9a04a", "#f2e6c8"] },
    "pfannkuchen": { art: "bread", shape: "concha", c: ["#c8823a", "#fbf7f0"] },                        // a Berliner: no hole, sugar on top
    "franzbroetchen": { art: "bread", shape: "croissant", c: ["#b8732a", "#5a3418"] },
    "bienenstich": { art: "bread", shape: "cake", c: ["#f2e2b8", "#e8c06a", "#d9a04a"] },
    "stollen": { art: "bread", shape: "loaf", c: ["#f6f2ea", "#c8a06a"] },                             // covered in powdered sugar
    "lebkuchen": { art: "bread", shape: "cookie", c: ["#8a4a1e", "#f2f2f2"] },
    // ── döner stand ──
    "doener": { art: "meat", shape: "doner", c: ["#a8642e", "#e8d0a0"] },
    "falafel": { art: "dish", shape: "falafel", c: ["#7a4a1e", "#e8c88a"] },
    "boerek": { art: "bread", shape: "burekas", c: ["#e0b050", "#f2e6c8"] },
    "ayran": { art: "drink", shape: "cup", c: ["#f6f6f2", "#2f6fc0"] },
    "baklava": { art: "dessert", shape: "baklava", c: ["#d9a04a", "#6f9a3a"] },
    // ── Fischbrötchen (Rügen) ──
    "bismarck": { art: "fish", shape: "smoked", c: ["#a8b0b8", "#e8e0d0"] },                         // pickled herring on paper
    "matjes": { art: "fish", shape: "fillet", c: ["#c8a0a8", "#e8e0e0"] },
    "backfisch": { art: "fish", shape: "fillet", c: ["#d9a04a", "#f6d878"] },                         // fried fish in golden batter
  },
};

// Give every item without art its look.
for (const c of Object.keys(MK_LOOKS)) for (const it of MK_ITEMS[c] || []) if (!it.art && MK_LOOKS[c][it.id]) it.art = MK_LOOKS[c][it.id];

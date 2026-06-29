// ═══════════════════════════════════════
// data.js — FigureStyle Dataset
// Semua data tipe tubuh, rekomendasi baju,
// dan styling tips
// ═══════════════════════════════════════

const BODY_TYPE_DATA = {
  hourglass: {
    name: "Hourglass",
    tagline: "Bahu & pinggul seimbang, pinggang terdefinisi",
    desc: "Tubuh hourglass memiliki rasio bahu dan pinggul yang hampir sama, dengan pinggang yang lebih kecil. Ini dianggap sebagai proporsional ideal dalam fashion.",
    highlight: "Pinggang ramping adalah aset utama — tonjolkan dengan pakaian yang fitted di bagian tengah.",
    doWear: [
      "Wrap dress & wrap top — menonjolkan pinggang alami",
      "Bodycon dress dengan material stretch",
      "High-waist trousers & rok A-line",
      "Blazer berstruktur yang nipped di pinggang",
      "Belt lebar untuk menegaskan pinggang",
      "V-neck & sweetheart neckline",
      "Pencil skirt & midi flare skirt",
    ],
    avoid: [
      "Boxy oversize tanpa definisi pinggang",
      "Drop-waist silhouette",
      "Pakaian terlalu ketat (menyesakkan lekukan)",
      "Rok peplum berlebihan di pinggul",
    ],
    colors: ["Semua warna cocok", "Warna solid menonjolkan siluet", "Pattern vertikal memanjangkan"],
    occasions: ["Formal: Fitted blazer + pencil skirt", "Casual: Wrap top + jeans", "Evening: Bodycon midi dress"],
  },

  pear: {
    name: "Pear / Triangle",
    tagline: "Pinggul & paha lebih lebar dari bahu",
    desc: "Bentuk pear memiliki pinggul yang lebih lebar dibanding bahu, dengan pinggang yang terdefinisi. Tujuan styling adalah menyeimbangkan upper & lower body.",
    highlight: "Fokus pada upper body untuk menciptakan ilusi bahu yang lebih luas dan keseimbangan visual.",
    doWear: [
      "Off-shoulder & cold shoulder top — memperlebar bahu",
      "Boat neck & square neck top",
      "Blazer dengan shoulder pad ringan",
      "A-line & flare skirt — mengalir melewati pinggul",
      "Dark-colored bottoms + bright top",
      "High-waist flare jeans",
      "Ruffle atau detail di area dada",
      "Palazzo pants yang flowing",
    ],
    avoid: [
      "Skinny jeans polos tanpa penyeimbang atas",
      "Halter neck yang mempersempit bahu",
      "Detail berlebihan di pinggul (kantong besar, ruffle bawah)",
      "Trumpet/mermaid skirt yang sangat ketat di paha",
    ],
    colors: ["Top terang, bawahan gelap", "Warna solid di bawah", "Print & pattern di atas"],
    occasions: ["Formal: Blazer structured + wide-leg trousers", "Casual: Flowy top + dark jeans", "Evening: Off-shoulder cocktail dress"],
  },

  apple: {
    name: "Apple / Round",
    tagline: "Tubuh lebih penuh di tengah, bahu & pinggul seimbang",
    desc: "Bentuk apple cenderung memiliki dada dan perut yang lebih menonjol. Tujuan styling adalah menciptakan definisi di tubuh dan mengalihkan perhatian ke kaki dan tulang selangka.",
    highlight: "Ciptakan garis vertikal dan tonjolkan dekolte & kaki untuk siluet yang memanjang.",
    doWear: [
      "Empire waist dress — definisi di bawah dada",
      "V-neck dalam untuk memanjangkan leher & dada",
      "Wrap dress dengan draping lembut",
      "Flowy midi & maxi dress",
      "Tunic panjang + legging",
      "Cardigan panjang atau blazer yang jatuh lurus",
      "Monochromatic look (satu warna head-to-toe)",
      "Bootleg atau straight-leg pants",
    ],
    avoid: [
      "Baju crop atau crop top ketat",
      "Tuck-in ketat yang menonjolkan perut",
      "Belt lebar di pinggang",
      "Bahan terlalu stretch atau kaku",
      "Detail kantong besar di perut",
    ],
    colors: ["Warna gelap di tengah menciptakan slimming effect", "Monochromatic paling elegan", "Avoid horizontal stripes di tengah"],
    occasions: ["Formal: Wrap dress + blazer panjang", "Casual: Tunic + straight pants", "Evening: Empire waist gown"],
  },

  rectangle: {
    name: "Rectangle",
    tagline: "Bahu, pinggang & pinggul hampir sama lebar",
    desc: "Tubuh rectangle / straight memiliki lekukan minimal. Tujuan styling adalah menciptakan ilusi lengkungan dan memberikan definisi pada tubuh.",
    highlight: "Ciptakan lekukan dengan layering, tekstur, dan detail strategis di pinggang & pinggul.",
    doWear: [
      "Peplum top & blouse — menambah volume di pinggul",
      "Ruffle & draped detail untuk dimensi",
      "A-line skirt dengan volume",
      "Crop top + high-waist bottoms",
      "Belted outfit di pinggang",
      "Boyfriend blazer dengan belt",
      "Horizontal stripes & bold patterns",
      "Layered outfit (jaket, vest, cardigan)",
    ],
    avoid: [
      "Baju lurus tanpa detail dari atas ke bawah",
      "Drop-waist yang menghilangkan lekukan",
      "Pakaian terlalu oversized (menghilangkan bentuk)",
    ],
    colors: ["Bebas bereksplorasi dengan warna dan pattern", "Horizontal stripes justru menguntungkan", "Colorblock menciptakan definisi visual"],
    occasions: ["Formal: Peplum blazer + pencil skirt", "Casual: Crop top + high-waist wide-leg jeans", "Evening: Ruffle cocktail dress"],
  },

  inverted: {
    name: "Inverted Triangle",
    tagline: "Bahu lebih lebar dari pinggul",
    desc: "Tubuh inverted triangle memiliki bahu yang lebih lebar, dada menonjol, dan pinggul yang lebih sempit. Tujuan styling adalah menambah volume di bawah dan meminimalkan area atas.",
    highlight: "Perluas bagian bawah tubuh dengan full skirt dan detail di pinggul untuk keseimbangan.",
    doWear: [
      "Full skirt & A-line skirt — menambah volume pinggul",
      "Wide-leg & flare trousers",
      "Peplum & ruffle di bagian bawah",
      "V-neck untuk memanjangkan upper body",
      "Skinny jeans + oversized knit tucked in",
      "Bright-colored bottoms + simple top",
      "High-waist pants dengan kantong samping",
      "Maxi dress dengan detail di rok",
    ],
    avoid: [
      "Off-shoulder & boat neck yang memperlebar bahu",
      "Shoulder pad & puff sleeve",
      "Halter neck ketat yang menonjolkan lebar bahu",
      "Horizontal stripe di atas",
      "Baju dengan detail berlebihan di bahu",
    ],
    colors: ["Gelap di atas, terang di bawah", "Print bold di bagian rok/celana", "Solid netral di atas"],
    occasions: ["Formal: Simple blouse + flared midi skirt", "Casual: V-neck tee + wide-leg pants", "Evening: Column dress dengan detail rok"],
  },
};

// ── STYLING DATA PER KATEGORI ──
const STYLING_DATA = {
  casual: [
    { type: "Hourglass", name: "Weekend OOTD", desc: "Wrap knit top + high-waist wide-leg jeans + mule. Pinggang tertutup belt tipis.", items: ["Wrap top", "High-waist jeans", "Belt tipis", "Mule"] },
    { type: "Pear", name: "Market Run", desc: "Bright oversized linen shirt (tucked front) + dark straight jeans + sneakers.", items: ["Linen shirt cerah", "Dark jeans", "Sneakers putih"] },
    { type: "Apple", name: "Coffee Walk", desc: "Flowy printed tunic + legging hitam + sneakers. Simple, nyaman, tetap stylish.", items: ["Tunic printed", "Legging hitam", "Sneakers"] },
    { type: "Rectangle", name: "Street Chic", desc: "Crop hoodie + high-waist cargo pants + chunky sneakers. Belt di pinggang.", items: ["Crop hoodie", "Cargo pants", "Chunky sneakers", "Belt"] },
    { type: "Inverted", name: "Laid-back Day", desc: "Simple V-neck tee (tucked) + bright wide-leg linen pants + flat sandal.", items: ["V-neck tee", "Wide-leg pants cerah", "Flat sandal"] },
  ],
  formal: [
    { type: "Hourglass", name: "Corporate Queen", desc: "Blazer structured nipped-waist + pencil skirt knee-length + pointed heels.", items: ["Blazer nipped waist", "Pencil skirt", "Pointed heels", "Simple blouse"] },
    { type: "Pear", name: "Office Ready", desc: "Boat-neck blouse (bright) + wide-leg tailored trousers (dark) + block heels.", items: ["Boat-neck blouse", "Wide-leg trousers gelap", "Block heels"] },
    { type: "Apple", name: "Executive Wrap", desc: "Wrap dress midi dengan blazer panjang + kitten heels + tote bag kulit.", items: ["Wrap dress midi", "Blazer panjang", "Kitten heels", "Tote kulit"] },
    { type: "Rectangle", name: "Power Suit", desc: "Peplum blazer + high-waist straight trousers + belt + stiletto. Monochromatic.", items: ["Peplum blazer", "Straight trousers", "Stiletto", "Belt lebar"] },
    { type: "Inverted", name: "Balanced Boardroom", desc: "Fitted V-neck blouse + A-line midi skirt + court heels. Gelap di atas, terang di bawah.", items: ["V-neck blouse", "A-line midi skirt", "Court heels"] },
  ],
  streetwear: [
    { type: "Hourglass", name: "Urban Curve", desc: "Cropped leather jacket + ribbed bodysuit + high-waist cargo + chunky boot.", items: ["Leather jacket crop", "Ribbed bodysuit", "High-waist cargo", "Chunky boot"] },
    { type: "Pear", name: "Upper Game", desc: "Graphic oversized tee + baggy pants gelap + Air Force. Layering jaket.", items: ["Graphic tee oversize", "Baggy pants gelap", "Sneakers AF1", "Jaket"] },
    { type: "Apple", name: "Long Silhouette", desc: "Longline hoodie + legging + high-top sneakers. Satu warna gelap from head to toe.", items: ["Longline hoodie", "Legging hitam", "High-top sneakers"] },
    { type: "Rectangle", name: "Edgy Layer", desc: "Crop biker jacket + graphic tee + boyfriend jeans + combat boots + belt chain.", items: ["Biker jacket", "Graphic tee", "Boyfriend jeans", "Combat boots"] },
    { type: "Inverted", name: "Skater Chic", desc: "Plain crop tee + wide-leg jogger + high-top sneakers + crossbody bag. Pop warna di bawah.", items: ["Crop tee plain", "Wide-leg jogger", "High-top sneakers"] },
  ],
  evening: [
    { type: "Hourglass", name: "Cocktail Night", desc: "Bodycon midi dress + strappy heels + small clutch. Let the silhouette speak.", items: ["Bodycon midi", "Strappy heels", "Clutch"] },
    { type: "Pear", name: "Femme Fatale", desc: "Off-shoulder cocktail dress dengan A-line skirt + nude heels + statement earring.", items: ["Off-shoulder dress", "A-line skirt", "Nude heels", "Statement earring"] },
    { type: "Apple", name: "Effortless Glam", desc: "Empire-waist chiffon gown + embellished sandal + statement necklace.", items: ["Empire-waist gown", "Embellished sandal", "Statement necklace"] },
    { type: "Rectangle", name: "Showstopper", desc: "Ruffle tiered midi dress dengan volume di rok + block heels. Bold pattern.", items: ["Ruffle tiered dress", "Block heels", "Bold earring"] },
    { type: "Inverted", name: "Sleek Evening", desc: "Slip dress dengan detail ruffle di rok + platform heels + minimal jewelry.", items: ["Slip dress", "Ruffle rok detail", "Platform heels"] },
  ],
};
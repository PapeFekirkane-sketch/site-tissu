/* ================================================================
   MAISON DU TISSU — data.js v7
   Tous les types de tissus utilisés au Sénégal — Hommes & Femmes
   Images : Unsplash/Pexels (URLs en ligne fiables — pas d'images locales)
   ================================================================ */

const STORE = {
  name: "Maison du Tissu",
  slogan: "L'Élégance des Tissus du Monde",
  phone: "+221 78 863 65 77",
  whatsapp: "221788636577",
  email: "maisondetissu@gmail.com",
  address: "Marché Central de Thiès, Sénégal",
  hours: "Lundi – Samedi : 8h00 – 20h00",
  facebook: "#",
  instagram: "https://www.instagram.com/fekirkane/",
  tiktok: "https://www.tiktok.com/@abdoulaye.kane522"
};

/* ── CATÉGORIES PAR GENRE ────────────────────────────────────────── */
const CAT_FEMME = [
  { id: "wax", name: "Wax / Ankara", icon: "<i class=\"fas fa-palette\"></i>" },
  { id: "bazin_f", name: "Bazin Riche", icon: "<i class=\"fas fa-sparkles\"></i>" },
  { id: "brode", name: "Brodé", icon: "<i class=\"fas fa-needle\"></i>" },
  { id: "dentelle", name: "Dentelle", icon: "<i class=\"fas fa-flower\"></i>" },
  { id: "ndop", name: "Ndop", icon: "<i class=\"fas fa-circle\"></i>" },
  { id: "lepi", name: "Lépi / Tissé", icon: "<i class=\"fas fa-yarn\"></i>" },
  { id: "gara", name: "Gara / Tie-Dye", icon: "<i class=\"fas fa-rainbow\"></i>" },
  { id: "mousseline", name: "Mousseline", icon: "<i class=\"fas fa-feather\"></i>" },
  { id: "voile", name: "Voile", icon: "<i class=\"fas fa-wind\"></i>" },
  { id: "satin_f", name: "Satin / Soie", icon: "<i class=\"fas fa-gem\"></i>" },
];

const CAT_HOMME = [
  { id: "getzner", name: "Getzner", icon: "<i class=\"fas fa-shirt\"></i>" },
  { id: "bazin_h", name: "Bazin Homme", icon: "<i class=\"fas fa-sparkles\"></i>" },
  { id: "damassh", name: "Damassé / Jacquard", icon: "<i class=\"fas fa-gem\"></i>" },
  { id: "kente", name: "Kente / Tissé", icon: "<i class=\"fas fa-thread\"></i>" },
  { id: "ndop_h", name: "Ndop Homme", icon: "<i class=\"fas fa-circle\"></i>" },
  { id: "lepi_h", name: "Lépi Homme", icon: "<i class=\"fas fa-yarn\"></i>" },
  { id: "lin", name: "Lin / Chanvre", icon: "<i class=\"fas fa-leaf\"></i>" },
  { id: "oxford", name: "Oxford / Satin", icon: "<i class=\"fas fa-hat-cowboy\"></i>" },
  { id: "casimir", name: "Casimir / Drap", icon: "<i class=\"fas fa-medal\"></i>" },
];

/* ── PRODUITS FEMME ──────────────────────────────────────────────── */
const PRODUCTS_FEMME = [

  /* ===== WAX / ANKARA ===== */
  {
    id: 101, name: "Wax Premium Ankara", genre: "femme", category: "wax",
    price: 3500, priceDisplay: "3 500 FCFA", unit: "yard",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Tissu Wax 100% coton de haute qualité aux motifs Ankara vibrants et inaltérables. Résistant au lavage, double face imprimée, idéal pour robes, boubous et ensembles de cérémonie. Motifs géométriques et floraux tendance Dakar.",
    origin: "Hollande", grammage: "150 g/m²",
    img: "https://i.pinimg.com/736x/96/2b/b8/962bb8df81a01b276b20715f4ab859e0.jpg"
  },

  {
    id: 102, name: "Wax Africain Classique", genre: "femme", category: "wax",
    price: 2500, priceDisplay: "2 500 FCFA", unit: "yard",
    oldPrice: 3200, oldPriceDisplay: "3 200 FCFA", inStock: true, isNew: false, isPromo: true,
    description: "Wax africain aux couleurs vives et résistantes. Polyvalent, du quotidien aux événements spéciaux. Motifs fleuris et géométriques typiques de l'Afrique de l'Ouest.",
    origin: "Ghana", grammage: "140 g/m²",
    img: "https://i.pinimg.com/736x/15/ea/6a/15ea6a965ad808d76d5f76c2488ad1b6.jpg"
  },

  {
    id: 103, name: "Wax Java Hollande", genre: "femme", category: "wax",
    price: 4500, priceDisplay: "4 500 FCFA", unit: "yard",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: true, isPromo: false,
    description: "Wax Java importé directement de Hollande. Motifs fins et élégants, couleurs éclatantes inaltérables au lavage. Imprimé recto-verso à la cire véritable — la référence haut de gamme.",
    origin: "Hollande", grammage: "160 g/m²",
    img: "https://i.pinimg.com/1200x/46/21/cc/4621cc800c0e4c98cdbad1aa4f459af2.jpg"
  },

  {
    id: 104, name: "Wax Super Imprimé Dakar", genre: "femme", category: "wax",
    price: 3200, priceDisplay: "3 200 FCFA", unit: "yard",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: true, isPromo: false,
    description: "Wax super imprimé tendance Dakar, aux motifs riches et colorés inspirés de la mode sénégalaise actuelle. Très populaire pour les tenues de fête et cérémonies.",
    origin: "Nigeria", grammage: "145 g/m²",
    img: "https://i.pinimg.com/736x/a9/47/87/a947876aaffdb85ee975c14be10e23f4.jpg"
  },

  /* ===== BAZIN RICHE FEMME ===== */
  {
    id: 105, name: "Bazin Riche Doré Femme", genre: "femme", category: "bazin_f",
    price: 12000, priceDisplay: "12 000 FCFA", unit: "yard",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Bazin riche doré pour femme, de première qualité fabriqué en Guinée. Brillance exceptionnelle et texture soyeuse inégalée. Parfait pour cérémonies, mariages et baptêmes.",
    origin: "Guinée", grammage: "200 g/m²",
    img: "https://i.pinimg.com/736x/73/32/19/73321902fdcbee6c89f9332c0ea606ab.jpg"
  },

  {
    id: 106, name: "Bazin Brodé Premium Femme", genre: "femme", category: "bazin_f",
    price: 15000, priceDisplay: "15 000 FCFA", unit: "yard",
    oldPrice: 18000, oldPriceDisplay: "18 000 FCFA", inStock: true, isNew: false, isPromo: true,
    description: "Bazin avec broderies dorées soigneusement travaillées. Look royal et élégant pour les grandes occasions féminines sénégalaises.",
    origin: "Guinée", grammage: "220 g/m²",
    img: "https://i.pinimg.com/736x/5f/6b/47/5f6b477f15ab4fa0f0e882811edeabfd.jpg"
  },

  {
    id: 107, name: "Bazin Couleurs Vives Femme", genre: "femme", category: "bazin_f",
    price: 8500, priceDisplay: "8 500 FCFA", unit: "yard",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Bazin classique disponible en blanc, bleu électrique, vert émeraude, rose fuchsia et rouge bordeaux. Brillance parfaite pour une élégance quotidienne accessible.",
    origin: "Mali", grammage: "190 g/m²",
    img: "https://i.pinimg.com/1200x/23/63/54/236354cd1fbb55104a7218f34b4189bc.jpg"
  },

  /* ===== BRODÉ ===== */
  {
    id: 108, name: "Brodé Floral Premium", genre: "femme", category: "brode",
    price: 18000, priceDisplay: "18 000 FCFA", unit: "pièce",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: true, isPromo: false,
    description: "Magnifique tissu brodé à motifs floraux minutieusement réalisés. Fils de soie colorés sur fond satiné. Pour occasions spéciales, mariages et baptêmes.",
    origin: "Maroc", grammage: "250 g/m²",
    img: "https://i.pinimg.com/736x/19/68/31/196831630b3a45b87355ec83feffed3f.jpg"
  },

  {
    id: 109, name: "Brodé Géométrique Gold", genre: "femme", category: "brode",
    price: 22000, priceDisplay: "22 000 FCFA", unit: "pièce",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Tissu brodé aux motifs géométriques en fil doré 24 carats sur fond noir ou bordeaux. Luxueux, raffiné et unique pour les grandes occasions.",
    origin: "Dubaï", grammage: "260 g/m²",
    img: "https://i.pinimg.com/1200x/5d/ef/af/5defaf1f1868350b4d790735f973270b.jpg"
  },

  {
    id: 110, name: "Brodé Basin Tie-Dye", genre: "femme", category: "brode",
    price: 16500, priceDisplay: "16 500 FCFA", unit: "pièce",
    oldPrice: 20000, oldPriceDisplay: "20 000 FCFA", inStock: true, isNew: false, isPromo: true,
    description: "Bazin brodé avec effets tie-dye authentiques. Association unique entre l'élégance du bazin riche et les teintes naturelles du teinturage artisanal.",
    origin: "Sénégal", grammage: "230 g/m²",
    img: "https://i.pinimg.com/1200x/65/6c/59/656c59575a38011e9e37e308123954c8.jpg"
  },

  /* ===== DENTELLE ===== */
  {
    id: 111, name: "Dentelle Française Premium", genre: "femme", category: "dentelle",
    price: 7500, priceDisplay: "7 500 FCFA", unit: "mètre",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Dentelle fine et élégante importée de France. Motifs floraux délicats sur fond transparent. Parfaite pour robes de soirée, mariages et tenues sophistiquées.",
    origin: "France", grammage: "80 g/m²",
    img: "https://i.pinimg.com/1200x/48/44/45/484445d61eebaaf7cc3da43ff404b6bf.jpg"
  },

  {
    id: 112, name: "Dentelle Noire Italienne", genre: "femme", category: "dentelle",
    price: 8500, priceDisplay: "8 500 FCFA", unit: "mètre",
    oldPrice: 10000, oldPriceDisplay: "10 000 FCFA", inStock: true, isNew: false, isPromo: true,
    description: "Dentelle noire sophistiquée importée d'Italie. Texture fine créant des effets de transparence délicats et séduisants. Très tendance au Sénégal pour les cérémonies.",
    origin: "Italie", grammage: "90 g/m²",
    img: "https://i.pinimg.com/1200x/42/17/a1/4217a1168196f9e024f0c36152590659.jpg"
  },

  {
    id: 113, name: "Dentelle Colorée Festive", genre: "femme", category: "dentelle",
    price: 6500, priceDisplay: "6 500 FCFA", unit: "mètre",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: true, isPromo: false,
    description: "Dentelle festive aux teintes dorées, rosées et ivoire. Légère et aérienne, parfaite pour des tenues de fête chatoyantes.",
    origin: "Espagne", grammage: "75 g/m²",
    img: "https://i.pinimg.com/1200x/a9/09/d9/a909d9d67bd2d3c61047c1ee858a9aa1.jpg"
  },

  /* ===== NDOP ===== */
  {
    id: 114, name: "Ndop Indigo Authentique", genre: "femme", category: "ndop",
    price: 9500, priceDisplay: "9 500 FCFA", unit: "yard",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Tissu traditionnel teint à l'indigo naturel avec réserves formant des motifs géométriques blancs. Fabriqué artisanalement — symbole de l'identité culturelle sénégalaise.",
    origin: "Sénégal / Thiès", grammage: "180 g/m²",
    img: "https://i.pinimg.com/1200x/47/5e/1f/475e1fa52629be32e1e327b5474881d4.jpg"
  },

  {
    id: 115, name: "Ndop Brodé Moderne", genre: "femme", category: "ndop",
    price: 13000, priceDisplay: "13 000 FCFA", unit: "yard",
    oldPrice: 16000, oldPriceDisplay: "16 000 FCFA", inStock: true, isNew: true, isPromo: true,
    description: "Ndop authentique enrichi de broderies dorées modernes. Association parfaite de la tradition sénégalaise et de l'élégance contemporaine.",
    origin: "Sénégal", grammage: "190 g/m²",
    img: "https://i.pinimg.com/1200x/32/76/8b/32768b13f87f736517bf46c0e4a486cd.jpg"
  },

  /* ===== LÉPI / TISSÉ ===== */
  {
    id: 116, name: "Lépi Casamance Traditionnel", genre: "femme", category: "lepi",
    price: 11000, priceDisplay: "11 000 FCFA", unit: "yard",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Tissu traditionnel tissé à la main par les artisans de Casamance, au sud du Sénégal. Rayures multicolores vives sur fond naturel, symbole de fierté culturelle.",
    origin: "Sénégal / Casamance", grammage: "200 g/m²",
    img: "https://i.pinimg.com/1200x/2c/4b/c1/2c4bc1242ca49c6589ffa4b8f5438292.jpg"
  },

  {
    id: 117, name: "Lépi Raffiné Femme", genre: "femme", category: "lepi",
    price: 14000, priceDisplay: "14 000 FCFA", unit: "yard",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: true, isPromo: false,
    description: "Lépi modernisé pour femmes, motifs contemporains aux couleurs harmonieuses. Alliant richesse du tissage artisanal et mode dakaroise actuelle.",
    origin: "Sénégal / Casamance", grammage: "210 g/m²",
    img: "https://i.pinimg.com/1200x/69/12/05/6912054962634da342825a8b16d7ce96.jpg"
  },

  /* ===== GARA / TIE-DYE ===== */
  {
    id: 118, name: "Gara Teinture Artisanale", genre: "femme", category: "gara",
    price: 5500, priceDisplay: "5 500 FCFA", unit: "yard",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Tissu teint à la main par technique de réserve. Couleurs naturelles aux tons chauds et authentiques — indigo, terre, rouille. Chaque pièce est unique et artisanale.",
    origin: "Sénégal / Sierra Leone", grammage: "140 g/m²",
    img: "https://i.pinimg.com/1200x/25/da/19/25da19603413458f163155621bdc48f0.jpg"
  },

  {
    id: 119, name: "Gara Tie-Dye Moderne", genre: "femme", category: "gara",
    price: 4500, priceDisplay: "4 500 FCFA", unit: "yard",
    oldPrice: 5500, oldPriceDisplay: "5 500 FCFA", inStock: true, isNew: false, isPromo: true,
    description: "Gara tie-dye modernisé combinant techniques artisanales et colorants vibrants. Motifs en spirale uniques. Très tendance pour la mode quotidienne sénégalaise.",
    origin: "Sénégal", grammage: "135 g/m²",
    img: "https://i.pinimg.com/736x/15/67/08/156708d14c781c27380af45221aaa27f.jpg"
  },

  /* ===== MOUSSELINE ===== */
  {
    id: 120, name: "Mousseline de Soie Premium", genre: "femme", category: "mousseline",
    price: 5000, priceDisplay: "5 000 FCFA", unit: "mètre",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Mousseline de soie ultra légère, douce et fluide. Parfaite pour robes de soirée, boubous légers d'été. Très appréciée pendant la saison chaude au Sénégal.",
    origin: "France", grammage: "45 g/m²",
    img: "https://i.pinimg.com/1200x/2c/52/a2/2c52a2a8300d02c40f2fcf983959ac13.jpg"
  },

  {
    id: 121, name: "Mousseline Imprimée Wax", genre: "femme", category: "mousseline",
    price: 4000, priceDisplay: "4 000 FCFA", unit: "mètre",
    oldPrice: 5000, oldPriceDisplay: "5 000 FCFA", inStock: true, isNew: false, isPromo: true,
    description: "Mousseline légère avec motifs Wax africains imprimés. Alliance de légèreté et d'authenticité africaine, idéale pour boubous d'été.",
    origin: "Inde", grammage: "50 g/m²",
    img: "https://i.pinimg.com/736x/3d/3a/12/3d3a1276b3d0f1daf393b343f13cc5f9.jpg"
  },

  /* ===== VOILE ===== */
  {
    id: 122, name: "Voile Soie Naturelle", genre: "femme", category: "voile",
    price: 5500, priceDisplay: "5 500 FCFA", unit: "mètre",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Voile léger et fluide en soie naturelle. Respirant, élégant et confortable toute la journée. Très adapté au climat tropical du Sénégal.",
    origin: "Chine", grammage: "60 g/m²",
    img: "https://i.pinimg.com/736x/a2/16/af/a216af38a224881d5001c2f6a04b6e9f.jpg"
  },

  {
    id: 123, name: "Voile Imprimé Floral", genre: "femme", category: "voile",
    price: 4500, priceDisplay: "4 500 FCFA", unit: "mètre",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: true, isPromo: false,
    description: "Voile avec imprimés floraux délicats et romantiques. Frais et aérien, il habillera vos tenues d'une touche de féminité.",
    origin: "Inde", grammage: "55 g/m²",
    img: "https://i.pinimg.com/1200x/7b/fb/e8/7bfbe813d85a8bdd1a4c386822b6323c.jpg"
  },

  /* ===== SATIN / SOIE ===== */
  {
    id: 124, name: "Satin Duchesse Premium", genre: "femme", category: "satin_f",
    price: 6500, priceDisplay: "6 500 FCFA", unit: "mètre",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Satin duchesse lisse et brillant, texture épaisse et structurée. Idéal pour robes de mariée, tenues de cérémonie et grandes occasions festives.",
    origin: "France", grammage: "120 g/m²",
    img: "https://i.pinimg.com/736x/53/e3/6d/53e36d0a6748d0c8db4b900fc4aa861a.jpg"
  },

  {
    id: 125, name: "Satin Africain Coloré", genre: "femme", category: "satin_f",
    price: 5000, priceDisplay: "5 000 FCFA", unit: "mètre",
    oldPrice: 6200, oldPriceDisplay: "6 200 FCFA", inStock: true, isNew: false, isPromo: true,
    description: "Satin africain dans de nombreux coloris vifs — bleu roi, vert émeraude, rouge bordeaux, doré. Très utilisé pour robes de soirée et tenues de gala à Dakar.",
    origin: "Chine", grammage: "110 g/m²",
    img: "https://i.pinimg.com/736x/81/15/19/8115196d4874c7a5d0662bd57afb2660.jpg"
  },
];

/* ── PRODUITS HOMME ──────────────────────────────────────────────── */
const PRODUCTS_HOMME = [

  /* ===== GETZNER ===== */
  {
    id: 201, name: "Getzner Blanc Authentique", genre: "homme", category: "getzner",
    price: 25000, priceDisplay: "25 000 FCFA", unit: "pièce",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Le Getzner authentique — 'mbahob' au Sénégal — importé d'Autriche. Tissu du boubou traditionnel sénégalais par excellence. Symbole de dignité et de prestige masculin.",
    origin: "Autriche", grammage: "300 g/m²",
    img: "https://i.pinimg.com/736x/a8/ff/d7/a8ffd762b827ef416f0c9891a5a608ed.jpg"
  },

  {
    id: 202, name: "Getzner Crème Luxe", genre: "homme", category: "getzner",
    price: 28000, priceDisplay: "28 000 FCFA", unit: "pièce",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: true, isPromo: false,
    description: "Getzner de luxe couleur crème ivoire pour grandes cérémonies sénégalaises. Tombé parfait pour grand boubou 3 pièces. Très prisé pour mariages et baptêmes.",
    origin: "Autriche", grammage: "320 g/m²",
    img: "https://i.pinimg.com/1200x/3d/ab/1b/3dab1b128fb9e71385e81b7e4dee486c.jpg"
  },

  {
    id: 203, name: "Getzner Coloré Premium", genre: "homme", category: "getzner",
    price: 22000, priceDisplay: "22 000 FCFA", unit: "pièce",
    oldPrice: 26000, oldPriceDisplay: "26 000 FCFA", inStock: true, isNew: false, isPromo: true,
    description: "Getzner coloré en bleu ciel, beige doré ou gris perle. Qualité premium pour Tabaski, Korité et cérémonies familiales.",
    origin: "Autriche", grammage: "300 g/m²",
    img: "https://i.pinimg.com/736x/44/09/fd/4409fdd912e274e1ef1db64670e07f7c.jpg"
  },

  {
    id: 204, name: "Getzner Brodé Or & Argent", genre: "homme", category: "getzner",
    price: 35000, priceDisplay: "35 000 FCFA", unit: "pièce",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: true, isPromo: false,
    description: "Getzner haut de gamme avec broderies dorées ou argentées sur l'encolure et les manches. Le summum du boubou sénégalais pour les grandes cérémonies.",
    origin: "Autriche / Sénégal", grammage: "310 g/m²",
    img: "https://i.pinimg.com/736x/8a/28/76/8a2876d9dcab4afba379fd671deba735.jpg"
  },

  /* ===== BAZIN HOMME ===== */
  {
    id: 205, name: "Bazin Homme Navy Blue", genre: "homme", category: "bazin_h",
    price: 13000, priceDisplay: "13 000 FCFA", unit: "yard",
    oldPrice: 16000, oldPriceDisplay: "16 000 FCFA", inStock: true, isNew: false, isPromo: true,
    description: "Bazin riche bleu marine pour tenues traditionnelles masculines. Couleur sobre et sophistiquée, qualité guinéenne supérieure. Le classique indémodable.",
    origin: "Guinée", grammage: "210 g/m²",
    img: "https://i.pinimg.com/1200x/5c/e1/ad/5ce1ad5e8b2b1bae95c2579656e19e01.jpg"
  },

  {
    id: 206, name: "Bazin Riche Homme Doré", genre: "homme", category: "bazin_h",
    price: 14000, priceDisplay: "14 000 FCFA", unit: "yard",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Bazin riche doré de haute qualité pour hommes. Brillance exceptionnelle, reflets métalliques élégants. Pour cérémonies, mariages et baptêmes.",
    origin: "Guinée", grammage: "220 g/m²",
    img: "https://i.pinimg.com/1200x/05/ce/37/05ce375533e77d1c1fa63daebc937e95.jpg"
  },

  {
    id: 207, name: "Bazin Blanc Cassé Premium", genre: "homme", category: "bazin_h",
    price: 11000, priceDisplay: "11 000 FCFA", unit: "yard",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: true, isPromo: false,
    description: "Bazin homme blanc cassé, souple et brillant. Idéal pour boubous et complets traditionnels. Très prisé pour le Magal de Touba et cérémonies religieuses.",
    origin: "Mali", grammage: "200 g/m²",
    img: "https://i.pinimg.com/1200x/b5/f5/d4/b5f5d41a604b8361e3ef9097881441d3.jpg"
  },

  /* ===== DAMASSÉ / JACQUARD ===== */
  {
    id: 208, name: "Damassé Homme Classique", genre: "homme", category: "damassh",
    price: 9500, priceDisplay: "9 500 FCFA", unit: "yard",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Tissu damassé jacquard, motifs floraux et géométriques tissés dans la matière. Semi-brillant, texture riche, parfait pour complets de cérémonie sénégalais.",
    origin: "Maroc", grammage: "230 g/m²",
    img: "https://i.pinimg.com/1200x/c8/70/1c/c8701c0565ef964eca13a0c71f47a39d.jpg"
  },

  {
    id: 209, name: "Damassé Or & Noir Luxe", genre: "homme", category: "damassh",
    price: 12000, priceDisplay: "12 000 FCFA", unit: "yard",
    oldPrice: 14000, oldPriceDisplay: "14 000 FCFA", inStock: true, isNew: false, isPromo: true,
    description: "Damassé luxueux en noir et or, motifs floraux tissés en jacquard. Le summum du raffinement pour les grands événements masculins sénégalais.",
    origin: "Turquie", grammage: "250 g/m²",
    img: "https://i.pinimg.com/1200x/1f/92/e5/1f92e5ba22ed563861863f67f88e60f7.jpg"
  },

  /* ===== KENTE / TISSÉ ===== */
  {
    id: 210, name: "Kente Tissé Traditionnel", genre: "homme", category: "kente",
    price: 8000, priceDisplay: "8 000 FCFA", unit: "yard",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Tissu Kente authentique tissé à la main. Rayures multicolores traditionnelles — or, vert, rouge. Symbole de culture et d'élégance africaine apprécié au Sénégal.",
    origin: "Ghana", grammage: "180 g/m²",
    img: "https://i.pinimg.com/1200x/1f/91/9c/1f919c2e548c52db917ce6145214a091.jpg"
  },

  {
    id: 211, name: "Tissé Rafia Moderne", genre: "homme", category: "kente",
    price: 7000, priceDisplay: "7 000 FCFA", unit: "yard",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: true, isPromo: false,
    description: "Tissu en fibres de rafia modernisé, motifs géométriques contemporains inspirés du patrimoine artisanal sénégalais.",
    origin: "Sénégal", grammage: "170 g/m²",
    img: "https://i.pinimg.com/1200x/92/48/23/92482304ebdffa2ac212ce72d0a278e5.jpg"
  },

  /* ===== NDOP HOMME ===== */
  {
    id: 212, name: "Ndop Indigo Homme", genre: "homme", category: "ndop_h",
    price: 10000, priceDisplay: "10 000 FCFA", unit: "yard",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Ndop traditionnel teint à l'indigo naturel pour homme. Motifs géométriques blancs sur fond bleu profond. Fabriqué artisanalement à Thiès, Sénégal.",
    origin: "Sénégal / Thiès", grammage: "185 g/m²",
    img: "https://i.pinimg.com/736x/38/c8/1a/38c81acd6fcce52a591d3442fffdff7f.jpg"
  },

  {
    id: 213, name: "Ndop Brodé Prestige Homme", genre: "homme", category: "ndop_h",
    price: 14500, priceDisplay: "14 500 FCFA", unit: "yard",
    oldPrice: 18000, oldPriceDisplay: "18 000 FCFA", inStock: true, isNew: true, isPromo: true,
    description: "Ndop d'exception avec broderies blanches et dorées sur fond indigo. Fusion de la tradition du tissage sénégalais et du savoir-faire des brodeurs de Dakar.",
    origin: "Sénégal", grammage: "195 g/m²",
    img: "https://i.pinimg.com/736x/63/e3/0c/63e30c1a0459ae3e656012f870c8299c.jpg"
  },

  /* ===== LÉPI HOMME ===== */
  {
    id: 214, name: "Lépi Casamance Homme", genre: "homme", category: "lepi_h",
    price: 12000, priceDisplay: "12 000 FCFA", unit: "yard",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Lépi tissé à la main par les maîtres tisserands de Casamance. Rayures multicolores épaisses sur trame naturelle. Tissu noble pour boubous traditionnels.",
    origin: "Sénégal / Ziguinchor", grammage: "220 g/m²",
    img: "https://i.pinimg.com/1200x/9f/f6/0c/9ff60c4dd1cf763d70b8720ccbe654a6.jpg"
  },

  {
    id: 215, name: "Lépi Tissé Moderne Homme", genre: "homme", category: "lepi_h",
    price: 15000, priceDisplay: "15 000 FCFA", unit: "yard",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: true, isPromo: false,
    description: "Lépi contemporain aux couleurs revisitées pour la mode masculine moderne. Motifs géométriques afro-contemporains tissés à la main.",
    origin: "Sénégal / Casamance", grammage: "215 g/m²",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb1WEnQtyufQMK4VDwrxFAh9LySKousbyVwQ&s"
  },

  /* ===== LIN / CHANVRE ===== */
  {
    id: 216, name: "Lin Naturel Premium", genre: "homme", category: "lin",
    price: 7500, priceDisplay: "7 500 FCFA", unit: "mètre",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Lin naturel de qualité supérieure, tissu respirant et frais. Idéal pour chemises et complets. Parfait pour la chaleur tropicale du Sénégal.",
    origin: "Égypte", grammage: "155 g/m²",
    img: "https://i.pinimg.com/736x/50/7c/8e/507c8e043acceb1809f9f4fb1ac2d382.jpg"
  },

  {
    id: 217, name: "Lin Brodé Tradition", genre: "homme", category: "lin",
    price: 9000, priceDisplay: "9 000 FCFA", unit: "mètre",
    oldPrice: 11000, oldPriceDisplay: "11 000 FCFA", inStock: true, isNew: false, isPromo: true,
    description: "Lin naturel avec broderies légères sur le devant et les manchettes. Fraîcheur du lin et raffinement de la broderie pour les cérémonies légères.",
    origin: "Égypte / Maroc", grammage: "160 g/m²",
    img: "https://i.pinimg.com/1200x/f6/9b/fc/f69bfc0632c61728e5063b3e9b29bf63.jpg"
  },

  /* ===== OXFORD / SATIN HOMME ===== */
  {
    id: 218, name: "Satin Homme Brillant", genre: "homme", category: "oxford",
    price: 6500, priceDisplay: "6 500 FCFA", unit: "mètre",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Satin brillant pour doublures de boubous et chemises de cérémonie masculines. Surface ultra lisse, tombé élégant. Très utilisé pour les tenues de Tabaski.",
    origin: "Chine", grammage: "130 g/m²",
    img: "https://i.pinimg.com/1200x/62/9e/d1/629ed1bbd2f18ccb4896a9da70e8f606.jpg"
  },

  {
    id: 219, name: "Oxford Chemise Luxe", genre: "homme", category: "oxford",
    price: 5500, priceDisplay: "5 500 FCFA", unit: "mètre",
    oldPrice: 7000, oldPriceDisplay: "7 000 FCFA", inStock: true, isNew: false, isPromo: true,
    description: "Oxford premium pour chemises homme de luxe. Tissu respirant et résistant, classe et confortable pour bureau, sortie et cérémonies.",
    origin: "Égypte", grammage: "140 g/m²",
    img: "https://i.pinimg.com/1200x/26/98/f7/2698f7febc2dc95bff03333f38c6bc57.jpg"
  },

  /* ===== CASIMIR / DRAP ===== */
  {
    id: 220, name: "Casimir Laine Fine", genre: "homme", category: "casimir",
    price: 18000, priceDisplay: "18 000 FCFA", unit: "mètre",
    oldPrice: null, oldPriceDisplay: null, inStock: true, isNew: false, isPromo: false,
    description: "Casimir en laine fine pour complets 3 pièces et vestes de cérémonie. Tissu chaud, élégant et structuré pour soirées de gala et événements formels à Dakar.",
    origin: "France / Italie", grammage: "280 g/m²",
    img: "https://i.pinimg.com/1200x/ae/ea/99/aeea99cc893ed13f2eb77b28a98f8fea.jpg"
  },

  {
    id: 221, name: "Drap de Laine Mixte", genre: "homme", category: "casimir",
    price: 14000, priceDisplay: "14 000 FCFA", unit: "mètre",
    oldPrice: 17000, oldPriceDisplay: "17 000 FCFA", inStock: true, isNew: false, isPromo: true,
    description: "Drap de laine mélangée pour complets et tenues formelles de cérémonie. Disponible en noir, marine, gris anthracite et marron chocolat.",
    origin: "Maroc", grammage: "260 g/m²",
    img: "https://i.pinimg.com/736x/81/0e/a0/810ea03ed5c0290ff9289806c4ed3f38.jpg"
  },
];

/* ── LISTE COMPLÈTE ──────────────────────────────────────────────── */
const PRODUCTS = [...PRODUCTS_FEMME, ...PRODUCTS_HOMME];

/* ── TÉMOIGNAGES ─────────────────────────────────────────────────── */
const TESTIMONIALS = [
  { id: 1, name: "Aminata Diallo", location: "Dakar", avatar: "A", stars: 5, text: "Maison du Tissu, c'est ma boutique préférée ! Les Wax sont de très bonne qualité et les prix sont imbattables. J'y fais toutes mes commandes pour mes tenues de cérémonie. Je recommande vivement !" },
  { id: 2, name: "Fatou Mbaye", location: "Thiès", avatar: "F", stars: 5, text: "J'ai commandé du Bazin Riche pour mon mariage et le rendu était absolument magnifique. La livraison a été rapide et le tissu correspondait parfaitement aux photos. Merci beaucoup !" },
  { id: 3, name: "Ibrahima Sène", location: "Dakar", avatar: "I", stars: 5, text: "Le Getzner que j'ai pris pour mon boubou de baptême était exceptionnel. Tous mes invités m'ont complimenté ! Le service via WhatsApp est très rapide et professionnel." },
  { id: 4, name: "Rokhaya Ndiaye", location: "Saint-Louis", avatar: "R", stars: 4, text: "Très satisfaite de mon achat de Ndop authentique. La qualité est au rendez-vous et le Ndop de Thiès est vraiment magnifique — des couleurs indigo profondes !" },
  { id: 5, name: "Moussa Ba", location: "Mbour", avatar: "M", stars: 5, text: "Le Bazin Homme Navy Blue est juste parfait pour mes complets. Brillant, solide, élégant. J'ai commandé 3 fois déjà et je suis toujours satisfait. Maison du Tissu, c'est la confiance !" },
  { id: 6, name: "Ndéye Fall", location: "Ziguinchor", avatar: "N", stars: 5, text: "Le Lépi de Casamance que j'ai acheté est d'une qualité exceptionnelle. Je commande depuis 2 ans et je n'ai jamais été déçue. Vive notre belle culture sénégalaise !" },
  { id: 7, name: "Ousmane Diop", location: "Dakar", avatar: "O", stars: 5, text: "Le Getzner brodé or était parfait pour la Tabaski. Mes enfants et moi étions impeccables. Service rapide, livraison le jour même à Dakar. Je recommande à tous !" },
  { id: 8, name: "Mariama Balde", location: "Kolda", avatar: "M", stars: 5, text: "Superbe qualité pour le Gara tie-dye ! Chaque pièce est unique et les couleurs sont vraiment belles. Parfait pour mes tenues du quotidien." },
];

/* ── FAQ ─────────────────────────────────────────────────────────── */
const FAQS = [
  { q: "Comment passer une commande ?", a: "Cliquez sur « Commander via WhatsApp » sur la fiche du produit. Envoyez-nous le nom, la quantité et votre adresse. Nous répondons dans les plus brefs délais." },
  { q: "Quels sont les modes de paiement acceptés ?", a: "Wave, Orange Money, Free Money, et les espèces à la livraison pour Dakar uniquement." },
  { q: "Livrez-vous en dehors de Dakar ?", a: "Oui ! Thiès (2 000 FCFA), Mbour (2 500 FCFA), Saint-Louis (3 500 FCFA), Ziguinchor (4 000 FCFA) en 24h–72h." },
  { q: "Les photos correspondent-elles exactement ?", a: "Nous faisons tout notre possible pour une représentation fidèle. Les couleurs peuvent varier selon votre écran. La qualité est toujours premium et conforme à la description." },
  { q: "Peut-on retourner ou échanger un tissu ?", a: "Oui, dans les 48h suivant la réception, si le tissu n'a pas été découpé ou lavé. Contactez-nous immédiatement via WhatsApp." },
  { q: "Vendez-vous en gros ?", a: "Oui ! Tarifs préférentiels pour couturiers, boutiques et revendeurs. Contactez-nous via WhatsApp pour un devis personnalisé." },
  { q: "Combien de yards pour une tenue femme ?", a: "Robe ou boubou femme : 5–6 yards. Complet 2 pièces : 6–8 yards." },
  { q: "Combien de yards pour un boubou homme ?", a: "Boubou homme classique : 6–7 yards. Grand boubou 3 pièces : 8–10 yards." },
  { q: "Quel tissu pour un mariage ?", a: "Femme : Bazin Brodé, Brodé Gold ou Dentelle. Homme : Getzner Brodé ou Bazin Riche Doré. Demandez conseil via WhatsApp !" },
  { q: "Qu'est-ce que le Ndop ?", a: "Le Ndop est le tissu traditionnel sénégalais teint à l'indigo naturel avec motifs géométriques résistants. Symbole de l'identité culturelle du Sénégal." },
  { q: "Quelle différence entre Gara et Wax ?", a: "Le Gara est un tie-dye artisanal teint à la main. Le Wax est imprimé à la cire de façon industrielle. Les deux sont très populaires au Sénégal." },
];

/* ── ZONES DE LIVRAISON ──────────────────────────────────────────── */
const DELIVERY_ZONES = [
  { city: "Dakar", price: "1 500 FCFA", delay: "Livraison le jour même", featured: true },
  { city: "Thiès", price: "2 000 FCFA", delay: "24h – 48h", featured: false },
  { city: "Mbour", price: "2 500 FCFA", delay: "24h – 48h", featured: false },
  { city: "Saint-Louis", price: "3 500 FCFA", delay: "48h – 72h", featured: false },
  { city: "Ziguinchor", price: "4 000 FCFA", delay: "48h – 72h", featured: false },
  { city: "Kolda", price: "4 500 FCFA", delay: "48h – 72h", featured: false },
];

/* ── BLOG ARTICLES ────────────────────────────────────────────────── */
const BLOG_ARTICLES = [
  {
    id: 1,
    title: "Entretenir vos tissus",
    icon: "<i class=\"fas fa-book\"></i>",
    excerpt: "Conseils pratiques pour garder vos tissus Wax et Bazin comme neufs plus longtemps.",
    content: `
      <h3>Comment entretenir vos tissus premium</h3>
      <p>Vos tissus Wax et Bazin méritent un soin particulier pour rester éclatants longtemps. Voici nos conseils experts :</p>
      <h4><i class="fas fa-droplet"></i> Avant le premier lavage</h4>
      <ul>
        <li>Laissez tremper votre tissu 30 minutes dans l'eau froide pour fixer les couleurs</li>
        <li>Ne mélangez pas avec d'autres tissus (risque de décoloration)</li>
        <li>Utilisez du vinaigre blanc comme fixateur naturel</li>
      </ul>
      <h4><i class="fas fa-water"></i> Lavage régulier</h4>
      <ul>
        <li><strong>Eau froide</strong> : Pivoine, Wax et Bazin sont sensibles à l'eau chaude</li>
        <li><strong>Lessive douce</strong> : Utilisez une lessive spéciale tissus délicats</li>
        <li><strong>À la main de préférence</strong> : Évitez la machine pour les tissus brodés</li>
        <li><strong>Essorage léger</strong> : N'essorez pas trop fort, séchez à plat</li>
      </ul>
      <h4><i class="fas fa-fire"></i> Repassage</h4>
      <ul>
        <li>Utilisez un fer à température moyenne</li>
        <li>Repassez toujours à l'envers pour les teintures traditionnelles</li>
        <li>Pour le Ndop et Gara : repassez between two cloths for protection</li>
      </ul>
      <p><strong>Conseil bonus :</strong> Rangez vos tissus dans un endroit sec et aéré, loin de la lumière directe.</p>
    `
  },
  {
    id: 2,
    title: "Tendances 2024",
    icon: "<i class=\"fas fa-palette\"></i>",
    excerpt: "Les motifs et couleurs qui dominent la mode sénégalaise cette année.",
    content: `
      <h3>Les tendances mode du Sénégal en 2024</h3>
      <p>Cette année, la mode sénégalaise se réinvente avec des influences modernes tout en restant fidèle aux traditions. Découvrez les tendances incontournables.</p>
      <h4><i class="fas fa-swatchbook"></i> Couleurs phares</h4>
      <ul>
        <li><strong>Bleu Indigo :</strong> Le Ndop revient en force avec des teintes deep blue</li>
        <li><strong>Or et Bordeaux :</strong> Couple gagnant pour les cérémonies</li>
        <li><strong>Rose Poudré :</strong> La couleur douce et élégante pour les boubous</li>
        <li><strong>Vert Kaki :</strong> Moderne et intemporel</li>
      </ul>
      <h4><i class="fas fa-shapes"></i> Motifs tendance</h4>
      <ul>
        <li><strong>Géométriques minimalistes :</strong> Carrés et triangles épurés</li>
        <li><strong>Floral mixte :</strong> Mélange de petites fleurs et feuilles</li>
        <li><strong>Inspirations African prints :</strong> Motifs plus grands et ouverts</li>
      </ul>
      <h4><i class="fas fa-shirt"></i> Pièces phares</h4>
      <p>Le boubou revisité avec des coupes plus ajustées, les pagne courts pour les jeunes générations, et les complets femme en Bazin brodé or.</p>
    `
  },
  {
    id: 3,
    title: "Guide du tissu",
    icon: "<i class=\"fas fa-scissors\"></i>",
    excerpt: "Comment choisir le bon tissu pour votre projet : mariage, cérémonie, quotidien.",
    content: `
      <h3>Comment choisir le bon tissu selon l'occasion</h3>
      <p>Face à nos 28+ références de tissus, comment choisir ? Ce guide vous aide à trouver le tissu parfait pour chaque situation.</p>
      <h4><i class="fas fa-ring"></i> Pour un mariage</h4>
      <ul>
        <li><strong>Femme :</strong> Bazin Riche brodé (élégance), Dentelle italienne (raffinement), Wax spécialisé (couleur)</li>
        <li><strong>Homme :</strong> Getzner brodé (prestige), Bazin doré (tradition)</li>
        <li><strong>Quantité recommandée :</strong> 6-8 yards</li>
      </ul>
      <h4><i class="fas fa-birthday-cake"></i> Pour une cérémonie (baptême, anniversaire)</h4>
      <ul>
        <li><strong>Femme :</strong> Brodé, Mousseline de soie, Ndop tradicional</li>
        <li><strong>Homme :</strong> Damassé, Bazin Riche, Oxford</li>
        <li><strong>Quantité recommandée :</strong> 5-7 yards</li>
      </ul>
      <h4><i class="fas fa-sun"></i> Pour au quotidien</h4>
      <ul>
        <li><strong>Femme :</strong> Wax confortable, Gara tie-dye moderne, Voile léger (été)</li>
        <li><strong>Homme :</strong> Lepi traditionnel, Lin chanvre</li>
        <li><strong>Quantité recommandée :</strong> 5-6 yards</li>
      </ul>
      <h4><i class="fas fa-lightbulb"></i> Conseils pratiques</h4>
      <p>Considérez le climat (été = tissus légers), le type de couture (traditionnel vs moderne), et surtout votre confort. N'hésitez pas à nous contacter via WhatsApp pour des conseils personnalisés !</p>
    `
  }
];

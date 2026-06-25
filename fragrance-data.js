(function () {
const concentrations = [
  {
    id: 'edt',
    name: 'EDT',
    label: 'Eau de Toilette',
    description: 'Lighter and brighter. Best for fresh, airy, easy daily wear.',
    guidance: { top: [18, 30], heart: [35, 50], base: [25, 40] }
  },
  {
    id: 'edp',
    name: 'EDP',
    label: 'Eau de Parfum',
    description: 'Balanced concentration with moderate projection and longevity. Best for signature scents.',
    guidance: { top: [10, 25], heart: [30, 50], base: [30, 50] }
  },
  {
    id: 'extrait',
    name: 'Extrait',
    label: 'Extrait de Parfum',
    description: 'Deeper, richer, and more intimate. Best for long-lasting personal compositions.',
    guidance: { top: [5, 18], heart: [25, 45], base: [40, 65] }
  }
];

const families = [
  'Fresh', 'Green', 'Floral', 'Tea', 'Woody', 'Fruity', 'Gourmand', 'Powdery', 'Musk', 'Earthy', 'Spicy', 'Amber', 'Marine', 'Leather & Tobacco'
];

const materials = [
  // Citrus
  { id: 'bergamot', name: 'Bergamot', category: 'Citrus', layer: 'top', family: ['Fresh','Citrus'], freshness: 85, sweetness: 15, warmth: 10, green: 25, floral: 10, woody: 0, intensity: 55, longevity: 25, complexity: 45, description: 'Sparkling citrus with elegant bitterness.' },
  { id: 'lemon', name: 'Lemon', category: 'Citrus', layer: 'top', family: ['Fresh','Citrus'], freshness: 90, sweetness: 10, warmth: 5, green: 20, floral: 0, woody: 0, intensity: 55, longevity: 20, complexity: 30, description: 'Sharp, bright, and clean citrus opening.' },
  { id: 'lime', name: 'Lime', category: 'Citrus', layer: 'top', family: ['Fresh','Citrus','Green'], freshness: 92, sweetness: 8, warmth: 5, green: 35, floral: 0, woody: 0, intensity: 60, longevity: 18, complexity: 35, description: 'Zesty green citrus with crisp edges.' },
  { id: 'sweet-orange', name: 'Sweet Orange', category: 'Citrus', layer: 'top', family: ['Fresh','Citrus','Fruity'], freshness: 75, sweetness: 45, warmth: 15, green: 10, floral: 0, woody: 0, intensity: 45, longevity: 20, complexity: 25, description: 'Juicy cheerful orange sweetness.' },
  { id: 'mandarin', name: 'Mandarin', category: 'Citrus', layer: 'top', family: ['Fresh','Citrus','Fruity'], freshness: 78, sweetness: 45, warmth: 15, green: 10, floral: 5, woody: 0, intensity: 48, longevity: 22, complexity: 35, description: 'Soft citrus with juicy brightness.' },
  { id: 'blood-orange', name: 'Blood Orange', category: 'Citrus', layer: 'top', family: ['Fresh','Citrus','Fruity'], freshness: 70, sweetness: 55, warmth: 18, green: 5, floral: 0, woody: 0, intensity: 50, longevity: 25, complexity: 40, description: 'Deep orange with berry-like sweetness.' },
  { id: 'grapefruit', name: 'Grapefruit', category: 'Citrus', layer: 'top', family: ['Fresh','Citrus'], freshness: 86, sweetness: 18, warmth: 8, green: 15, floral: 0, woody: 0, intensity: 58, longevity: 22, complexity: 35, description: 'Bitter sparkling citrus freshness.' },
  { id: 'yuzu', name: 'Yuzu', category: 'Citrus', layer: 'top', family: ['Fresh','Citrus'], freshness: 88, sweetness: 20, warmth: 7, green: 20, floral: 5, woody: 0, intensity: 65, longevity: 25, complexity: 50, description: 'Japanese citrus: bright, tart, and aromatic.' },
  { id: 'petitgrain', name: 'Petitgrain', category: 'Citrus', layer: 'top', family: ['Fresh','Green','Aromatic'], freshness: 70, sweetness: 5, warmth: 10, green: 65, floral: 10, woody: 10, intensity: 60, longevity: 35, complexity: 55, description: 'Bitter green citrus leaf and twig nuance.' },
  { id: 'neroli', name: 'Neroli', category: 'Citrus', layer: 'heart', family: ['Fresh','Floral','Citrus'], freshness: 65, sweetness: 20, warmth: 15, green: 20, floral: 70, woody: 0, intensity: 55, longevity: 45, complexity: 60, description: 'Fresh orange blossom with clean floral elegance.' },

  // Fruity
  { id: 'pear', name: 'Pear', category: 'Fruity', layer: 'top', family: ['Fruity','Fresh'], freshness: 55, sweetness: 55, warmth: 5, green: 15, floral: 0, woody: 0, intensity: 45, longevity: 25, complexity: 30, description: 'Watery, crisp, and lightly sweet fruit.' },
  { id: 'apple', name: 'Apple', category: 'Fruity', layer: 'top', family: ['Fruity','Fresh'], freshness: 62, sweetness: 45, warmth: 5, green: 15, floral: 0, woody: 0, intensity: 45, longevity: 25, complexity: 25, description: 'Clean juicy apple brightness.' },
  { id: 'green-apple', name: 'Green Apple', category: 'Fruity', layer: 'top', family: ['Fruity','Green','Fresh'], freshness: 75, sweetness: 35, warmth: 5, green: 45, floral: 0, woody: 0, intensity: 50, longevity: 25, complexity: 30, description: 'Crisp green fruity bite.' },
  { id: 'peach', name: 'Peach', category: 'Fruity', layer: 'heart', family: ['Fruity'], freshness: 35, sweetness: 65, warmth: 25, green: 0, floral: 15, woody: 0, intensity: 50, longevity: 40, complexity: 35, description: 'Soft velvety fruit sweetness.' },
  { id: 'apricot', name: 'Apricot', category: 'Fruity', layer: 'heart', family: ['Fruity'], freshness: 30, sweetness: 60, warmth: 30, green: 0, floral: 10, woody: 0, intensity: 48, longevity: 40, complexity: 35, description: 'Warm soft yellow fruit.' },
  { id: 'plum', name: 'Plum', category: 'Fruity', layer: 'heart', family: ['Fruity','Gourmand'], freshness: 25, sweetness: 70, warmth: 35, green: 0, floral: 5, woody: 5, intensity: 60, longevity: 50, complexity: 50, description: 'Rich jammy dark fruit.' },
  { id: 'blackcurrant', name: 'Blackcurrant', category: 'Fruity', layer: 'heart', family: ['Fruity','Green'], freshness: 40, sweetness: 50, warmth: 10, green: 45, floral: 0, woody: 0, intensity: 70, longevity: 45, complexity: 65, description: 'Tart, green, fruity, and slightly animalic.' },
  { id: 'fig', name: 'Fig', category: 'Fruity', layer: 'heart', family: ['Fruity','Green','Milky'], freshness: 35, sweetness: 45, warmth: 20, green: 45, floral: 0, woody: 20, intensity: 55, longevity: 50, complexity: 65, description: 'Milky green fruit with leafy depth.' },
  { id: 'raspberry', name: 'Raspberry', category: 'Fruity', layer: 'heart', family: ['Fruity'], freshness: 45, sweetness: 70, warmth: 10, green: 5, floral: 0, woody: 0, intensity: 55, longevity: 35, complexity: 35, description: 'Bright red berry sweetness.' },
  { id: 'strawberry', name: 'Strawberry', category: 'Fruity', layer: 'heart', family: ['Fruity','Gourmand'], freshness: 35, sweetness: 75, warmth: 15, green: 5, floral: 5, woody: 0, intensity: 50, longevity: 35, complexity: 35, description: 'Soft sweet red fruit.' },
  { id: 'cherry', name: 'Cherry', category: 'Fruity', layer: 'heart', family: ['Fruity','Gourmand'], freshness: 25, sweetness: 80, warmth: 25, green: 0, floral: 0, woody: 5, intensity: 65, longevity: 45, complexity: 45, description: 'Dark sweet cherry with almond-like depth.' },
  { id: 'pineapple', name: 'Pineapple', category: 'Fruity', layer: 'top', family: ['Fruity','Fresh'], freshness: 60, sweetness: 70, warmth: 15, green: 5, floral: 0, woody: 0, intensity: 60, longevity: 30, complexity: 30, description: 'Tropical sparkling sweetness.' },
  { id: 'mango', name: 'Mango', category: 'Fruity', layer: 'heart', family: ['Fruity','Tropical'], freshness: 35, sweetness: 75, warmth: 25, green: 5, floral: 5, woody: 0, intensity: 60, longevity: 40, complexity: 40, description: 'Creamy tropical fruit sweetness.' },
  { id: 'coconut', name: 'Coconut', category: 'Fruity', layer: 'base', family: ['Gourmand','Creamy'], freshness: 10, sweetness: 55, warmth: 40, green: 0, floral: 0, woody: 10, intensity: 45, longevity: 60, complexity: 35, description: 'Creamy tropical lactonic softness.' },
  { id: 'banana', name: 'Banana', category: 'Fruity', layer: 'heart', family: ['Fruity','Gourmand'], freshness: 15, sweetness: 70, warmth: 35, green: 0, floral: 0, woody: 0, intensity: 50, longevity: 35, complexity: 35, description: 'Soft ripe fruity creaminess.' },

  // Green
  { id: 'violet-leaf', name: 'Violet Leaf', category: 'Green', layer: 'heart', family: ['Green','Fresh'], freshness: 60, sweetness: 5, warmth: 5, green: 85, floral: 20, woody: 5, intensity: 65, longevity: 45, complexity: 60, description: 'Cool watery green leaf.' },
  { id: 'galbanum', name: 'Galbanum', category: 'Green', layer: 'top', family: ['Green'], freshness: 55, sweetness: 0, warmth: 5, green: 95, floral: 0, woody: 10, intensity: 80, longevity: 50, complexity: 70, description: 'Intense bitter green resin.' },
  { id: 'green-tea', name: 'Green Tea', category: 'Green', layer: 'heart', family: ['Tea','Green','Fresh'], freshness: 55, sweetness: 10, warmth: 10, green: 55, floral: 5, woody: 5, intensity: 40, longevity: 35, complexity: 40, description: 'Calm green tea transparency.' },
  { id: 'mate', name: 'Mate', category: 'Green', layer: 'heart', family: ['Tea','Green'], freshness: 45, sweetness: 5, warmth: 20, green: 60, floral: 0, woody: 15, intensity: 55, longevity: 45, complexity: 55, description: 'Dry herbal green tea-like leaf.' },
  { id: 'grass', name: 'Grass', category: 'Green', layer: 'top', family: ['Green','Fresh'], freshness: 70, sweetness: 5, warmth: 0, green: 90, floral: 0, woody: 0, intensity: 55, longevity: 25, complexity: 35, description: 'Freshly cut green grass.' },
  { id: 'tomato-leaf', name: 'Tomato Leaf', category: 'Green', layer: 'heart', family: ['Green'], freshness: 50, sweetness: 0, warmth: 5, green: 90, floral: 0, woody: 5, intensity: 70, longevity: 45, complexity: 60, description: 'Sharp garden green leaf.' },
  { id: 'fig-leaf', name: 'Fig Leaf', category: 'Green', layer: 'heart', family: ['Green','Fruity'], freshness: 45, sweetness: 20, warmth: 15, green: 75, floral: 0, woody: 15, intensity: 55, longevity: 45, complexity: 60, description: 'Milky green leafy fig nuance.' },
  { id: 'basil', name: 'Basil', category: 'Green', layer: 'top', family: ['Green','Aromatic'], freshness: 60, sweetness: 5, warmth: 10, green: 80, floral: 0, woody: 5, intensity: 60, longevity: 30, complexity: 50, description: 'Fresh herbal aromatic green.' },
  { id: 'mint', name: 'Mint', category: 'Green', layer: 'top', family: ['Fresh','Green'], freshness: 92, sweetness: 5, warmth: 0, green: 70, floral: 0, woody: 0, intensity: 70, longevity: 25, complexity: 35, description: 'Cool sparkling mint freshness.' },
  { id: 'spearmint', name: 'Spearmint', category: 'Green', layer: 'top', family: ['Fresh','Green'], freshness: 85, sweetness: 10, warmth: 0, green: 65, floral: 0, woody: 0, intensity: 60, longevity: 25, complexity: 30, description: 'Softer sweet mint lift.' },
  { id: 'shiso', name: 'Shiso', category: 'Green', layer: 'top', family: ['Green','Aromatic'], freshness: 65, sweetness: 5, warmth: 5, green: 75, floral: 0, woody: 5, intensity: 60, longevity: 35, complexity: 55, description: 'Fresh herbal leaf with aromatic bite.' },

  // Floral
  { id: 'rose', name: 'Rose', category: 'Floral', layer: 'heart', family: ['Floral'], freshness: 25, sweetness: 35, warmth: 25, green: 15, floral: 90, woody: 0, intensity: 65, longevity: 55, complexity: 70, description: 'Classic floral heart with elegance and depth.' },
  { id: 'jasmine', name: 'Jasmine', category: 'Floral', layer: 'heart', family: ['Floral'], freshness: 20, sweetness: 40, warmth: 35, green: 5, floral: 95, woody: 0, intensity: 80, longevity: 60, complexity: 80, description: 'Rich luminous white floral.' },
  { id: 'orange-blossom', name: 'Orange Blossom', category: 'Floral', layer: 'heart', family: ['Floral','Fresh'], freshness: 50, sweetness: 30, warmth: 15, green: 10, floral: 80, woody: 0, intensity: 60, longevity: 45, complexity: 55, description: 'Fresh white floral with citrus brightness.' },
  { id: 'tuberose', name: 'Tuberose', category: 'Floral', layer: 'heart', family: ['Floral'], freshness: 15, sweetness: 55, warmth: 45, green: 5, floral: 100, woody: 0, intensity: 90, longevity: 65, complexity: 85, description: 'Creamy powerful white floral.' },
  { id: 'ylang', name: 'Ylang-Ylang', category: 'Floral', layer: 'heart', family: ['Floral','Creamy'], freshness: 15, sweetness: 55, warmth: 45, green: 5, floral: 85, woody: 0, intensity: 70, longevity: 55, complexity: 65, description: 'Creamy exotic yellow floral.' },
  { id: 'lavender', name: 'Lavender', category: 'Floral', layer: 'heart', family: ['Floral','Aromatic'], freshness: 55, sweetness: 15, warmth: 15, green: 35, floral: 55, woody: 10, intensity: 55, longevity: 45, complexity: 50, description: 'Aromatic clean floral herb.' },
  { id: 'geranium', name: 'Geranium', category: 'Floral', layer: 'heart', family: ['Floral','Green'], freshness: 45, sweetness: 20, warmth: 15, green: 45, floral: 70, woody: 5, intensity: 60, longevity: 45, complexity: 55, description: 'Rosy green floral freshness.' },
  { id: 'violet', name: 'Violet', category: 'Floral', layer: 'heart', family: ['Floral','Powdery'], freshness: 25, sweetness: 30, warmth: 10, green: 10, floral: 65, woody: 0, intensity: 45, longevity: 45, complexity: 55, description: 'Soft powdery violet floral.' },
  { id: 'iris', name: 'Iris', category: 'Floral', layer: 'base', family: ['Powdery','Floral'], freshness: 10, sweetness: 20, warmth: 20, green: 0, floral: 55, woody: 10, intensity: 55, longevity: 70, complexity: 75, description: 'Elegant powdery rooty floral.' },
  { id: 'mimosa', name: 'Mimosa', category: 'Floral', layer: 'heart', family: ['Floral','Powdery'], freshness: 20, sweetness: 35, warmth: 30, green: 5, floral: 60, woody: 0, intensity: 45, longevity: 45, complexity: 50, description: 'Soft yellow floral powder.' },
  { id: 'lily-of-valley', name: 'Lily of the Valley', category: 'Floral', layer: 'heart', family: ['Floral','Fresh'], freshness: 65, sweetness: 20, warmth: 5, green: 20, floral: 70, woody: 0, intensity: 55, longevity: 40, complexity: 50, description: 'Clean dewy floral freshness.' },
  { id: 'magnolia', name: 'Magnolia', category: 'Floral', layer: 'heart', family: ['Floral','Fresh'], freshness: 40, sweetness: 30, warmth: 20, green: 10, floral: 75, woody: 0, intensity: 55, longevity: 45, complexity: 55, description: 'Creamy fresh floral elegance.' },
  { id: 'peony', name: 'Peony', category: 'Floral', layer: 'heart', family: ['Floral','Fresh'], freshness: 45, sweetness: 35, warmth: 10, green: 10, floral: 70, woody: 0, intensity: 45, longevity: 35, complexity: 35, description: 'Soft fresh pink floral.' },
  { id: 'heliotrope', name: 'Heliotrope', category: 'Floral', layer: 'base', family: ['Powdery','Gourmand','Floral'], freshness: 5, sweetness: 55, warmth: 35, green: 0, floral: 45, woody: 0, intensity: 50, longevity: 65, complexity: 55, description: 'Powdery almond-like floral sweetness.' },

  // Spicy
  { id: 'black-pepper', name: 'Black Pepper', category: 'Spicy', layer: 'top', family: ['Spicy'], freshness: 25, sweetness: 0, warmth: 45, green: 5, floral: 0, woody: 20, intensity: 65, longevity: 35, complexity: 50, description: 'Dry sparkling pepper spice.' },
  { id: 'pink-pepper', name: 'Pink Pepper', category: 'Spicy', layer: 'top', family: ['Spicy','Fresh'], freshness: 45, sweetness: 10, warmth: 35, green: 10, floral: 5, woody: 10, intensity: 55, longevity: 30, complexity: 45, description: 'Rosy sparkling spicy lift.' },
  { id: 'cardamom', name: 'Cardamom', category: 'Spicy', layer: 'heart', family: ['Spicy','Fresh'], freshness: 45, sweetness: 15, warmth: 50, green: 15, floral: 0, woody: 10, intensity: 60, longevity: 45, complexity: 60, description: 'Cool warm aromatic spice.' },
  { id: 'cinnamon', name: 'Cinnamon', category: 'Spicy', layer: 'heart', family: ['Spicy','Gourmand'], freshness: 5, sweetness: 45, warmth: 85, green: 0, floral: 0, woody: 10, intensity: 70, longevity: 55, complexity: 45, description: 'Sweet warm spice.' },
  { id: 'clove', name: 'Clove', category: 'Spicy', layer: 'heart', family: ['Spicy'], freshness: 5, sweetness: 20, warmth: 80, green: 0, floral: 0, woody: 10, intensity: 80, longevity: 60, complexity: 55, description: 'Dark medicinal warm spice.' },
  { id: 'nutmeg', name: 'Nutmeg', category: 'Spicy', layer: 'heart', family: ['Spicy','Woody'], freshness: 10, sweetness: 20, warmth: 70, green: 0, floral: 0, woody: 25, intensity: 55, longevity: 45, complexity: 45, description: 'Dry warm woody spice.' },
  { id: 'ginger', name: 'Ginger', category: 'Spicy', layer: 'top', family: ['Spicy','Fresh'], freshness: 60, sweetness: 10, warmth: 55, green: 5, floral: 0, woody: 5, intensity: 60, longevity: 30, complexity: 45, description: 'Fresh sparkling spicy warmth.' },
  { id: 'saffron', name: 'Saffron', category: 'Spicy', layer: 'heart', family: ['Spicy','Leather'], freshness: 5, sweetness: 20, warmth: 75, green: 0, floral: 5, woody: 20, intensity: 70, longevity: 65, complexity: 70, description: 'Warm leathery metallic spice.' },
  { id: 'anise', name: 'Anise', category: 'Spicy', layer: 'top', family: ['Spicy','Aromatic'], freshness: 35, sweetness: 35, warmth: 35, green: 10, floral: 0, woody: 0, intensity: 55, longevity: 35, complexity: 40, description: 'Sweet licorice-like aromatic spice.' },

  // Tea & Aromatic
  { id: 'black-tea', name: 'Black Tea', category: 'Tea & Aromatic', layer: 'heart', family: ['Tea','Aromatic'], freshness: 30, sweetness: 10, warmth: 35, green: 15, floral: 5, woody: 25, intensity: 50, longevity: 45, complexity: 55, description: 'Dry tannic warm tea.' },
  { id: 'earl-grey', name: 'Earl Grey Tea', category: 'Tea & Aromatic', layer: 'heart', family: ['Tea','Fresh'], freshness: 45, sweetness: 10, warmth: 25, green: 10, floral: 10, woody: 15, intensity: 45, longevity: 40, complexity: 55, description: 'Black tea lifted with bergamot nuance.' },
  { id: 'chamomile', name: 'Chamomile', category: 'Tea & Aromatic', layer: 'heart', family: ['Tea','Floral','Aromatic'], freshness: 25, sweetness: 25, warmth: 30, green: 15, floral: 25, woody: 5, intensity: 35, longevity: 35, complexity: 40, description: 'Soft herbal tea comfort.' },
  { id: 'sage', name: 'Sage', category: 'Tea & Aromatic', layer: 'heart', family: ['Aromatic','Green'], freshness: 35, sweetness: 0, warmth: 25, green: 55, floral: 0, woody: 20, intensity: 50, longevity: 45, complexity: 50, description: 'Dry herbal aromatic leaf.' },
  { id: 'rosemary', name: 'Rosemary', category: 'Tea & Aromatic', layer: 'top', family: ['Aromatic','Green'], freshness: 55, sweetness: 0, warmth: 25, green: 65, floral: 0, woody: 20, intensity: 60, longevity: 35, complexity: 50, description: 'Sharp herbal freshness.' },
  { id: 'thyme', name: 'Thyme', category: 'Tea & Aromatic', layer: 'heart', family: ['Aromatic','Green'], freshness: 35, sweetness: 0, warmth: 35, green: 55, floral: 0, woody: 15, intensity: 55, longevity: 40, complexity: 45, description: 'Warm herbal green note.' },

  // Gourmand
  { id: 'vanilla', name: 'Vanilla', category: 'Gourmand', layer: 'base', family: ['Gourmand','Sweet'], freshness: 0, sweetness: 80, warmth: 65, green: 0, floral: 5, woody: 10, intensity: 55, longevity: 75, complexity: 45, description: 'Soft sweet warm vanilla base.' },
  { id: 'tonka', name: 'Tonka Bean', category: 'Gourmand', layer: 'base', family: ['Gourmand','Powdery'], freshness: 0, sweetness: 70, warmth: 65, green: 0, floral: 5, woody: 15, intensity: 60, longevity: 75, complexity: 55, description: 'Coumarinic almond-vanilla warmth.' },
  { id: 'caramel', name: 'Caramel', category: 'Gourmand', layer: 'base', family: ['Gourmand','Sweet'], freshness: 0, sweetness: 90, warmth: 70, green: 0, floral: 0, woody: 5, intensity: 60, longevity: 65, complexity: 35, description: 'Sticky warm sugar sweetness.' },
  { id: 'honey', name: 'Honey', category: 'Gourmand', layer: 'base', family: ['Gourmand','Animalic'], freshness: 0, sweetness: 85, warmth: 70, green: 0, floral: 10, woody: 5, intensity: 70, longevity: 70, complexity: 60, description: 'Golden sweet floral nectar warmth.' },
  { id: 'milk', name: 'Milk', category: 'Gourmand', layer: 'heart', family: ['Gourmand','Creamy'], freshness: 5, sweetness: 45, warmth: 35, green: 0, floral: 0, woody: 0, intensity: 35, longevity: 45, complexity: 30, description: 'Soft lactonic creaminess.' },
  { id: 'whipped-cream', name: 'Whipped Cream', category: 'Gourmand', layer: 'heart', family: ['Gourmand','Creamy'], freshness: 5, sweetness: 60, warmth: 30, green: 0, floral: 0, woody: 0, intensity: 35, longevity: 40, complexity: 30, description: 'Airy sweet cream.' },
  { id: 'chocolate', name: 'Chocolate', category: 'Gourmand', layer: 'base', family: ['Gourmand'], freshness: 0, sweetness: 70, warmth: 75, green: 0, floral: 0, woody: 10, intensity: 65, longevity: 70, complexity: 50, description: 'Warm dark cocoa sweetness.' },
  { id: 'white-chocolate', name: 'White Chocolate', category: 'Gourmand', layer: 'base', family: ['Gourmand','Creamy'], freshness: 0, sweetness: 80, warmth: 60, green: 0, floral: 0, woody: 5, intensity: 55, longevity: 60, complexity: 35, description: 'Creamy milky cocoa sweetness.' },
  { id: 'coffee', name: 'Coffee', category: 'Gourmand', layer: 'heart', family: ['Gourmand','Roasted'], freshness: 0, sweetness: 25, warmth: 70, green: 0, floral: 0, woody: 30, intensity: 70, longevity: 55, complexity: 60, description: 'Roasted bitter warm coffee.' },
  { id: 'cocoa', name: 'Cocoa', category: 'Gourmand', layer: 'base', family: ['Gourmand','Powdery'], freshness: 0, sweetness: 45, warmth: 65, green: 0, floral: 0, woody: 20, intensity: 55, longevity: 65, complexity: 50, description: 'Dry powdery chocolate nuance.' },
  { id: 'almond', name: 'Almond', category: 'Gourmand', layer: 'heart', family: ['Gourmand','Nutty'], freshness: 0, sweetness: 55, warmth: 50, green: 0, floral: 5, woody: 5, intensity: 45, longevity: 45, complexity: 35, description: 'Soft nutty gourmand sweetness.' },
  { id: 'hazelnut', name: 'Hazelnut', category: 'Gourmand', layer: 'base', family: ['Gourmand','Nutty'], freshness: 0, sweetness: 60, warmth: 60, green: 0, floral: 0, woody: 15, intensity: 50, longevity: 55, complexity: 40, description: 'Roasted nutty sweetness.' },
  { id: 'maple', name: 'Maple Syrup', category: 'Gourmand', layer: 'base', family: ['Gourmand','Sweet'], freshness: 0, sweetness: 90, warmth: 75, green: 0, floral: 0, woody: 5, intensity: 60, longevity: 65, complexity: 35, description: 'Dark syrupy sweetness.' },
  { id: 'biscuit', name: 'Biscuit', category: 'Gourmand', layer: 'base', family: ['Gourmand'], freshness: 0, sweetness: 60, warmth: 60, green: 0, floral: 0, woody: 10, intensity: 45, longevity: 55, complexity: 35, description: 'Warm baked cookie-like sweetness.' },
  { id: 'brown-sugar', name: 'Brown Sugar', category: 'Gourmand', layer: 'base', family: ['Gourmand','Sweet'], freshness: 0, sweetness: 85, warmth: 70, green: 0, floral: 0, woody: 5, intensity: 55, longevity: 60, complexity: 30, description: 'Warm caramelized sugar.' },

  // Woods
  { id: 'cedarwood', name: 'Cedarwood', category: 'Woods', layer: 'base', family: ['Woody'], freshness: 10, sweetness: 5, warmth: 35, green: 5, floral: 0, woody: 85, intensity: 55, longevity: 70, complexity: 45, description: 'Dry clean pencil-like wood.' },
  { id: 'sandalwood', name: 'Sandalwood', category: 'Woods', layer: 'base', family: ['Woody','Creamy'], freshness: 0, sweetness: 25, warmth: 55, green: 0, floral: 0, woody: 80, intensity: 50, longevity: 80, complexity: 60, description: 'Creamy smooth warm wood.' },
  { id: 'guaiac', name: 'Guaiac Wood', category: 'Woods', layer: 'base', family: ['Woody','Smoky'], freshness: 0, sweetness: 15, warmth: 55, green: 0, floral: 0, woody: 80, intensity: 60, longevity: 70, complexity: 60, description: 'Smoky dense wood.' },
  { id: 'rosewood', name: 'Rosewood', category: 'Woods', layer: 'heart', family: ['Woody','Floral'], freshness: 20, sweetness: 15, warmth: 35, green: 5, floral: 25, woody: 65, intensity: 45, longevity: 50, complexity: 50, description: 'Soft rosy wood.' },
  { id: 'oud', name: 'Oud', category: 'Woods', layer: 'base', family: ['Woody','Dark'], freshness: 0, sweetness: 20, warmth: 65, green: 0, floral: 0, woody: 95, intensity: 85, longevity: 90, complexity: 90, description: 'Dark resinous animalic wood.' },
  { id: 'cashmere-wood', name: 'Cashmere Wood', category: 'Woods', layer: 'base', family: ['Woody','Musk'], freshness: 5, sweetness: 20, warmth: 55, green: 0, floral: 0, woody: 70, intensity: 55, longevity: 75, complexity: 50, description: 'Soft warm musky wood.' },
  { id: 'oakwood', name: 'Oakwood', category: 'Woods', layer: 'base', family: ['Woody'], freshness: 5, sweetness: 10, warmth: 45, green: 0, floral: 0, woody: 80, intensity: 50, longevity: 70, complexity: 45, description: 'Dry barrel-like wood.' },
  { id: 'hinoki', name: 'Hinoki', category: 'Woods', layer: 'base', family: ['Woody','Fresh'], freshness: 35, sweetness: 5, warmth: 35, green: 20, floral: 0, woody: 80, intensity: 55, longevity: 65, complexity: 60, description: 'Fresh clean Japanese wood.' },
  { id: 'palo-santo', name: 'Palo Santo', category: 'Woods', layer: 'base', family: ['Woody','Resin'], freshness: 5, sweetness: 20, warmth: 65, green: 0, floral: 0, woody: 75, intensity: 60, longevity: 70, complexity: 60, description: 'Warm spiritual resinous wood.' },

  // Earthy
  { id: 'vetiver', name: 'Vetiver', category: 'Earthy', layer: 'base', family: ['Earthy','Woody'], freshness: 20, sweetness: 0, warmth: 35, green: 25, floral: 0, woody: 70, intensity: 60, longevity: 80, complexity: 70, description: 'Dry earthy rooty wood.' },
  { id: 'patchouli', name: 'Patchouli', category: 'Earthy', layer: 'base', family: ['Earthy','Woody'], freshness: 0, sweetness: 15, warmth: 55, green: 5, floral: 0, woody: 60, intensity: 70, longevity: 85, complexity: 75, description: 'Earthy dark woody depth.' },
  { id: 'moss', name: 'Moss', category: 'Earthy', layer: 'base', family: ['Mossy','Earthy','Green'], freshness: 20, sweetness: 0, warmth: 20, green: 60, floral: 0, woody: 40, intensity: 50, longevity: 70, complexity: 55, description: 'Soft damp green moss.' },
  { id: 'oakmoss', name: 'Oakmoss', category: 'Earthy', layer: 'base', family: ['Mossy','Earthy'], freshness: 10, sweetness: 0, warmth: 30, green: 45, floral: 0, woody: 55, intensity: 70, longevity: 85, complexity: 75, description: 'Classic chypre moss depth.' },
  { id: 'soil', name: 'Soil Accord', category: 'Earthy', layer: 'base', family: ['Earthy'], freshness: 10, sweetness: 0, warmth: 25, green: 25, floral: 0, woody: 20, intensity: 55, longevity: 60, complexity: 60, description: 'Damp garden soil realism.' },
  { id: 'root', name: 'Root Accord', category: 'Earthy', layer: 'base', family: ['Earthy','Woody'], freshness: 10, sweetness: 0, warmth: 30, green: 20, floral: 0, woody: 50, intensity: 50, longevity: 65, complexity: 55, description: 'Rooty underground earthiness.' },
  { id: 'mushroom', name: 'Mushroom Accord', category: 'Earthy', layer: 'base', family: ['Earthy'], freshness: 5, sweetness: 0, warmth: 20, green: 10, floral: 0, woody: 15, intensity: 50, longevity: 55, complexity: 70, description: 'Damp fungal forest nuance.' },

  // Resin & Amber
  { id: 'amber', name: 'Amber', category: 'Resin & Amber', layer: 'base', family: ['Amber','Warm'], freshness: 0, sweetness: 45, warmth: 85, green: 0, floral: 0, woody: 25, intensity: 60, longevity: 80, complexity: 55, description: 'Warm resinous sweetness.' },
  { id: 'labdanum', name: 'Labdanum', category: 'Resin & Amber', layer: 'base', family: ['Amber','Resin','Leather'], freshness: 0, sweetness: 35, warmth: 80, green: 0, floral: 0, woody: 30, intensity: 70, longevity: 85, complexity: 75, description: 'Dark amber resin with leathery depth.' },
  { id: 'benzoin', name: 'Benzoin', category: 'Resin & Amber', layer: 'base', family: ['Amber','Gourmand'], freshness: 0, sweetness: 65, warmth: 75, green: 0, floral: 0, woody: 15, intensity: 55, longevity: 75, complexity: 55, description: 'Vanillic balsamic resin.' },
  { id: 'myrrh', name: 'Myrrh', category: 'Resin & Amber', layer: 'base', family: ['Resin','Amber'], freshness: 0, sweetness: 25, warmth: 75, green: 0, floral: 0, woody: 35, intensity: 65, longevity: 80, complexity: 70, description: 'Dark medicinal balsamic resin.' },
  { id: 'frankincense', name: 'Frankincense', category: 'Resin & Amber', layer: 'base', family: ['Resin','Incense'], freshness: 20, sweetness: 10, warmth: 60, green: 5, floral: 0, woody: 45, intensity: 60, longevity: 70, complexity: 65, description: 'Bright smoky sacred resin.' },
  { id: 'opoponax', name: 'Opoponax', category: 'Resin & Amber', layer: 'base', family: ['Resin','Amber'], freshness: 0, sweetness: 50, warmth: 80, green: 0, floral: 0, woody: 25, intensity: 60, longevity: 75, complexity: 60, description: 'Sweet warm balsamic resin.' },

  // Musk
  { id: 'white-musk', name: 'White Musk', category: 'Musk', layer: 'base', family: ['Musk','Clean'], freshness: 35, sweetness: 25, warmth: 25, green: 0, floral: 0, woody: 5, intensity: 40, longevity: 80, complexity: 35, description: 'Clean soft musky base.' },
  { id: 'clean-musk', name: 'Clean Musk', category: 'Musk', layer: 'base', family: ['Musk','Clean'], freshness: 55, sweetness: 15, warmth: 15, green: 0, floral: 0, woody: 0, intensity: 35, longevity: 70, complexity: 25, description: 'Laundry-like clean musky softness.' },
  { id: 'skin-musk', name: 'Skin Musk', category: 'Musk', layer: 'base', family: ['Musk'], freshness: 15, sweetness: 20, warmth: 35, green: 0, floral: 0, woody: 5, intensity: 30, longevity: 75, complexity: 30, description: 'Soft intimate skin scent.' },
  { id: 'powder-musk', name: 'Powder Musk', category: 'Musk', layer: 'base', family: ['Musk','Powdery'], freshness: 15, sweetness: 25, warmth: 30, green: 0, floral: 5, woody: 0, intensity: 35, longevity: 75, complexity: 35, description: 'Soft cosmetic powder musk.' },
  { id: 'animalic-musk', name: 'Animalic Musk', category: 'Musk', layer: 'base', family: ['Musk','Animalic'], freshness: 0, sweetness: 10, warmth: 60, green: 0, floral: 0, woody: 20, intensity: 75, longevity: 90, complexity: 80, description: 'Warm sensual animalic depth.' },

  // Marine & Air
  { id: 'sea-salt', name: 'Sea Salt', category: 'Marine & Air', layer: 'top', family: ['Marine','Fresh'], freshness: 70, sweetness: 0, warmth: 5, green: 5, floral: 0, woody: 0, intensity: 45, longevity: 30, complexity: 35, description: 'Mineral salty air.' },
  { id: 'marine', name: 'Marine Accord', category: 'Marine & Air', layer: 'top', family: ['Marine','Fresh'], freshness: 85, sweetness: 5, warmth: 0, green: 5, floral: 0, woody: 0, intensity: 65, longevity: 35, complexity: 45, description: 'Aquatic oceanic freshness.' },
  { id: 'ocean-breeze', name: 'Ocean Breeze', category: 'Marine & Air', layer: 'top', family: ['Marine','Fresh'], freshness: 80, sweetness: 5, warmth: 0, green: 10, floral: 0, woody: 0, intensity: 55, longevity: 30, complexity: 35, description: 'Breezy transparent aquatic air.' },
  { id: 'cold-air', name: 'Cold Air Accord', category: 'Marine & Air', layer: 'top', family: ['Fresh','Airy'], freshness: 90, sweetness: 0, warmth: 0, green: 10, floral: 0, woody: 0, intensity: 45, longevity: 20, complexity: 35, description: 'Crisp cold atmospheric lift.' },
  { id: 'mineral', name: 'Mineral Accord', category: 'Marine & Air', layer: 'heart', family: ['Mineral','Fresh'], freshness: 50, sweetness: 0, warmth: 5, green: 5, floral: 0, woody: 10, intensity: 45, longevity: 45, complexity: 55, description: 'Cool stone-like mineral nuance.' },
  { id: 'rain', name: 'Rain Accord', category: 'Marine & Air', layer: 'top', family: ['Fresh','Airy'], freshness: 80, sweetness: 0, warmth: 0, green: 15, floral: 5, woody: 0, intensity: 45, longevity: 25, complexity: 40, description: 'Wet clean rainy freshness.' },

  // Leather & Tobacco
  { id: 'leather', name: 'Leather', category: 'Leather & Tobacco', layer: 'base', family: ['Leather'], freshness: 0, sweetness: 10, warmth: 65, green: 0, floral: 0, woody: 40, intensity: 75, longevity: 80, complexity: 70, description: 'Dark polished leather.' },
  { id: 'suede', name: 'Suede', category: 'Leather & Tobacco', layer: 'base', family: ['Leather','Soft'], freshness: 0, sweetness: 15, warmth: 45, green: 0, floral: 5, woody: 25, intensity: 45, longevity: 65, complexity: 50, description: 'Soft velvety leather.' },
  { id: 'tobacco', name: 'Tobacco', category: 'Leather & Tobacco', layer: 'base', family: ['Tobacco','Warm'], freshness: 0, sweetness: 45, warmth: 75, green: 5, floral: 5, woody: 45, intensity: 70, longevity: 80, complexity: 75, description: 'Warm sweet dried tobacco leaf.' },
  { id: 'hay', name: 'Hay', category: 'Leather & Tobacco', layer: 'base', family: ['Tobacco','Dry'], freshness: 10, sweetness: 25, warmth: 55, green: 15, floral: 0, woody: 35, intensity: 45, longevity: 55, complexity: 50, description: 'Dry golden straw warmth.' },
  { id: 'smoke', name: 'Smoke', category: 'Leather & Tobacco', layer: 'base', family: ['Smoky'], freshness: 0, sweetness: 5, warmth: 70, green: 0, floral: 0, woody: 50, intensity: 80, longevity: 75, complexity: 65, description: 'Dark smoky atmosphere.' },
  { id: 'burnt-wood', name: 'Burnt Wood', category: 'Leather & Tobacco', layer: 'base', family: ['Smoky','Woody'], freshness: 0, sweetness: 5, warmth: 75, green: 0, floral: 0, woody: 75, intensity: 75, longevity: 75, complexity: 65, description: 'Charred wood smoke.' },

  // Powdery
  { id: 'orris', name: 'Orris', category: 'Powdery', layer: 'base', family: ['Powdery','Floral'], freshness: 5, sweetness: 20, warmth: 25, green: 0, floral: 45, woody: 15, intensity: 55, longevity: 75, complexity: 75, description: 'Luxurious powdery iris root.' },
  { id: 'rice-powder', name: 'Rice Powder', category: 'Powdery', layer: 'base', family: ['Powdery'], freshness: 5, sweetness: 20, warmth: 20, green: 0, floral: 0, woody: 0, intensity: 35, longevity: 55, complexity: 30, description: 'Soft clean powder.' },
  { id: 'cosmetic-powder', name: 'Cosmetic Powder', category: 'Powdery', layer: 'base', family: ['Powdery','Floral'], freshness: 10, sweetness: 30, warmth: 25, green: 0, floral: 25, woody: 0, intensity: 45, longevity: 60, complexity: 45, description: 'Vintage cosmetic powder effect.' },
  { id: 'white-powder', name: 'White Powder Accord', category: 'Powdery', layer: 'base', family: ['Powdery','Clean'], freshness: 15, sweetness: 20, warmth: 20, green: 0, floral: 10, woody: 0, intensity: 35, longevity: 55, complexity: 35, description: 'Clean soft white powder texture.' }
];

const indischeMaterialsComingSoon = [
  'Cucumber Skin Accord', 'Carrot Seed Accord', 'Bubble Lake Accord', 'White Foam Accord', 'Forest Mist Accord', 'Imperial Shower Accord', 'Tonka Ice Cream Accord', 'Plum Jam Accord', 'Mooo Milk Accord', 'Iron Banana Accord', 'Blue Rose Accord', 'Maison Dust Accord', 'Old Cafe Accord', 'Violet Vanilla Accord'
];


window.fragranceData = {
  concentrations,
  families,
  materials,
  indischeMaterialsComingSoon
};
})();


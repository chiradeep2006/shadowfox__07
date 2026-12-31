export const CATEGORIES = [
  'All',
  'Cleansers',
  'Serums',
  'Moisturisers',
  'Sunscreens',
  'Treatments',
]

export const PRODUCTS = [
  {
    id: 'aurelle-gentle-cleanser',
    sku: 'AUR-01',
    name: 'AURELLE Gentle Cleanser',
    subtitle: 'pH-Balanced Daily Gel',
    category: 'Cleansers',
    price: 499,
    volume: '150 ml',
    sampleRating: 4.8,
    sampleReviews: 142,
    tag: 'Bestseller',
    skinTypes: ['All Skin Types', 'Combination', 'Sensitive'],
    routineStep: 'Step 01 · Cleanse',
    timeOfDay: 'AM / PM',
    image: '/images/cleanser.jpg',
    gallery: [
      '/images/cleanser.jpg',
      '/images/texture-serum.jpg',
      '/images/botanical.jpg',
    ],
    shortDescription:
      'A feather-light gel cleanser infused with white tea and oat amino acids to lift daily impurities while leaving skin feeling calm and supple.',
    description:
      'Designed as the serene opening gesture of every ritual, AURELLE Gentle Cleanser transforms from a cool translucent gel into a whisper-soft veil upon contact with water. Formulated without harsh sulfates, it respects the natural surface feel of your skin so it rinses clean—never tight, never stripped.',
    keyIngredients: [
      {
        name: 'White Tea Extract',
        role: 'Antioxidant Botanical',
        detail: 'Helps refresh tired-looking skin during daily cleansing.',
      },
      {
        name: 'Oat Amino Acids',
        role: 'Gentle Surfactant',
        detail: 'Creates a soft, low-foam glide suited to delicate routines.',
      },
      {
        name: 'Glycerin (5%)',
        role: 'Humectant',
        detail: 'Draws lightweight moisture to keep skin feeling comfortable after rinsing.',
      },
      {
        name: 'Chamomile Hydrosol',
        role: 'Soothing Base',
        detail: 'Adds a calm, understated botanical finish to the formula.',
      },
    ],
    fullIngredients:
      'Aqua, Glycerin, Sodium Lauroyl Oat Amino Acids, Coco-Glucoside, Camellia Sinensis (White Tea) Leaf Extract, Anthemis Nobilis Flower Water, Panthenol, Xanthan Gum, Citric Acid, Sodium Benzoate, Potassium Sorbate.',
    benefits: [
      'Gently lifts surface impurities, excess oil, and light daily makeup',
      'Leaves skin feeling balanced, soft, and comfortable after rinsing',
      'Formulated at a skin-compatible pH of approximately 5.2–5.5',
      'Fragrance-free composition crafted for morning and evening use',
    ],
    howToUse:
      'Dispense one to two pumps into damp palms. Massage slowly across the face and neck in gentle upward circles for 45 to 60 seconds, then rinse thoroughly with lukewarm water. Pat dry with a soft linen towel.',
    pairingIds: ['aurelle-vitamin-c-serum', 'aurelle-hydrating-moisturiser'],
    concerns: ['dryness', 'sensitivity', 'daily'],
  },
  {
    id: 'aurelle-vitamin-c-serum',
    sku: 'AUR-02',
    name: 'AURELLE Vitamin C Serum',
    subtitle: 'Daily Radiance Concentrate',
    category: 'Serums',
    price: 899,
    volume: '30 ml',
    sampleRating: 4.9,
    sampleReviews: 214,
    tag: 'Signature',
    skinTypes: ['All Skin Types', 'Dullness', 'Combination'],
    routineStep: 'Step 02 · Serum',
    timeOfDay: 'AM',
    image: '/images/serum.jpg',
    gallery: [
      '/images/serum.jpg',
      '/images/texture-serum.jpg',
      '/images/hero.jpg',
    ],
    shortDescription:
      'An elegant morning serum pairing a stabilized Vitamin C derivative with biomimetic peptides to encourage a bright, even-looking complexion.',
    description:
      'Crafted for the quiet confidence of bare skin, AURELLE Vitamin C Serum avoids the sticky feel and sharp aroma of conventional brightening formulas. Its silky fluid absorbs in seconds, leaving a refined, healthy-looking luminosity beneath moisturiser and SPF.',
    keyIngredients: [
      {
        name: '3-O-Ethyl Ascorbic Acid (10%)',
        role: 'Stabilized Vitamin C Derivative',
        detail: 'Helps improve the appearance of uneven tone and radiance.',
      },
      {
        name: 'Signal Tripeptide Complex',
        role: 'Peptide Blend',
        detail: 'Supports the look of smoother, more resilient skin texture.',
      },
      {
        name: 'Ferulic Acid (0.5%)',
        role: 'Stabilizing Antioxidant',
        detail: 'Pairs harmoniously with Vitamin C to complement daily protection.',
      },
      {
        name: 'Vitamin E (Tocopherol)',
        role: 'Conditioning Antioxidant',
        detail: 'Complements morning luminosity with a soft skin finish.',
      },
    ],
    fullIngredients:
      'Aqua, 3-O-Ethyl Ascorbic Acid, Propanediol, Glycerin, Palmitoyl Tripeptide-1, Palmitoyl Tetrapeptide-7, Ferulic Acid, Tocopherol, Sodium Hyaluronate, Panthenol, Phenoxyethanol, Ethylhexylglycerin.',
    benefits: [
      'Enhances the look of natural clarity and morning luminosity',
      'Weightless, non-tacky finish that layers cleanly under SPF',
      'Formulated with a gentle, shelf-stable Vitamin C derivative',
      'Housed in deep forest frosted glass to protect ingredient poise',
    ],
    howToUse:
      'After cleansing, dispense 3 to 4 drops onto the back of your hand and press gently over face and neck each morning. Allow a moment to settle before applying moisturiser and AURELLE SPF 50 Sunscreen.',
    pairingIds: ['aurelle-spf-50-sunscreen', 'aurelle-hydrating-moisturiser'],
    concerns: ['dullness', 'texture', 'daily'],
  },
  {
    id: 'aurelle-hydrating-moisturiser',
    sku: 'AUR-03',
    name: 'AURELLE Hydrating Moisturiser',
    subtitle: 'Ceramide Barrier Cream',
    category: 'Moisturisers',
    price: 699,
    volume: '50 ml',
    sampleRating: 4.9,
    sampleReviews: 189,
    tag: 'Bestseller',
    skinTypes: ['Dry', 'Normal', 'Sensitive'],
    routineStep: 'Step 03 · Moisturise',
    timeOfDay: 'AM / PM',
    image: '/images/moisturiser.jpg',
    gallery: [
      '/images/moisturiser.jpg',
      '/images/texture-cream.jpg',
      '/images/hero.jpg',
    ],
    shortDescription:
      'A refined cloud cream enriched with bio-identical ceramides, squalane, and colloidal oat to envelop skin in lasting comfort.',
    description:
      'Inspired by the balance of modern lipid science and tactile luxury, AURELLE Hydrating Moisturiser wraps the skin in a breathable, satin-matte cocoon. Neither greasy nor fleeting, it creates an effortless canvas beneath sunscreen by day and a comforting veil by night.',
    keyIngredients: [
      {
        name: 'Ceramides NP, AP & EOP',
        role: 'Skin-Identical Lipids',
        detail: 'Complement the skin’s natural moisture barrier feel.',
      },
      {
        name: 'Olive-Derived Squalane',
        role: 'Silky Emollient',
        detail: 'Mimics natural skin lipids for velvety, non-heavy softness.',
      },
      {
        name: 'Cholesterol & Fatty Acids',
        role: 'Supporting Lipid Trio',
        detail: 'Balanced alongside ceramides for cohesive comfort.',
      },
      {
        name: 'Colloidal Oat Kernel Flour',
        role: 'Soothing Botanical',
        detail: 'Gives the cream its cashmere-soft finish and calming touch.',
      },
    ],
    fullIngredients:
      'Aqua, Squalane, Caprylic/Capric Triglyceride, Glycerin, Cetearyl Alcohol, Butyrospermum Parkii Butter, Avena Sativa Kernel Flour, Ceramide NP, Ceramide AP, Ceramide EOP, Cholesterol, Phytosphingosine, Dimethicone, Tocopherol.',
    benefits: [
      'Provides enduring moisture comfort from morning through evening',
      'Helps skin look smooth, supple, and quietly refined',
      'Velvet-satin texture sits seamlessly beneath sunscreen or makeup',
      'Housed in a sculptural, recyclable ceramic-glass vessel',
    ],
    howToUse:
      'Warm a small almond-sized scoop between your fingertips. Press gently across the face, neck, and décolleté as the final step in your evening ritual, or prior to sunscreen each morning.',
    pairingIds: ['aurelle-niacinamide-serum', 'aurelle-spf-50-sunscreen'],
    concerns: ['dryness', 'sensitivity', 'daily'],
  },
  {
    id: 'aurelle-spf-50-sunscreen',
    sku: 'AUR-04',
    name: 'AURELLE SPF 50 Sunscreen',
    subtitle: 'Invisible Daily Fluid',
    category: 'Sunscreens',
    price: 799,
    volume: '50 ml',
    sampleRating: 4.7,
    sampleReviews: 127,
    tag: 'New Release',
    skinTypes: ['All Skin Types', 'Sensitive', 'Combination'],
    routineStep: 'Step 04 · Protect',
    timeOfDay: 'AM',
    image: '/images/sunscreen.jpg',
    gallery: [
      '/images/sunscreen.jpg',
      '/images/botanical.jpg',
      '/images/texture-cream.jpg',
    ],
    shortDescription:
      'A sheer, weightless broad-spectrum daily fluid crafted with non-nano zinc oxide and soothing centella for an effortless natural finish.',
    description:
      'Daily sun care should feel like an invitation, never a compromise. AURELLE SPF 50 Sunscreen glides across skin with an airy emulsion texture that blends smoothly to a softly diffused, natural finish—well suited to warm, humid Indian climates and everyday wear.',
    keyIngredients: [
      {
        name: 'Non-Nano Zinc Oxide (18%)',
        role: 'Mineral UV Filter',
        detail: 'Provides broad-spectrum UVA/UVB surface protection.',
      },
      {
        name: 'Centella Asiatica Extract',
        role: 'Calming Botanical',
        detail: 'Supports comfortable daily wear even on reactive-feeling days.',
      },
      {
        name: 'Bisabolol',
        role: 'Soothing Component',
        detail: 'Adds a serene, silky after-feel upon blending.',
      },
    ],
    fullIngredients:
      'Active: Zinc Oxide 18%. Inactive: Aqua, Caprylic/Capric Triglyceride, Coco-Caprylate/Caprate, Glycerin, Polyglyceryl-3 Polyricinoleate, Centella Asiatica Extract, Bisabolol, Tocopherol, Silica, Magnesium Sulfate.',
    benefits: [
      'Lightweight fluid texture spreads evenly without heavy drag',
      'Broad-spectrum SPF 50 designed as an understated final AM step',
      'Leaves a balanced, natural finish suited to a range of skin tones',
      'Sleek matte tube crafted for effortless daily rituals and travel',
    ],
    howToUse:
      'Shake gently before each use. Apply two generous finger-lengths as the last step of your morning routine, 15 minutes before sun exposure. Reapply every two hours when outdoors or as directed.',
    pairingIds: ['aurelle-vitamin-c-serum', 'aurelle-hydrating-moisturiser'],
    concerns: ['daily', 'sensitivity', 'dullness'],
  },
  {
    id: 'aurelle-retinol-night-serum',
    sku: 'AUR-05',
    name: 'AURELLE Retinol Night Serum',
    subtitle: 'Encapsulated Evening Treatment',
    category: 'Treatments',
    price: 1099,
    volume: '30 ml',
    sampleRating: 4.9,
    sampleReviews: 118,
    tag: 'Advanced',
    skinTypes: ['Normal', 'Combination', 'Experienced Users'],
    routineStep: 'Step 02 · Evening Treat',
    timeOfDay: 'PM',
    image: '/images/retinal.jpg',
    gallery: [
      '/images/retinal.jpg',
      '/images/texture-cream.jpg',
      '/images/hero.jpg',
    ],
    shortDescription:
      'A poised evening emulsion featuring encapsulated retinol cushioned in soothing bisabolol, bakuchiol, and ceramide precursors.',
    description:
      'Created for thoughtful nighttime consistency, AURELLE Retinol Night Serum pairs modern slow-release encapsulation with deeply comforting botanical lipids. Presented in an opaque deep forest airless vessel to protect delicate ingredients from light and air.',
    keyIngredients: [
      {
        name: 'Encapsulated Retinol (0.2%)',
        role: 'Vitamin A Derivative',
        detail: 'Formulated for gradual release to help refine the look of texture and tone.',
      },
      {
        name: 'Bakuchiol (0.5%)',
        role: 'Botanical Companion',
        detail: 'Complements retinol in a gentle, smoothing evening blend.',
      },
      {
        name: 'Bisabolol & Squalane',
        role: 'Comforting Buffer',
        detail: 'Cushions skin for an elegant, velvety overnight experience.',
      },
    ],
    fullIngredients:
      'Aqua, Squalane, Caprylic/Capric Triglyceride, Glycerin, Retinol (0.2%), Bakuchiol, Bisabolol, Ceramide NP, Sodium Hyaluronate, Lecithin, Tocopherol, Carbomer, Xanthan Gum.',
    benefits: [
      'Helps support the look of smoother, more refined skin over time',
      'Encapsulated delivery crafted for a gentle, buffered evening feel',
      'Airless UV-shielding forest glass pump maintains ingredient poise',
      'Ideal paired with Hydrating Moisturiser and daily morning SPF',
    ],
    howToUse:
      'Begin 2 to 3 evenings per week on clean, completely dry skin. Apply one pea-sized pump, avoiding the eye contour, and follow with AURELLE Hydrating Moisturiser. Always apply broad-spectrum sunscreen the following morning.',
    pairingIds: ['aurelle-hydrating-moisturiser', 'aurelle-gentle-cleanser'],
    concerns: ['texture', 'dullness'],
  },
  {
    id: 'aurelle-niacinamide-serum',
    sku: 'AUR-06',
    name: 'AURELLE Niacinamide Serum',
    subtitle: 'Balancing Clarity Concentrate',
    category: 'Serums',
    price: 649,
    volume: '30 ml',
    sampleRating: 4.8,
    sampleReviews: 164,
    tag: 'Editor’s Pick',
    skinTypes: ['Combination', 'Oily', 'Sensitive'],
    routineStep: 'Step 02 · Balance',
    timeOfDay: 'AM / PM',
    image: '/images/story.jpg',
    gallery: [
      '/images/story.jpg',
      '/images/texture-serum.jpg',
      '/images/botanical.jpg',
    ],
    shortDescription:
      'A crisp, water-light serum combining 5% niacinamide with zinc PCA and white camellia hydrosol for balanced, calm-looking skin.',
    description:
      'Formulated at a measured, skin-respecting concentration rather than an overwhelming dose, AURELLE Niacinamide Serum absorbs cleanly with zero pilling. It helps soften the look of excess shine and uneven texture while keeping daily routines understated and effortless.',
    keyIngredients: [
      {
        name: 'Niacinamide (5%)',
        role: 'Balancing Vitamin B3',
        detail: 'Measured concentration suited to harmonious everyday layering.',
      },
      {
        name: 'Zinc PCA (1%)',
        role: 'Mineral Humectant',
        detail: 'Supports a fresh, balanced surface appearance throughout the day.',
      },
      {
        name: 'White Camellia Hydrosol',
        role: 'Botanical Water',
        detail: 'Lends a calm, feather-light sensory finish on application.',
      },
    ],
    fullIngredients:
      'Aqua, Niacinamide, Propanediol, Glycerin, Zinc PCA, Camellia Japonica Flower Water, Panthenol, Allantoin, Sodium Hyaluronate, Hydroxyacetophenone.',
    benefits: [
      'Helps support the look of balanced, evenly toned, refined skin',
      'Lightweight, non-sticky fluid layers smoothly beneath moisturiser',
      'Thoughtfully dosed at 5% for gentle morning and evening use',
      'Fragrance-free composition crafted for everyday clarity',
    ],
    howToUse:
      'After cleansing, apply 3 to 4 drops onto slightly damp skin morning and evening. Press gently across face and neck before following with AURELLE Hydrating Moisturiser and daytime SPF.',
    pairingIds: ['aurelle-gentle-cleanser', 'aurelle-hydrating-moisturiser'],
    concerns: ['daily', 'sensitivity', 'texture'],
  },
]

export const INGREDIENT_JOURNAL = [
  {
    id: 'ceramides',
    issue: 'No. 01 · Lipid Science',
    name: 'Bio-Identical Ceramides',
    latin: 'Ceramide NP, AP, EOP',
    image: '/images/texture-cream.jpg',
    excerpt:
      'Accounting for nearly half of the skin’s outer lipid composition, thoughtfully balanced ceramides help reinforce the look and feel of calm, supple comfort.',
    foundIn: ['AURELLE Hydrating Moisturiser', 'AURELLE Retinol Night Serum'],
    note: 'Formulated alongside cholesterol and fatty acids in a harmonious ratio for a breathable satin finish.',
  },
  {
    id: 'vitamin-c-peptides',
    issue: 'No. 02 · Luminosity',
    name: 'Stabilized Vitamin C & Peptides',
    latin: '3-O-Ethyl Ascorbic Acid',
    image: '/images/texture-serum.jpg',
    excerpt:
      'A modern, oil-and-water-soluble derivative chosen for its quiet stability, calm skin feel, and effortless synergy with signal peptides in morning rituals.',
    foundIn: ['AURELLE Vitamin C Serum'],
    note: 'Designed to layer cleanly beneath daily mineral SPF with zero heavy residue.',
  },
  {
    id: 'white-camellia',
    issue: 'No. 03 · Botanical Balance',
    name: 'Niacinamide & White Camellia',
    latin: 'Vitamin B3 · Camellia Japonica',
    image: '/images/botanical.jpg',
    excerpt:
      'Measured niacinamide meets soothing white camellia distillate to offer balanced clarity and soft comfort across changing Indian seasons.',
    foundIn: ['AURELLE Niacinamide Serum', 'AURELLE Gentle Cleanser'],
    note: 'Chosen for understated everyday wearability without heaviness or added fragrance.',
  },
]

export const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'For the first time, my vanity feels calm instead of crowded. The Gentle Cleanser and Hydrating Moisturiser turned a rushed chore into the quietest five minutes of my evening.',
    author: 'Ananya R.',
    profile: 'Combination · Mumbai',
    product: 'AURELLE Hydrating Moisturiser',
    rating: 5,
  },
  {
    id: 't2',
    quote:
      'I appreciate brands that speak plainly without exaggerated promises. The Vitamin C Serum absorbs seamlessly under sunscreen even during humid afternoons.',
    author: 'Meera S.',
    profile: 'Normal to Dry · Bengaluru',
    product: 'AURELLE Vitamin C Serum',
    rating: 5,
  },
  {
    id: 't3',
    quote:
      'Every texture feels extraordinarily considered—from the silky finish of the Niacinamide Serum to the weight of the frosted glass on my shelf. Minimalist luxury done with real restraint.',
    author: 'Rhea K.',
    profile: 'Sensitive · New Delhi',
    product: 'AURELLE Niacinamide Serum',
    rating: 5,
  },
]

export const DIFFERENCE_PILLARS = [
  {
    index: '01',
    title: 'Formulated With Restraint',
    body: 'Every ingredient earns its place. We omit unnecessary fillers, heavy synthetic fragrances, and trend-driven noise in favor of focused, harmonious blends.',
  },
  {
    index: '02',
    title: 'Tactile Sensory Science',
    body: 'Consistency creates results. We obsess over glide, absorption, and finish—so every step feels airy and comfortable even in warm Indian climates.',
  },
  {
    index: '03',
    title: 'Honest, Grounded Language',
    body: 'No miracle claims or confusing jargon—just transparent ingredient explanations, calm guidance, and routines designed around real everyday life.',
  },
  {
    index: '04',
    title: 'Architectural Sustainability',
    body: 'Frosted glass vessels, minimalist recyclable cartons, and purposeful silhouettes crafted to live calmly on your counter—not disappear into clutter.',
  },
]

export const ROUTINE_OPTIONS = {
  skinTypes: [
    { id: 'dry', label: 'Dry & Tight', desc: 'Craves cushion and lasting comfort' },
    { id: 'combination', label: 'Combination', desc: 'Balanced feel, occasional shine' },
    { id: 'normal', label: 'Balanced / Normal', desc: 'Maintaining everyday harmony' },
    { id: 'sensitive', label: 'Easily Reactive', desc: 'Prefers calm, fragrance-free care' },
  ],
  goals: [
    { id: 'daily', label: 'Calm Daily Foundation', desc: 'Simple, consistent barrier support' },
    { id: 'dullness', label: 'Radiance & Clarity', desc: 'Reviving tired, uneven-looking tone' },
    { id: 'dryness', label: 'Deep Hydration', desc: 'Soft, supple moisture layering' },
    { id: 'texture', label: 'Refined Texture', desc: 'Gentle evening polishing ritual' },
  ],
  pace: [
    { id: 'essential', label: 'Essential (3 Steps)', desc: 'Focused AM/PM simplicity' },
    { id: 'complete', label: 'Complete (4 Steps)', desc: 'Full layered editorial ritual' },
  ],
}

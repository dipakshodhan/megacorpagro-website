export const site = {
  name: 'Megacorp Agro',
  legalName: 'Megacorp Agro Products L.L.C.',
  url: 'https://megacorpagro.com',
  phone: '+971 4 232 6965',
  phoneHref: 'tel:+97142326965',
  // Set a WhatsApp number in international format without "+" (e.g. '9715XXXXXXXX') to show the WhatsApp button.
  whatsapp: '',
  email: 'info@megacorpagro.com',
  address: 'Office No. 207, Aladdin Container Company, Ras Al Khor, Dubai',
  poBox: '89786',
  mapEmbed:
    'https://maps.google.com/maps?q=58JW%2BP9M%20-%20Ras%20Al%20Khor%20-%20Dubai%20-%20United%20Arab%20Emirates&t=m&z=14&output=embed&iwloc=near',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=58JW%2BP9M+Ras+Al+Khor+Dubai',
  facebook: 'https://www.facebook.com/megacorpagro/',
  instagram: 'https://www.instagram.com/megacorpagro/',
};

export type Step = { title: string; text: string };
export type Product = {
  slug: string;
  name: string;
  image: string;
  imageAlt: string;
  tagline: string;
  summary: string; // card text used on home and products pages
  overview: string[]; // products page paragraphs
  intro: string[];
  benefitsTitle: string;
  benefits: string[];
  features: Step[];
  steps: Step[];
  closing?: string;
  specs: [string, string][];
};

export const products: Product[] = [
  {
    slug: 'solvika-peat-moss',
    name: 'Solvika Peat Moss',
    image: '/images/solvika-peat-moss.webp',
    imageAlt: 'A bale of Solvika Peat Moss in a greenhouse',
    tagline: 'Lithuanian sphagnum peat for growers, landscapers and soil producers.',
    summary:
      'Embrace the magic of Solvika Peat Moss, a globally recognized, versatile growing medium. Our peat moss, derived from slightly decomposed sphagnum mosses, brings life to your garden, whether it’s a small indoor setting or a vast outdoor landscape.',
    overview: [
      'Embrace the magic of Solvika Peat Moss, a globally recognized, versatile growing medium. Our peat moss, derived from slightly decomposed sphagnum mosses, brings life to your garden, whether it’s a small indoor setting or a vast outdoor landscape.',
      'As the authorized UAE distributors for Solvika Peat Moss from Lithuania, we cater to the needs of professional growers, landscape companies, farmers, and local soil producers. Available in bags of 50, 70, 200, 300, and 340 litres, Solvika Peat Moss is your reliable partner in nurturing a vibrant, thriving garden that mirrors the beauty of your dreams.',
    ],
    intro: [
      'Discover the secret to thriving plants with Solvika Peat Moss. Sourced from the purest bogs and swamps, our peat moss is a treasure trove of partially decomposed plant material, rich in essential nutrients. This organic wonder is your ultimate tool to create a nurturing environment for all types of plants, providing them with the care and nourishment they need to grow strong and healthy.',
    ],
    benefitsTitle: 'Benefits',
    benefits: [
      'Peat moss, a remarkable soil conditioner, is a must-have for anyone looking to breathe new life into their plants. Its moisture-retaining properties are unparalleled, ensuring your plants stay hydrated, even in dry spells. This high absorbency also means it is perfect for plants that crave a moist environment, while its porosity ensures vital air circulation for roots.',
      'The peat moss’s slightly acidic nature is especially beneficial for plants that favor such conditions, allowing them to flourish as never before. It’s a natural choice for growers who want more control over the nutrient levels in their soil, as it provides a stable growing environment without an excess of nutrients.',
    ],
    features: [
      { title: 'Moisture Retention', text: 'Solvika Peat Moss is highly absorbent, retaining a significant amount of water to prevent soil from drying out, ensuring the moisture stays around plant roots.' },
      { title: 'Aeration', text: 'Despite its moisture-retaining properties, Solvika Peat Moss is porous, allowing air to circulate around the roots of plants. Good aeration is essential for healthy root growth.' },
      { title: 'Nutrient Content', text: 'Solvika Peat Moss contains small amounts of essential plant nutrients and trace elements such as nitrogen, phosphorus, potassium, iron, manganese, and copper. It provides a stable and consistent growing environment without excess nutrients, allowing for more control over soil nutrient levels.' },
      { title: 'Improved Root Growth', text: 'The spongy texture of Solvika Peat Moss encourages root growth and its high water-holding capacity helps keep roots hydrated.' },
      { title: 'Sterility', text: 'Harvested from naturally pathogen and weed-free bogs, Solvika Peat Moss is a clean growing medium, less likely to spread disease or invasive species compared to alternatives.' },
      { title: 'Low pH Level', text: 'With a pH level of 3.5-4.5, Solvika Peat Moss is perfect for growing acid-loving plants such as blueberries and rhododendrons.' },
    ],
    steps: [
      { title: 'Choose the Right Type', text: 'Solvika offers a variety of peat moss, including Lithuanian White, Lithuanian Black, and a mix of 50% White + 50% Black. Each type is screened for quality and comes in different raw weights, allowing you to choose the best fit for your needs.' },
      { title: 'Apply the Peat Moss', text: 'Mix the Solvika Peat Moss into your garden soil or potting mix. The ratio of peat moss to soil will depend on the specific needs of your plants and the existing condition of your soil.' },
      { title: 'Water Thoroughly', text: 'After applying the peat moss, water your plants thoroughly. The peat moss will retain the water and release it slowly to your plants.' },
      { title: 'Monitor and Adjust', text: 'Monitor the health of your plants and adjust the amount of water and additional nutrients as needed. Remember, Solvika Peat Moss provides a consistent growing environment, allowing for more control over soil nutrient levels.' },
      { title: 'Repeat as Needed', text: 'Repeat the process as needed to maintain a healthy and nurturing environment for your plants.' },
    ],
    closing:
      'Experience the magic of Solvika Peat Moss and watch as your plants flourish in their new, nutrient-rich home. Bring the power of nature to your garden with Solvika Peat Moss!',
    specs: [
      ['Origin', 'Lithuania (authorized UAE distributor)'],
      ['Material', 'Slightly decomposed sphagnum moss'],
      ['Types', 'Lithuanian White, Lithuanian Black, 50% White + 50% Black'],
      ['pH', '3.5 – 4.5'],
      ['Pack sizes', '50, 70, 200, 300 and 340 litres'],
      ['For', 'Professional growers, landscape companies, farmers, soil producers'],
    ],
  },
  {
    slug: 'terreau-substrat',
    name: 'Terreau Substrat',
    image: '/images/terreau-substrat.webp',
    imageAlt: 'Terreau Substrat 50 L universal potting soil bag',
    tagline: 'Ready-to-use potting soil made with 100% organic sphagnum peat.',
    summary:
      'Give your plants the home they deserve with our Terreau Substrat. Composed of high-end raw materials, it provides the perfect aeration and moisture ratio for your plant’s root system. It’s not just soil—it’s a foundation for growth.',
    overview: [
      'Elevate your gardening experience with Terreau Substrat, a premium potting soil that brings the best out of every garden. Crafted with the finest 100% Organic Sphagnum Peat and refined through cutting-edge, automated processes, Terreau Substrat exceeds rigorous European Union quality standards, setting a new benchmark for potting mixes. It’s carefully balanced for pH, moisture, and nutrients, making it suitable for a wide range of plants, from delicate flowers to robust vegetables. Terreau Substrat is designed not just to meet the essential needs of your plants but to ensure they flourish, offering a lush, vibrant garden. Opt for Terreau Substrat for unmatched plant health and garden vitality.',
    ],
    intro: [
      'Elevate your gardening with Terreau Substrat, a top-tier potting soil that promises to transform any garden into a flourishing oasis. At its core, 100% Organic Sphagnum Peat, renowned for fostering healthy plant growth, is blended through sophisticated, fully automatic, computer-controlled processes. This ensures a product that surpasses the stringent European Union standards for quality.',
      'Terreau Substrat’s production guarantees a potting mix that is perfectly balanced for pH, moisture, and nutrients, catering to a broad spectrum of gardening needs. From flowers and herbs to vegetables, it creates an ideal environment for robust root development and vibrant plant growth.',
      'Choosing Terreau Substrat means investing in your garden’s future, ensuring your plants have the best foundation to thrive, bloom, and yield abundantly. Witness your garden transform with Terreau Substrat, where quality meets consistency for unparalleled gardening success.',
    ],
    benefitsTitle: '',
    benefits: [],
    features: [
      { title: 'High-Quality Composition', text: 'Made exclusively with 100% Organic Sphagnum Peat for superior quality.' },
      { title: 'Optimal Growth Environment', text: 'Ensures the right balance of water retention and drainage for healthy root development.' },
      { title: 'Versatile Applications', text: 'Ideal for a wide array of plants including flowers, vegetables, herbs, and more.' },
      { title: 'Pest and Weed-Free', text: 'Rigorously controlled to be free from pests and weeds, promoting safer growth.' },
      { title: 'EU Standard Compliance', text: 'Produced to meet stringent European Union standards for quality and safety.' },
      { title: 'Sustainable and Organic', text: 'Prioritizes plant health and environmental sustainability.' },
    ],
    steps: [
      { title: 'Fill Containers', text: 'Begin by filling your trays, pots, or containers with Terreau Substrat.' },
      { title: 'Planting', text: 'Depending on your gardening project, you can either sow seeds directly into the substrate, transplant seedlings, or repot existing plants into the filled containers.' },
      { title: 'Placement', text: 'After planting, place the containers in areas that meet the light requirements of your plants, whether they need full sun, partial shade, or full shade.' },
      { title: 'Watering', text: 'Water the plants regularly, adjusting the frequency and amount based on the specific needs of each plant.' },
      { title: 'Fertilizing', text: 'Terreau Substrat comes with starter fertilizer already added. Monitor plant growth and apply subsequent fertilization as required by the type of plants you are growing.' },
      { title: 'Monitoring', text: 'Keep an eye on the plants for any signs of over-watering or under-watering and adjust your care routine accordingly.' },
    ],
    specs: [
      ['Material', '100% organic sphagnum peat'],
      ['Fertilizer', 'Starter fertilizer added'],
      ['Standard', 'Meets European Union quality standards'],
      ['Pack size', '50 litres'],
      ['For', 'Seedlings, flowers, vegetables, herbs, fruit plants and trees'],
    ],
  },
  {
    slug: 'coco-peat',
    name: 'Coco Peat',
    image: '/images/coco-peat.webp',
    imageAlt: 'A compressed block of coco peat with loose coco peat beside it',
    tagline: 'Low EC, sieved and destoned coir pith from India.',
    summary:
      'From commercial gardens to cozy domestic greenhouses, our Coco Peat has found a place in every gardener’s heart. Coir pith, the main ingredient of Coco Peat, brings the essence of tropical coasts to your backyard, allowing your plants to bask in its rich nutrients.',
    overview: [
      'Step into a world of lush greenery with Coco Peat, a versatile growing medium that breathes life into your garden. From commercial landscapes and domestic gardens to greenhouses, Coco Peat has been transforming spaces into thriving green sanctuaries.',
      'Whether you’re nurturing vegetables, crafting a bonsai, or tending to garden plants, Coco Peat provides a nurturing environment for all. Imported from our manufacturing partner in India, we offer Coco Peat in 5kg blocks, 650gm briquettes, and slabs.',
      'Invite Coco Peat into your garden and witness your green dreams blossom into vibrant reality.',
    ],
    intro: [
      'Experience the difference with our premium Low EC Coco Peat. This high-quality substrate is sieved and destoned, providing the ultimate growing medium for your plants. The fibrous structure of Coco Peat allows for exceptional water retention, air circulation, and the ability to release water efficiently to your plant’s root system. Made from the pith found in coconut husks, our Coco Peat is eco-friendly, sustainable, and an excellent peat moss alternative.',
    ],
    benefitsTitle: 'Benefits',
    benefits: [
      'LOW EC Sieved and Destoned Coco Peat introduces a new level of care and nourishment to your gardening practices. The reduction in salt levels makes it an ideal choice for plants, gently nurturing them without the risk of salt damage. This coco peat, free from stones and other debris, provides a clean, unobstructed space for your plants to grow, ensuring they have the smooth start they need to thrive. The excellent water retention abilities of coco peat reduce the need for frequent watering, making your gardening more efficient, while its unique structure promotes improved aeration, leading to healthier roots and bountiful plants.',
    ],
    features: [
      { title: 'Low Electrical Conductivity', text: 'Treated to minimize salt levels, ensuring gentle care for your plants.' },
      { title: 'Sieved and Destoned', text: 'Free from stones and impurities, providing a clean, conducive environment for plant growth.' },
      { title: 'Excellent Water Retention', text: 'Holds water effectively, reducing the need for constant watering.' },
      { title: 'Improved Aeration', text: 'Enhances airflow, promoting healthier roots and vibrant plants.' },
    ],
    steps: [
      { title: 'Hydrate', text: 'Begin by soaking your LOW EC Coco Peat block in water. As it absorbs, the block will expand.' },
      { title: 'Fluff', text: 'Once fully expanded, stir the coco peat to loosen its structure, creating a soft, airy growing medium.' },
      { title: 'Plant', text: 'Use the prepared coco peat to fill your pots or garden beds, planting your seeds or seedlings as needed.' },
      { title: 'Maintain', text: 'Water your plants as necessary, remembering that coco peat retains water effectively so overwatering can be avoided. Sit back and enjoy the growth of your beautiful, healthy plants!' },
    ],
    closing:
      'Experience the joy of gardening with our LOW EC Sieved and Destoned Coco Peat, your partner in creating a garden that radiates life and beauty.',
    specs: [
      ['Origin', 'India (manufacturing partner)'],
      ['Material', 'Coir pith from coconut husks'],
      ['Grade', 'Low EC, sieved and destoned'],
      ['Formats', '5 kg blocks, 650 g briquettes, slabs'],
      ['For', 'Commercial landscapes, greenhouses, vegetables, bonsai, garden plants'],
    ],
  },
];

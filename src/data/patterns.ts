export interface PatternItem {
  id: string
  title: string
  description: string
  image: string
  productImages?: string[]
  tags: string[]
  spoonflowerUrl: string
}

const BASE = 'https://midnightdesign.studio/wp-content/uploads'
const SF = 'https://www.spoonflower.com/profiles/midnight_design_studio'

export const latestAdditions: PatternItem[] = [
  {
    id: 'kaede-red',
    title: 'Kaede Red',
    description: 'Japanese maple leaves rendered in rich crimson through paper-cutout technique. Available on fabric, table runner, pillow and placemat.',
    image: `${BASE}/2023/12/kaedered-3.jpg`,
    productImages: [
      `${BASE}/2023/12/kaede-table.png`,
      `${BASE}/2023/12/kaede-pillow.png`,
      `${BASE}/2023/12/kaede-placemat.png`,
    ],
    tags: ['fabric', 'table runner', 'pillow', 'placemat'],
    spoonflowerUrl: SF,
  },
  {
    id: 'fallen-leaves',
    title: 'Fallen Leaves',
    description: 'Scattered autumn leaves drawn from observation, captured in warm earth tones. Ideal for wallpaper and bedding.',
    image: `${BASE}/2023/12/leaf-cut-outs-two-way-02-1.png`,
    productImages: [
      `${BASE}/2023/12/fallen-leaves-wallpaper.png`,
      `${BASE}/2023/12/fallen-leaves-bedding.png`,
      `${BASE}/2023/12/fallen-leaves-wallpaper2.png`,
    ],
    tags: ['wallpaper', 'bedding'],
    spoonflowerUrl: SF,
  },
  {
    id: 'gingko',
    title: 'Gingko',
    description: 'Delicate ginkgo leaves in a repeating botanical arrangement. From fabric shoes to tees — the pattern carries quietly.',
    image: `${BASE}/2023/12/gingko-01-2.png`,
    productImages: [
      `${BASE}/2023/12/ginko-uses-3.jpg`,
      `${BASE}/2023/12/ginkgo-shoes-1.jpg`,
      `${BASE}/2023/12/gingko-t-shirt-back.jpg`,
    ],
    tags: ['shoes', 't-shirt', 'accessories'],
    spoonflowerUrl: SF,
  },
  {
    id: 'raindrop-flowers',
    title: 'Raindrop Flowers',
    description: 'Abstract floral forms from the Pantone Ultra-Steady Palette. A quiet riot of shape and color in duvet, pillow, and throw.',
    image: `${BASE}/2023/12/raindrop-flowers-pantone-ultra-steady-1.png`,
    productImages: [
      `${BASE}/2023/12/rain-flower-duvet.png`,
      `${BASE}/2023/12/rain-flower-pillow.png`,
      `${BASE}/2023/12/rain-flower-blanket.png`,
    ],
    tags: ['duvet cover', 'pillow', 'throw blanket'],
    spoonflowerUrl: SF,
  },
  {
    id: 'pilea-green',
    title: 'Pilea Green',
    description: 'Lush pilea plants in vibrant botanical green. Wallpaper, bed sheets, and tablecloth — a room full of life.',
    image: `${BASE}/2023/12/pileagreen-2.jpg`,
    productImages: [
      `${BASE}/2023/12/pilea-wallpaper.png`,
      `${BASE}/2023/12/pilea-bedsheets.png`,
      `${BASE}/2023/12/pilea-table-cover.png`,
    ],
    tags: ['wallpaper', 'bed sheets', 'tablecloth'],
    spoonflowerUrl: SF,
  },
]

export const morePatterns: Omit<PatternItem, 'productImages'>[] = [
  {
    id: 'salad-bowl-greens',
    title: 'Salad Bowl Greens',
    description: 'Fresh botanical greens.',
    image: `${BASE}/2023/12/salad-bowl-greens-1.jpg`,
    tags: ['botanical', 'green'],
    spoonflowerUrl: SF,
  },
  {
    id: 'salad-bowl-fall',
    title: 'Salad Bowl Fall',
    description: 'Autumn botanical collection.',
    image: `${BASE}/2023/12/salad-bowl-fall.jpg`,
    tags: ['botanical', 'autumn'],
    spoonflowerUrl: SF,
  },
  {
    id: 'lemon-yellow',
    title: 'Lemon Yellow',
    description: 'Bright citrus in sunny yellow.',
    image: `${BASE}/2023/12/lemon-yellow-for-web.jpg`,
    tags: ['citrus', 'yellow'],
    spoonflowerUrl: SF,
  },
  {
    id: 'lemon-viva-magenta',
    title: 'Lemon Viva Magenta',
    description: 'Lemon in Pantone Viva Magenta.',
    image: `${BASE}/2023/12/lemon-vivamagenta-for-web.jpg`,
    tags: ['citrus', 'magenta'],
    spoonflowerUrl: SF,
  },
  {
    id: 'philodendron-day',
    title: 'Philodendron by Day',
    description: 'Tropical philodendron, daylight palette.',
    image: `${BASE}/2023/12/pt-greenbyday.jpg`,
    tags: ['tropical', 'botanical'],
    spoonflowerUrl: SF,
  },
  {
    id: 'philodendron-night',
    title: 'Philodendron by Night',
    description: 'Tropical philodendron, midnight navy.',
    image: `${BASE}/2023/12/pt-greenbynight.jpg`,
    tags: ['tropical', 'navy'],
    spoonflowerUrl: SF,
  },
  {
    id: 'tree-yellow',
    title: 'Tree Pattern Yellow',
    description: 'Minimalist tree silhouettes, golden.',
    image: `${BASE}/2023/12/tree-yellow-forweb.png`,
    tags: ['tree', 'yellow'],
    spoonflowerUrl: SF,
  },
  {
    id: 'tree-gray',
    title: 'Tree Pattern Gray',
    description: 'Minimalist tree silhouettes, cool gray.',
    image: `${BASE}/2023/12/treepatterngray.jpg`,
    tags: ['tree', 'gray'],
    spoonflowerUrl: SF,
  },
  {
    id: 'senecio',
    title: 'Senecio Herreianus',
    description: 'String-of-pearls succulent.',
    image: `${BASE}/2023/12/senecio_herreianus-1.jpg`,
    tags: ['succulent', 'botanical'],
    spoonflowerUrl: SF,
  },
  {
    id: 'tree-philodendron-pink',
    title: 'Tree Philodendron Pink',
    description: 'Dramatic tropical plant, pink palette.',
    image: `${BASE}/2023/01/tree_philodendron_pink_forweb.png`,
    tags: ['tropical', 'pink'],
    spoonflowerUrl: SF,
  },
  {
    id: 'tree-philodendron-green',
    title: 'Tree Philodendron Green',
    description: 'Dramatic tropical plant, fresh green.',
    image: `${BASE}/2023/01/tree_philodendron_green_forweb.png`,
    tags: ['tropical', 'green'],
    spoonflowerUrl: SF,
  },
  {
    id: 'senecio-blue',
    title: 'Senecio Blue',
    description: 'String-of-pearls, cool blue.',
    image: `${BASE}/2023/01/senecio_herreianus_blue-01.jpg`,
    tags: ['succulent', 'blue'],
    spoonflowerUrl: SF,
  },
  {
    id: 'senecio-navy',
    title: 'Senecio Navy',
    description: 'String-of-pearls, midnight navy.',
    image: `${BASE}/2023/12/senecio_herreianus_navyblue.jpg`,
    tags: ['succulent', 'navy'],
    spoonflowerUrl: SF,
  },
  {
    id: 'birkin-pink',
    title: 'Philodendron Birkin Pink',
    description: 'Variegated philodendron, pink.',
    image: `${BASE}/2023/12/philodendron-birkin-pink-coordinate2-01-1.jpg`,
    tags: ['tropical', 'pink'],
    spoonflowerUrl: SF,
  },
  {
    id: 'birkin-green',
    title: 'Philodendron Birkin Green',
    description: 'Variegated philodendron, botanical green.',
    image: `${BASE}/2023/01/philodendron-birkin-green-back-1.jpg`,
    tags: ['tropical', 'green'],
    spoonflowerUrl: SF,
  },
  {
    id: 'falcon',
    title: 'Falcon',
    description: 'Majestic falcon silhouette pattern.',
    image: `${BASE}/2023/12/falcon-with-background-01-4.jpg`,
    tags: ['bird', 'neutral'],
    spoonflowerUrl: SF,
  },
  {
    id: 'reindeer-red',
    title: 'Reindeer Red',
    description: 'Festive reindeer in deep Christmas red.',
    image: `${BASE}/2023/12/reindeer_redd_forweb.png`,
    tags: ['christmas', 'red'],
    spoonflowerUrl: SF,
  },
]

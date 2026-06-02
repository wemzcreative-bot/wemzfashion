import { Product, UGCPost } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Architectural Tee',
    category: 'Apparel',
    price: 85,
    color: 'Oversized / Black',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcKM9-PSAKLXbxUei9lSmjjfRuZcBDdQGN8s3KMxq_DIvNnyOsVTleIO4FNc0nIVjmcoEUz4FFNOVEhdsd9omRLpp0qOdeki76VO18dPQw6MH_Msy4HUEmE2YZ3ILskS-mzZ1i4JH3c2e3zAAAoupBIhUONfFSt7HUJl5dp_QsH1nCqpJDuaz1hta38CEN_t9MqQkkGO9V7jHz_3-cksKO1qXRlwuBFatHHVMrNoKNKiGF4IRukHzIsZq7thg4dSEmqoJTTqa1ss4',
    description: 'Crafted from ultra-heavyweight 280GSM organic cotton. Designed with a structured, architectural oversized silhouette, dropping shoulders, and robust crewneck ribbing. Features subtle tonal branded embroidery at the chest.',
    sizes: ['S', 'M', 'L', 'XL'],
    specs: [
      '100% Organic Cotton',
      'Heavyweight 280GSM fabric',
      'Tonal chest embroidery',
      'Ribbed collar detail',
      'Made in Portugal'
    ],
    tag: 'New Drop'
  },
  {
    id: 'prod-2',
    name: 'Articulated Jogger',
    category: 'Apparel',
    price: 210,
    color: 'Technical / Obsidian',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiGzS6br0pI7VHd2ZZarXUNEl0297w6GU3_v5YyWefbtwJhTrdg4YQqglD28-ycwc8Y42eLfLbA6-BN_XLbHF2BdaSG-ocPb9Vu3DD1MbtVYzGUw8n0K0qzp3uGFIM30NpJelAgODHsUv_PUBoReEHydgr1rahsRC3v7PzylZwW5rkCs7GuNMeMjiffGpDADjjK9BeJag-6_gXReraN4iwp-rvIH_-ZWNiOWYQsXk7wNJeIN9qN57HU2Dkz6jcaWUERkzz0WI3Ebc',
    description: 'Ergonomically engineered double-weave technical lounge pants featuring cargo pocketing, high-density metal zipper details, elastic drawcord waist with hardware elements, and articulated panelling along the knees for multi-dimensional movement.',
    sizes: ['S', 'M', 'L', 'XL'],
    specs: [
      'Nylon-Spandex Performance Blend',
      'Water-repellent finish (DWR)',
      'Metal-tipped hardware drawcords',
      'Articulated knee stitchwork',
      'Secure zip utility cargo pockets'
    ]
  },
  {
    id: 'prod-3',
    name: 'Velocity Hi-Top',
    category: 'Footwear',
    price: 450,
    color: 'Mixed Mesh / Mono',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3NxRF0t3Q0QxjzUP8M-jcHcbuyefRrEhCcMnWglD5HsDQVnBcETppXz0Ig3Ki3IOwOKIU9JHo4KfmRFKYY73MLBWkANKsYd54shqn2mvoswqzlj2fkPEAlMWLFN8_2LXDvNXQMoIlOe_2aSdw6wkOVJ-NpkJdUHpwGLaWXwbVJqis0y1VWntwGKP88hYslBquN3xyeB5hMcjx_0bLy1Qrhx9REDAAtBRqEezYuJMLlLF8YK-HgvUkzPzJnnFlozYvhVRhF391LzU',
    description: 'A masterpiece of athletic luxury. The Velocity Hi-Top fuses pebbled Italian calfskin, high-durability memory mesh lining, raw suede overlays, and custom engineered vulcanized outsole treads. Built for both architectural presentation and long-traverse urban navigation.',
    sizes: ['8', '9', '10', '11', '12'],
    specs: [
      'Italian Calfskin & Suede',
      'Custom vulcanized textured tread',
      'Removable memory foam footbed',
      'Padded ankle collar structure',
      'Industrial flat woven cotton laces'
    ]
  },
  {
    id: 'prod-4',
    name: 'Heavyweight Parka',
    category: 'Apparel',
    price: 180,
    color: 'Fleece / Deep Green',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAilvE1QaIdOBj0MtoKXt3GVVK0Ccg7S862_w9n0RxQfbLutbLAeyCIze40FVu5ZvaASmnq9XMvo7FUNVxHT4mcsyKOcPrVUmHLqyFes69K7EDKDVjyh7nOx7Nl0YJCfpObiOyZlbYeHHl03qlxwJZnzdNnXmy0Urhe3pqL6IIYbUtWRksaElrxgsNzun1KEooFV-07cb9twUQZ3v1DQaooxw9pkKuIt38N0v7JA_8puPRi4eshiuGcVycN7aeV9smSFPFGI',
    description: 'Our ultimate technical outer layer. Designed with a structural rigid storm hood, micro-fleece thermo lining, and heavy-gauge double front zippers. Reinforced drop-shoulders and a water-resistant finish ensure perfect coverage in harsh urban winter conditions.',
    sizes: ['S', 'M', 'L', 'XL'],
    specs: [
      'Waterproof coated outer shell',
      'Thick thermo micro-fleece base lining',
      'Heavy-duty dual brass zippers',
      'Adjustable storm hood locks',
      'Concealed security breast pocket'
    ],
    tag: 'Limited Edition'
  },
  // Extra products from the hotlinks
  {
    id: 'prod-5',
    name: 'Grit Runner Footwear',
    category: 'Footwear',
    price: 320,
    color: 'Tech / Charcoal Black',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-kFR5ssiwojQ2LtMct1Sy2jRVy4rGN9vdmZ1QRwuJyxbXWxhV8frWVIJ6od5SqNyNzDbUzdDFydbFG5mZFLyqJQA3HLYg6j0dqYZ5SytQtfNxaWP3IEByP4fdT4mNuxHPP4UcabOsw-2X6hLDAjCGlW4P7J19I9QazrkkAdOlGl3Kt2XRoXC5fwg8el0_qVodRg-nPON5mgOJHahPh8oCPIKV26pTa__JrIvHw2mbWItJXsLF7uZeImW61DyG_RXaq6nFegQKaOQ',
    description: 'The definitive silhouette for modern streetwear culture. Styled from vulcanized running molds with a high-grip rugged traction system, deep texture layers of mesh, and reinforced polymer straps across the high-wear anchor points.',
    sizes: ['8', '9', '10', '11', '12'],
    specs: [
      'High-Traction Vulcanized Sole',
      'Multi-layer industrial mesh panels',
      'Subtle metallic silver lace details',
      'Extremely lightweight structural core',
      'Unisex architectural design'
    ],
    tag: 'New Drop'
  },
  {
    id: 'prod-6',
    name: 'Retweet Graphic Tee',
    category: 'Apparel',
    price: 95,
    color: 'Heavy Cotton / Charcoal',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFIt2GlCMw0W0fGP7rsr5XclHD3VEYyC4QA-Fm6yKi7xIP0tLOi9jEMRiS48_cKFoNdNsituTIv02w3LFXEcJ2fMuPJeFQJbbWK3XcYDFUyeLj8V3eB7y0pKCZK9Ppr_rUqi-s7n5kCPiq7jWS74qMNlNizhcLqEhvA22Uenz6nvVB-6ouG8r_ODw1CN147ngX-NelVTQPFtTIQQsLVGwpi9ZMZWCo0IUnCe4rjaymvnFf9yE0Th-nDVTsu4WV5TW5oUYSE1fgduU',
    description: 'Statement heavyweight t-shirt featuring bold premium typography across the back and clean signature front details. An absolute essential for casual brutalist styling.',
    sizes: ['S', 'M', 'L', 'XL'],
    specs: [
      '100% Combed Slub Cotton',
      'Premium 300GSM structural knit',
      'High-density silk screen lettering',
      'Faded oil-wash charcoal hue',
      'Slightly boxy cropped style'
    ]
  },
  {
    id: 'prod-7',
    name: 'WEMZ Knit Beanie',
    category: 'Accessories',
    price: 65,
    color: 'Heavy Ribbed Charcoal',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7K8QmIMi_3cdrmtLwZ0qwQbFhMk0A9RDOQN62pjzw7mm1yRvHmDHFV0Qqme8oHLV4vEwzn6V3ih3yEdaTJmrUO9uMsDJ-ZMowx7W06QQAoFySuqC8V7PQaUR9oz8RcdNmmzbidCZxqjq4wyQx7WkqtHy4UGwLdZ40A0fT4_ClZWEsswL-4kHdqn3F7uIHMBQsVXckVyppZu3-B34nYWZBQJQLr8F1O-w-ARxIMvOpl6GsVwTvwpqfdUzXpMtPIhagwvKbS2j5DPw',
    description: 'A dense luxury ribbed merino wool knit beanie providing comfort and sophisticated insulation. Structured cuff details allow high-crest aesthetic adjustment.',
    sizes: ['O/S'],
    specs: [
      '100% Fine Merino Wool',
      'Heavy 4-ply structural ribbing',
      'Woven brand signature inside label',
      'Slightly tall silhouette profile',
      'Dry clean only'
    ],
    tag: 'Limited Edition'
  }
];

export const INITIAL_UGC: UGCPost[] = [
  {
    id: 'ugc-1',
    username: '@marcus.ldn',
    location: 'London, UK',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlGbRFWUDUShWzWn0Z_JYJpvi01GvHKcYQ8gtBAnxK1LVaCLIiRVCKAS-Yqb69Lx60aC6jwihxZkqnLmQKx8LlwaZarAHcJtUsoJP8sFhLnVmBLtac1bPw-CBpL43pedhq9juDAp19BYAZPgwwmMQRFAc65uL6XYZXLP7DBoQSipxuzSiWZdrUTzrRcJDYuSvVt5ObnrzUK5nsY5BSoQg0WjoL7vooUnURzdTI3xWxE8KiJ-sO5fQ81XtP1xGmP6z48FYvnCrHa1A',
    likes: 342
  },
  {
    id: 'ugc-2',
    username: '@sara_tky',
    location: 'Shibuya, Tokyo',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3vDn8_l46U6462yzCPSxGD45kiBpSE57tvw_M9q1WS0DYaLT6BvDlX89OC9AidcZaftrAxAoVaXX-n7JJ-0BtH6YyIrxdTMzT2zCeUK3lPxQ2pifcJQmr8jNvQScLhgRLHbo-UMGlaNO2IPMVqnphmwMBKUFl2TcWVax5skwO5gOnSnLi0U6BBURha_U9RxZjR3Xtfv5oP71RbMFziZrfgHPTIMgJAokjJfi8EctreMU0RyRe1cbEmJFXKWoQueO_c6MrmyjQXCA',
    likes: 512
  },
  {
    id: 'ugc-3',
    username: '@ken_berlin',
    location: 'Mitte, Berlin',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuSZaqbJqfuCxgf6Vy0p9Vq9a4FpJ-6bfJeucUlpmgwNgAVsYxF-tdqyh8Z9Rf1o-JtOaZtMICaU3mPaRJN1BOss8wkr_xSjgrL6sNnQ5c6cXNsT3eS1JUhMw_vl0_94GX1i51wnOhICbHMteYTx6a7TQsBOFocC2fmM9rZO2F19Ynse0VgTRu9Oz08ru2XOYgH8gwbn24nxyzmW_gRAxjyQin38KULXS56EvmidwaUlYaN6VK3AGN5fJkcdl8DutD-xSqO-iIBq0',
    likes: 219
  },
  {
    id: 'ugc-4',
    username: '@lucas_nyc',
    location: 'Brooklyn, NY',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB31_GmMMimfid3AXsuUyqfQ8PDKTI-MY9p9rNEAeyfbyVKR4wLqbNVnbHySBPLLN14WsmGFy7p-PPzNrzcmhvouV3SOxwJYJIH8jzEiYwqBF0p5mwhaLHNhhHlDeYeqnu8VkEjjIyA2LWXtasLPUH42Q1S82J-KKOABEkGWO6FJOWri6KCA10030nODVZ0T8eR33dpNu8AnKru3atIUTWEr8Fmr0XLDF-6uTry_qi4HSReS2xCHzzY2DM0vF3Up9zNbEAbTOyG6lI',
    likes: 450
  },
  {
    id: 'ugc-5',
    username: '@chloe.parisian',
    location: 'Le Marais, Paris',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlTHDTTTddFeg14X8TFENOLna688D44IAJuFaOV-UQA5IXwA-qj0B9gKsJIeyARG2tAhiU02_hvoCGDYYr94TVX4g3js-ctLG5prRAZ9u-1tiUoi2tTE_TSbK8gNcxSlODln_Lt3dwyKeqjafolHL6FO0x6PcvuzThr98vZF8VBbLG_HSOaD1i5ca2LiXvDGNCeNsc7mVyJFHDeLuNw1OWCPiHt_KC06bK3JeKmpG9E-5YZ3Jh_2YFwA0bfynYqtmoZ4IDaJ0pbik',
    likes: 388
  }
];

export const LOOKBOOK_IMAGES = [
  {
    id: 'look-1',
    title: 'Brutalist Ascendancy',
    concept: 'Exploration of stark concrete structures against human fluid dynamics.',
    location: 'National Theatre, London',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_-tPkBTlA2CG3h9mo5XXzEOVXDzjUsTLXqMB95Eyisumeq3TkE9h3CikQZb2KqZayUu3GX78bHVeU2Y8BCHmmS69KTckR7yRHQoRNPrbtdeNMjPfYg1X0rCTu6QqdO7SvfY7sVMqslFDlnzV9eDq4G6reISQqXXBPx-4DLj9V6BcmSKW6j71m5foP-t_sdfBmnjWiH3wL6MuEEK4Bz1Sp5BEHlU_75jtgSuVi-I-IZskEjNOiucfFUXAMjJxUxoH-bZ42tqmT2oM'
  },
  {
    id: 'look-2',
    title: 'Nocturnal Monolith',
    concept: 'Captured under the heavy shadows of raw steel scaffolding and architectural frames.',
    location: 'Shinjuku Alleyways, Tokyo',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD41XHO0YEt_H6dezA5B1Erc5Dc0c2ng2qoKT1qVmlBVf7Ft3PD4tJTncabhq-1ZY6juuUbzVNDN3mxI-Zm_GsxiS4RfVz7EJ_9QE3_B6KkkMF2Y27tqzm3kySxjQtOr8GifScdRnevkk6hCtzDfI0q-Dpp35_JjL8Y-EYzGsAxORannSfinbso8_lVclY-bHnVvtXW2Q29tUkiDfF7N_1_TyquzVYaQiNDAMr2Fd3ZADoLmquFMi43ESaIp6_LoFhhr0bhWek7kj0'
  },
  {
    id: 'look-3',
    title: 'Manifesto Shadow',
    concept: 'High contrast studio alignments representing the pure architectural lines of apparel.',
    location: 'WEMZ Warehouse, London',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDszaqXexNIqTFgMM93v1dps0WJ_4LtZMDWmFyh6uoi-PZIyuPkMMsmN53V6aSmhW1njaneVO00FsuQjGwvbm6RTj0Z018SoldLXsh0_fP4NFYP1-Pc7RIj0bTrjuZMv_xhj6Ec6PJk5G4CmBz4_3iXqEAknC2CPcHD9bUorL7vnafKfHe5JGHbUbGBDsjTKeZUnGouBldjl350it1Z-MI223IGPNanfEB_I-uv3g7Sdmr8IJHeOTiyCx_1TkU68cTf9vCjAdIiRcc'
  },
  {
    id: 'look-4',
    title: 'The Outerspace Coat',
    concept: 'Draping structures combining high thermal capability with absolute geometric minimalism.',
    location: 'Barbican Estate, London',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6HJBkvMgOd8b3tAzquKLuf7LocLIWn5mKjs_4R6f7AmqQu0XgVvviIKV1lU-SKm8U-lHpRWfEoenJkDLZGrss1WSOsXsoqK5YQ6uRjxKbYxTZyOpsJTNYx8uxCMavtJkqJsgZ3ewOSlTQMUrwOov297r-6ueYOtTLmip1yqsjk7fLXyS8GSBJnsDVa_rHpggSMwlXC0-030mHbf9AVXPuqt6CWi4Fc__9EoaQ9XmnxlEt97wlIpKl1HtkNiuUhxmuAG-UwUs3dQM'
  }
];

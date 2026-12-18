const core = [
  { key: "lifeActivation", price: 0 }, // Included in Empower Thyself.
  { key: "negativeEnergyRemoval", price: 3669 },
  { key: "emotionalCordCutting", price: 3669 },
  { key: "fullSpiritActivation", price: 8500 },
  { key: "empowerThyself", price: 36500 },
] as const

const packages = [
  { key: "awaken", slug: "awaken-package", items: core },
  {
    key: "alchemy",
    slug: "alchemy-package",
    items: [
      ...core,
      { key: "isisHealing", price: 6150 },
      { key: "sacredGeometryI", price: 4200 },
      { key: "astralTravel", price: 4200 },
    ],
  },
  { key: "transformation", slug: "transformation-package", items: [...core, { key: "auricRegion", price: 85500 }] },
] as const

export const PACKAGE_PRICING = packages.map(({ key, slug, items }) => {
  const total = items.reduce((sum, item) => sum + item.price, 0)
  const price = Math.ceil((total * 0.9) / 100) * 100
  return { key, slug, items, total, price, savings: total - price }
})

export const CRYSTAL_HEALING_PACKAGE = { key: "crystal", slug: "crystal-healing-package", price: 4444 } as const

export const HEALING_PACKAGE_PRICING = [
  { key: "activation", slug: "activation-path-package", price: 13500 },
  { key: "emotional", slug: "emotional-healing-package", price: 13200 },
  { key: "clearing", slug: "clearing-package", price: 12100 },
  { key: "vitality", slug: "vitality-package", price: 12000 },
  CRYSTAL_HEALING_PACKAGE,
] as const

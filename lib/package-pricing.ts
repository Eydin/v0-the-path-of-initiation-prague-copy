const core = [
  { key: "lifeActivation", price: 0 }, // Included in Empower Thyself.
  { key: "negativeEnergyRemoval", price: 3669 },
  { key: "emotionalCordCutting", price: 3669 },
  { key: "fullSpiritActivation", price: 8500 },
  { key: "empowerThyself", price: 36500 },
] as const

const packages = [
  { key: "awaken", items: core },
  {
    key: "alchemy",
    items: [
      ...core,
      { key: "isisHealing", price: 6150 },
      { key: "sacredGeometryI", price: 4200 },
      { key: "astralTravel", price: 4200 },
    ],
  },
  { key: "transformation", items: [...core, { key: "auricRegion", price: 85500 }] },
] as const

export const PACKAGE_PRICING = packages.map(({ key, items }) => {
  const total = items.reduce((sum, item) => sum + item.price, 0)
  const price = Math.ceil((total * 0.9) / 100) * 100
  return { key, items, total, price, savings: total - price }
})

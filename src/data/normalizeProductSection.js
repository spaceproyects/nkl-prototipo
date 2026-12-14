const normalize = (value) =>
  String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase()

const WOMEN_SECTIONS = new Map([
  ["gym", "Gym"],
  ["leggins", "Gym"],
  ["leggings", "Gym"],
  ["conjuntos", "Gym"],
  ["jean", "Jeans y Pantalones"],
  ["jeans", "Jeans y Pantalones"],
  ["pantalon", "Jeans y Pantalones"],
  ["pantalones", "Jeans y Pantalones"],
  ["falda", "Faldas"],
  ["faldas", "Faldas"],
  ["blusa", "Blusas y Camisas"],
  ["blusas", "Blusas y Camisas"],
  ["camisa", "Blusas y Camisas"],
  ["camisas", "Blusas y Camisas"],
  ["blusas y camisa", "Blusas y Camisas"],
  ["blusas y camisas", "Blusas y Camisas"],
])

const MEN_SECTIONS = new Map([
  ["pantaloneta", "Deportivo"],
  ["pantalonetas", "Deportivo"],
  ["deportivo", "Deportivo"],
  ["jersey", "Deportivo"],
  ["jerseys", "Deportivo"],
  ["camisa", "Camisas y Camisetas"],
  ["camisas", "Camisas y Camisetas"],
  ["camiseta", "Camisas y Camisetas"],
  ["camisetas", "Camisas y Camisetas"],
  ["camisas y camisetas", "Camisas y Camisetas"],
  ["jean", "Jeans"],
  ["jeans", "Jeans"],
])

export function normalizeProductSection(category, subcategory) {
  const sections = normalize(category) === "mujer"
    ? WOMEN_SECTIONS
    : normalize(category) === "hombre"
      ? MEN_SECTIONS
      : null

  return sections?.get(normalize(subcategory)) ?? subcategory
}

export const restaurant = {
  phone: "263782635830",
  phoneLabel: "+263 78 263 5830",
  address: "10 East Road, Belgravia, Harare",
  directions: "https://www.google.com/maps/dir/?api=1&destination=Mojo%27s+Restaurant+10+East+Road+Harare+Zimbabwe&destination_place_id=ChIJ3yLQUQylMRkRFrET5sj7874",
  timezone: "Africa/Harare",
  openingHour: 10,
  closingHour: 20,
};

export const photos = [
  { src: "picanha", alt: "Picanha roasting over an open flame" },
  { src: "chef", alt: "A chef tending the barbecue in the garden" },
  { src: "caipirinha", alt: "An iced caipirinha with fresh lime and mint" },
  { src: "garden", alt: "A group of friends sharing a rodízio lunch outdoors" },
];

export type Category = "rodizio" | "grill" | "drinks";
export type Dish = { name: string; image: string; category: Category };
export const featured: Dish[] = [
  { name: "Full Rodízio", image: "rodizio", category: "rodizio" },
  { name: "Mixed Grill", image: "skewers", category: "grill" },
  { name: "Grilled Hake", image: "hake", category: "grill" },
];

type Section = {
  id: Category;
  title: string;
  image: string;
  items: { name: string; price?: number; description: string }[];
};

export const menu: Section[] = [
  {
    id: "rodizio", title: "Rodízio", image: "rodizio",
    items: [
      { name: "Full Rodízio", price: 38, description: "A starter platter, then all the flame-grilled meat you like, with rice, potatoes and salad." },
      { name: "Mini Rodízio", price: 30, description: "A starter platter and one round of every meat, with rice, potatoes and salad." },
      { name: "Executive Meal", price: 22, description: "Pick two meats from the grill, served with rice, potatoes and salad." },
      { name: "Quick Meal", price: 17, description: "Your choice of one grilled meat with rice, potatoes and salad." },
    ],
  },
  {
    id: "grill", title: "Grill & Fish", image: "skewers",
    items: [
      { name: "Mixed Grill", price: 25, description: "Beef kebab, kofta and a quarter chicken with seasoned rice and pita bread." },
      { name: "Grilled Hake", price: 25, description: "Hake in lemon butter, served with rice, potatoes and a mixed salad." },
    ],
  },
  {
    id: "drinks", title: "Drinks", image: "caipirinha",
    items: [
      { name: "Brazilian classics", description: "Caipirinha, caipiroska and caipirissima." },
      { name: "Cocktails", description: "Mojito, daiquiri, margarita and piña colada." },
      { name: "Alcohol-free", description: "Fruit punch, tropical fusion and rock shandy." },
    ],
  },
];

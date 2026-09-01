export interface Product {
  id: string;
  name: string;
  category: string;
  spec: string;
  origin: string;
  packing: string;
  img: string;
  images?: string[];
}

export const categories = [
  "All Categories",
  "Agriculture & Food",
  "Seafood",
  "Handicrafts & Home Décor",
  "Coconut & Coir Products",
  "Textiles & Garments"
];

export const products: Product[] = [
  // Agriculture & Food
  {
    id: "basmati-rice",
    name: "Premium Basmati Rice",
    category: "Agriculture & Food",
    spec: "Traditional Long Grain, Aged 2 Years, moisture < 12%",
    origin: "Haryana/Punjab, India",
    packing: "10kg, 20kg, 50kg Non-Woven/PP Bags",
    img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600&auto=format&fit=crop"
    ]
  },
  {
    id: "wheat-sharbati",
    name: "Indian Sharbati Wheat",
    category: "Agriculture & Food",
    spec: "High gluten, golden grain, moisture < 12%",
    origin: "Madhya Pradesh, India",
    packing: "50kg Jute/PP Bags",
    img: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1501430654243-c934cec2e1c0?q=80&w=600&auto=format&fit=crop"
    ]
  },
  {
    id: "red-onions",
    name: "Fresh Red Onions",
    category: "Agriculture & Food",
    spec: "Size: 45mm - 55mm+, well-cured, sound quality",
    origin: "Maharashtra, India",
    packing: "10kg, 20kg, 25kg Mesh Bags",
    img: "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1508747703725-719777637510?q=80&w=600&auto=format&fit=crop"
    ]
  },
  {
    id: "spices-turmeric",
    name: "Indian Spices (Turmeric & Chilli)",
    category: "Agriculture & Food",
    spec: "High curcumin index, double polished, premium grade",
    origin: "Andhra Pradesh/Kerala, India",
    packing: "25kg, 50kg Multi-layer Paper/PP Bags",
    img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?q=80&w=600&auto=format&fit=crop"
    ]
  },
  
  // Seafood
  {
    id: "tiger-shrimp",
    name: "Frozen Black Tiger Shrimp",
    category: "Seafood",
    spec: "Headless Shell-On (HLSO) / Easy Peel, IQF Frozen",
    origin: "Coastal West Bengal/Andhra, India",
    packing: "10 x 1kg blocks / Master Carton",
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "ribbon-fish",
    name: "Frozen Ribbon Fish",
    category: "Seafood",
    spec: "Whole Round, Block Frozen, Size: 300g - 500g+",
    origin: "Gujarat Coast, India",
    packing: "10kg Block / Master Carton",
    img: "https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "squid-tubes",
    name: "Frozen Squid Tubes",
    category: "Seafood",
    spec: "First class cleaned, skinless, chemical-free, IQF",
    origin: "Indian Ocean",
    packing: "10 x 1kg bags / Master Carton",
    img: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=600&auto=format&fit=crop"
  },

  // Handicrafts
  {
    id: "wooden-handicrafts",
    name: "Artisanal Wooden Handicrafts",
    category: "Handicrafts & Home Décor",
    spec: "Hand-carved premium rosewood, teak and mango wood items",
    origin: "Uttar Pradesh/Rajasthan, India",
    packing: "Export-grade corrugated cartons with bubble wrap",
    img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "brass-decor",
    name: "Traditional Brass Artifacts",
    category: "Handicrafts & Home Décor",
    spec: "High-grade brass statues, candle holders, and tableware",
    origin: "Moradabad, India",
    packing: "Individual velvet boxes in master cartons",
    img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "bamboo-kitchen",
    name: "Sustainable Bamboo Products",
    category: "Handicrafts & Home Décor",
    spec: "100% natural, eco-friendly kitchenware, cups and baskets",
    origin: "North-East India",
    packing: "Biodegradable paper wrapping in cartons",
    img: "https://images.unsplash.com/photo-1549417229-aa67d3263c09?q=80&w=600&auto=format&fit=crop"
  },

  // Coconut & Coir
  {
    id: "coco-peat",
    name: "Coco Peat Blocks",
    category: "Coconut & Coir Products",
    spec: "Low EC (< 0.5 mS/cm), 5kg blocks, expansion ratio 15L/kg",
    origin: "Tamil Nadu, India",
    packing: "Palletized or naked blocks in container",
    img: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "coir-fiber",
    name: "Premium Coir Fiber",
    category: "Coconut & Coir Products",
    spec: "Natural golden brown fiber, moisture < 15%, trash < 3%",
    origin: "Kerala, India",
    packing: "100kg - 120kg hydraulically compressed bales",
    img: "https://images.unsplash.com/photo-1526318896980-cf78c088247c?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "activated-carbon",
    name: "Activated Carbon (Coconut Shell)",
    category: "Coconut & Coir Products",
    spec: "High absorption, CTC: 50% - 60%, moisture < 5%",
    origin: "Tamil Nadu, India",
    packing: "25kg, 500kg Jumbo Bags",
    img: "https://images.unsplash.com/photo-1606744824163-985d376605aa?q=80&w=600&auto=format&fit=crop"
  },

  // Textiles
  {
    id: "cotton-garments",
    name: "Organic Cotton Garments",
    category: "Textiles & Garments",
    spec: "100% combed organic cotton, customized styles and GSM",
    origin: "Tirupur, India",
    packing: "Individual polybags in master cartons",
    img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "promo-tshirts",
    name: "Corporate & Promotional T-Shirts",
    category: "Textiles & Garments",
    spec: "High durability stitching, customized printing/embroidery",
    origin: "Tamil Nadu, India",
    packing: "Bulk carton packaging",
    img: "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=600&auto=format&fit=crop"
  }
];

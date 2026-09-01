import { Product } from "@/components/products/data";

export interface FaqItem {
  q: string;
  a: string;
}

export function getProductExtraInfo(product: Product): { description: string; faqs: FaqItem[] } {
  const descriptions: Record<string, string> = {
    "basmati-rice": "Our Premium Basmati Rice is sourced from the fertile foothills of the Himalayas. Aged for 2 years to mature its exquisite aroma and extra-long grain elongation, it meets strict international export standards. It cooks dry and separate, making it perfect for premium cuisines worldwide.",
    "wheat-sharbati": "Grown in the mineral-rich soils of Madhya Pradesh, Sharbati wheat is known as the golden grain. It has a higher gluten content and natural sweetness, making it the most preferred choice for soft, premium flatbreads (chapatis) and bakery goods.",
    "red-onions": "Fresh, well-cured Indian Red Onions directly from Nasik, Maharashtra—the onion hub of India. Known for their pungent flavor, crispy texture, and excellent shelf life, they are sorted, graded, and packed in ventilated mesh bags for safe long-distance transit.",
    "spices-turmeric": "Premium double-polished Turmeric and dried red Chilli sourced from the core farming clusters of Andhra Pradesh and Kerala. Processed under hygienic conditions to maintain high curcumin index and natural capsicum oil levels, compliant with food safety standards.",
    "tiger-shrimp": "Sourced from sustainable coastal aquaculture farms in West Bengal and Andhra Pradesh. Our Black Tiger Shrimps are block-frozen or IQF within hours of harvest to preserve their natural sweetness, firm texture, and premium quality.",
    "ribbon-fish": "Freshly caught whole-round Ribbon Fish from the pristine coastal waters of Gujarat. Block frozen on-shore to maintain freshness, texture, and taste. A highly demanded species in East Asian culinary markets.",
    "squid-tubes": "First-class cleaned, skinless squid tubes harvested from the clean waters of the Indian Ocean. Processed chemical-free and individually quick frozen (IQF) to maintain premium tenderness and culinary quality.",
    "wooden-handicrafts": "Exquisitely hand-carved decorative wooden items made of premium seasoned rosewood, teakwood, and mango wood by traditional artisans. Each piece undergoes moisture treatment and strict quality control.",
    "brass-decor": "Traditional brass artifacts and tableware crafted by master artisans in Moradabad, India (the Brass City). Polished to a brilliant finish and lacquer-coated for long-lasting luster and tarnish resistance.",
    "bamboo-kitchen": "100% natural, biodegradable bamboo products including eco-friendly kitchenware, cups, and storage baskets. Ethically sourced from North-East India, promoting sustainable living and rural livelihoods.",
    "coco-peat": "High-grade organic coco peat blocks produced from washed coconut husks. Low electrical conductivity (EC < 0.5 mS/cm) and balanced pH make it an exceptional soil conditioner and soil-less growing medium.",
    "coir-fiber": "Premium natural golden brown coir fiber extracted from mature coconut husks. High tensile strength, moisture-resistant, and 100% biodegradable—ideal for manufacturing mats, mattresses, and erosion-control geotextiles.",
    "activated-carbon": "High-activity granular activated carbon manufactured from select coconut shells. Known for its superior hardness and highly developed micro-porosity, making it excellent for water and air purification filters.",
    "cotton-garments": "Ethically manufactured organic cotton garments made of 100% combed organic cotton. Certified skin-friendly, customizable in various weights (GSM), colors, and modern stitch designs.",
    "promo-tshirts": "High-durability promotional and corporate crewneck and polo T-shirts. Constructed with premium blended cotton/polyester yarns for long-lasting wear, suitable for printing, embroidery, and custom branding."
  };

  const defaultDescription = `Our premium ${product.name} is selected from the finest export-grade resources in India, adhering strictly to global quality assurance and certified standards. Packaged in customized export packaging to guarantee maximum freshness, durability, and safety during sea transit.`;

  const description = descriptions[product.id] || defaultDescription;

  const faqs: FaqItem[] = [
    {
      q: "What certifications are available for this product?",
      a: "All our export consignments come with standard international quality testing certificates, phytosanitary certificates, and country-of-origin documentation as required by the destination port."
    },
    {
      q: "What is the Minimum Order Quantity (MOQ)?",
      a: "The standard MOQ depends on the shipping container constraints, typically starting from a 20-foot Full Container Load (FCL). Contact our sales desk for customized LCL options."
    },
    {
      q: "How are shipping and delivery handled?",
      a: "We offer flexible shipping terms including FOB, CFR, and CIF. Our logistics team coordinates sea freight and customs clearance at the Indian ports to ensure timely delivery."
    }
  ];

  return { description, faqs };
}

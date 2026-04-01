import { BlogPost } from "@/types/content";

export const blogPosts: BlogPost[] = [
  {
    id: "b-1",
    slug: "when-to-use-forestry-mulching",
    title: "Forestry Mulching vs. Traditional Land Clearing: What's Right for Your Project?",
    excerpt: "Choosing the right clearing method affects your cost, timeline, and long-term land health. Here's how to think through the decision.",
    content: `
Forestry mulching has become one of the most popular land clearing methods for good reason — but it's not the right solution for every situation. Understanding when to mulch and when to use traditional methods saves time and money.

**What Is Forestry Mulching?**

Forestry mulching uses a single machine equipped with a rotary drum filled with steel carbide teeth. The machine drives into vegetation — trees, brush, stumps, roots — and reduces everything to fine mulch in one pass. The mulch stays in place, protecting soil from erosion and adding organic matter as it breaks down.

**When Mulching Is the Better Choice**

- Overgrown residential lots under 5 acres
- Properties with dense brush, small trees, and moderate timber
- Sites where you want to avoid hauling and disposal costs
- Environmentally sensitive areas where soil disruption must be minimized
- Fence line clearing and trail creation

**When Traditional Clearing Makes More Sense**

- Timber with marketable value that can offset costs
- Sites requiring significant rough grading immediately after clearing
- Very large-diameter trees that exceed mulcher capacity
- Projects requiring complete removal of organic material from sub-base

**The Bottom Line**

For most residential land clearing projects under 20 acres with mixed brush and trees, forestry mulching is faster, cleaner, and more cost-effective than traditional methods. KOEN Landworks uses industry-leading forestry mulchers that can handle material up to 18 inches in diameter.
    `,
    publishedAt: "2024-10-15",
    author: "KOEN Landworks",
    category: "Landworks",
    division: "landworks",
    heroImage: "/images/blog/forestry-mulching.jpg",
    tags: ["land clearing", "forestry mulching", "site preparation"],
  },
  {
    id: "b-2",
    slug: "outdoor-living-roi",
    title: "The Real ROI of Outdoor Living: What Adds Value and What Doesn't",
    excerpt: "Not all outdoor investments return equally. Here's what the data — and our project experience — shows about outdoor living ROI.",
    content: `
Outdoor living projects have seen explosive growth in demand and value over the past several years. But not every investment returns equally, and understanding where your dollars deliver the most impact helps you make smarter decisions.

**Highest ROI Outdoor Improvements**

Research from the National Association of Realtors consistently shows these outdoor projects deliver the best returns:

1. **Paver Patios and Hardscaping** — 80–100%+ return at resale, with immediate lifestyle value
2. **Outdoor Kitchens** — Strong return in markets where outdoor living is common
3. **Fire Features** — Adds perceived value beyond cost in most markets
4. **Professional Lighting** — Underrated for the value it adds to existing improvements

**The Pool Question**

Pools are the most polarizing outdoor investment. In hot climates, a quality fiberglass pool can return 50–70% and add significant buyer appeal. In cooler markets, the return is lower. For lifestyle value, pools are unmatched — but as a pure investment, other improvements often deliver more.

**What Doesn't Return Well**

Highly personalized or unusual designs, DIY-quality construction that fails over time, and investments that don't match neighborhood norms tend to underperform at resale.

**The KOEN Approach**

We design with both lifestyle and long-term value in mind. Our projects use materials and construction methods that hold up beautifully for 20+ years and enhance your property's appeal to future buyers.
    `,
    publishedAt: "2024-09-02",
    author: "KOEN Outdoor Living",
    category: "Outdoor Living",
    division: "outdoor-living",
    heroImage: "/images/blog/outdoor-roi.jpg",
    tags: ["outdoor living", "ROI", "home value", "patios", "pools"],
  },
  {
    id: "b-3",
    slug: "drainage-solutions-guide",
    title: "Is Poor Drainage Damaging Your Property? Warning Signs and Solutions",
    excerpt: "Standing water, foundation cracks, and erosion are all symptoms of drainage problems. Here's how to identify and fix them.",
    content: `
Poor drainage is one of the most common — and most destructive — problems property owners face. Left unaddressed, drainage issues cause foundation damage, erosion, flooding, and loss of usable land. The good news: the right drainage solution, properly installed, eliminates these problems permanently.

**Warning Signs of Drainage Problems**

- Standing water in yard areas 24+ hours after rain
- Erosion channels forming on slopes
- Foundation dampness or cracks
- Mushy or unusable areas of your lawn
- Basement water intrusion

**Common Drainage Solutions**

**French Drains** — The most widely used solution. A gravel-filled trench with perforated pipe collects subsurface water and redirects it away from problem areas.

**Swale Grading** — Surface drainage channels designed to direct runoff. Often combined with proper grading to direct water naturally.

**Catch Basins** — Installed in low spots to collect surface water before it saturates the surrounding area.

**Retention Ponds** — For larger properties with significant runoff, a properly designed retention pond manages water at scale and can become a beautiful landscape feature.

**The KOEN Difference**

KOEN Landworks diagnoses drainage problems correctly before proposing solutions. We design drainage systems that address root causes rather than symptoms, and we install them with equipment and expertise that ensures they function as designed for decades.
    `,
    publishedAt: "2024-07-20",
    author: "KOEN Landworks",
    category: "Landworks",
    division: "landworks",
    heroImage: "/images/blog/drainage.jpg",
    tags: ["drainage", "french drains", "site work", "erosion control"],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

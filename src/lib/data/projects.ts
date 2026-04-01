import { Project } from "@/types/content";

export const projects: Project[] = [
  {
    id: "p-1",
    slug: "ridgeline-estate-excavation",
    title: "Ridgeline Estate — Full Site Development",
    division: "landworks",
    location: "Piedmont, NC",
    services: ["site-work-excavation", "land-clearing", "grading", "driveway-road-cut-ins"],
    description: "Complete site development for a 14-acre luxury estate. KOEN Landworks handled all clearing, excavation, building pad preparation, and a quarter-mile private drive cut-in through heavily wooded terrain.",
    heroImage: "/images/projects/ridgeline-hero.jpg",
    gallery: ["/images/projects/ridgeline-1.jpg", "/images/projects/ridgeline-2.jpg", "/images/projects/ridgeline-3.jpg"],
    featured: true,
    completedDate: "2024-09",
    testimonial: {
      quote: "KOEN turned an overgrown hillside into a ready-to-build estate site. The precision work on the building pad was exceptional.",
      author: "Thomas W.",
      role: "Property Owner",
    },
  },
  {
    id: "p-2",
    slug: "meadowbrook-outdoor-retreat",
    title: "Meadowbrook Retreat — Complete Outdoor Living",
    division: "outdoor-living",
    location: "Lake Norman, NC",
    services: ["paver-patios", "fiberglass-pools", "fireplaces-fire-pits", "lighting-integrations", "outdoor-living-construction"],
    description: "A complete outdoor living transformation for a lakeside property. KOEN Outdoor Living designed and built a resort-style pool, surrounding paver terrace, custom stone fireplace, pergola structure, and integrated landscape lighting.",
    heroImage: "/images/projects/meadowbrook-hero.jpg",
    gallery: ["/images/projects/meadowbrook-1.jpg", "/images/projects/meadowbrook-2.jpg", "/images/projects/meadowbrook-3.jpg"],
    featured: true,
    completedDate: "2024-07",
    testimonial: {
      quote: "Every weekend feels like a vacation. KOEN delivered beyond what we imagined — the design, the execution, everything was flawless.",
      author: "Sarah & James R.",
      role: "Homeowners",
    },
  },
  {
    id: "p-3",
    slug: "clearwater-farm-restoration",
    title: "Clearwater Farm — Land Restoration",
    division: "landworks",
    location: "Iredell County, NC",
    services: ["forestry-mulching", "logging-cleanup", "pond-installations", "drainage-solutions", "grading"],
    description: "Restoration of a 60-acre farm property following timber harvest. KOEN Landworks cleared slash, graded pastures, constructed a 2-acre pond, and installed a comprehensive drainage system.",
    heroImage: "/images/projects/clearwater-hero.jpg",
    gallery: ["/images/projects/clearwater-1.jpg", "/images/projects/clearwater-2.jpg"],
    featured: true,
    completedDate: "2024-05",
  },
  {
    id: "p-4",
    slug: "highland-paver-estate",
    title: "Highland Drive — Paver Estate Entry",
    division: "outdoor-living",
    location: "Mooresville, NC",
    services: ["driveways-walkways", "paver-patios", "lighting-integrations"],
    description: "Complete entry transformation for a 5,000 sqft custom home. KOEN Outdoor Living installed a full paver driveway system, entry courtyard, front walkway, and integrated architectural lighting.",
    heroImage: "/images/projects/highland-hero.jpg",
    gallery: ["/images/projects/highland-1.jpg", "/images/projects/highland-2.jpg"],
    featured: false,
    completedDate: "2024-03",
  },
  {
    id: "p-5",
    slug: "commercial-site-prep-davidson",
    title: "Davidson Commerce Center — Site Prep",
    division: "landworks",
    location: "Davidson, NC",
    services: ["site-work-excavation", "grading", "concrete", "drainage-solutions", "culverts"],
    description: "Complete site preparation for a 4-acre commercial development. Included mass excavation, building pad construction, parking lot grading, detention pond, and storm drainage infrastructure.",
    heroImage: "/images/projects/davidson-hero.jpg",
    gallery: ["/images/projects/davidson-1.jpg"],
    featured: false,
    completedDate: "2024-01",
  },
  {
    id: "p-6",
    slug: "luxury-pool-patio-huntersville",
    title: "The Parker Residence — Pool & Patio",
    division: "outdoor-living",
    location: "Huntersville, NC",
    services: ["fiberglass-pools", "paver-patios", "custom-concrete", "fireplaces-fire-pits"],
    description: "A stunning backyard transformation featuring a fiberglass pool, paver pool deck, custom concrete spa edge, and an outdoor fireplace lounge area. Designed for entertaining and relaxation.",
    heroImage: "/images/projects/parker-hero.jpg",
    gallery: ["/images/projects/parker-1.jpg", "/images/projects/parker-2.jpg"],
    featured: true,
    completedDate: "2023-11",
    testimonial: {
      quote: "Our backyard went from basic lawn to something you'd see in a magazine. Worth every penny.",
      author: "Michael P.",
      role: "Homeowner",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

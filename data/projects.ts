export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  area: string;
  description: string;
  fullDescription: string;
  coverImage: string;
  images: string[];
  featured: boolean;
  tags: string[];
}

export const projects: Project[] = [
  {
    id: "1",
    slug: "malabar-residence",
    title: "Malabar Residence",
    category: "Residential",
    location: "Kozhikode, Kerala",
    year: "2023",
    area: "4,200 sq ft",
    description:
      "A contemporary family home that draws inspiration from traditional Kerala nalukettu, reinterpreted through a minimalist lens.",
    fullDescription:
      "The Malabar Residence is a study in contrasts — the ancient and the contemporary, the open and the sheltered, the natural and the crafted. Set on a gently sloping plot in Kozhikode, the home draws from the spatial logic of the traditional Kerala nalukettu, with its central courtyard that brings sky, rain, and air into the heart of the living space.\n\nThe structure employs locally sourced laterite stone for its plinth and lower walls, while the upper volumes are rendered in off-white plaster, creating a warm dialogue between the heavy earth below and the lighter sky above. Teak woodwork, sourced from government-certified suppliers, frames the openings and defines the interior spatial character.\n\nLarge overhanging roofs, a hallmark of Kerala vernacular architecture, protect the walls from the heavy monsoon rains while allowing cross-ventilation. The result is a home that remains naturally cool throughout the year, minimizing dependence on mechanical cooling systems.",
    coverImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&q=80",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80",
    ],
    featured: true,
    tags: ["Residential", "Sustainable", "Vernacular", "Laterite"],
  },
  {
    id: "2",
    slug: "kochi-cultural-pavilion",
    title: "Kochi Cultural Pavilion",
    category: "Cultural",
    location: "Fort Kochi, Kerala",
    year: "2022",
    area: "8,600 sq ft",
    description:
      "A multi-purpose cultural pavilion for Fort Kochi's vibrant arts community, seamlessly merging indoor and outdoor spaces.",
    fullDescription:
      "Located in the historic Fort Kochi neighbourhood, this cultural pavilion was conceived as a porous boundary between the city's storied streets and a new space for contemporary artistic expression. The brief called for a flexible multi-use structure that could host exhibitions, performances, and community gatherings.\n\nThe pavilion is organized around a series of interconnected courtyards and colonnaded galleries, echoing the spatial patterns of the Portuguese-era buildings that define Fort Kochi's streetscape. The structure is deliberately low-rise, respecting the existing urban grain and view corridors to the sea.\n\nA deep colonnade on the street facade creates a transitional zone — neither fully public nor private — that invites pedestrians to linger. The interiors are finished with polished cement floors, raw steel, and exposed brick, providing a neutral backdrop for the rotating art exhibitions. Operable louvred screens throughout the building allow the organisers to configure the spaces for vastly different programmes.",
    coverImage:
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1200&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80",
      "https://images.unsplash.com/photo-1604014238170-4def1e4e6fcf?w=1200&q=80",
    ],
    featured: true,
    tags: ["Cultural", "Public", "Adaptive", "Fort Kochi"],
  },
  {
    id: "3",
    slug: "backwater-resort",
    title: "Backwater Resort",
    category: "Hospitality",
    location: "Alleppey, Kerala",
    year: "2023",
    area: "22,000 sq ft",
    description:
      "A boutique eco-resort nestled along the Alleppey backwaters, celebrating water, light, and the rhythm of Kerala's wetlands.",
    fullDescription:
      "The Alleppey Backwater Resort emerges from the landscape rather than imposing upon it. The design was guided by a single overarching principle: every guest should feel the presence of the water at all times. The resort comprises twelve individual villa units, a central dining pavilion, an infinity pool, and a spa, all connected by elevated timber boardwalks that float above the water meadows.\n\nEach villa is raised on stilts above the water level, a measure both practical — protecting against seasonal flooding — and poetic, as it creates the sensation of sleeping suspended over the shimmering backwaters. The villas are clad in bamboo panels and coir-reinforced plaster, materials that age gracefully in the humid climate and require minimal maintenance.\n\nThe resort is entirely off-grid, powered by rooftop solar panels and biogas generated from food waste. Rainwater harvesting and constructed wetland filtration systems close the water loop. The project received the Kerala Tourism Sustainable Award in 2024.",
    coverImage:
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1200&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80",
    ],
    featured: true,
    tags: ["Hospitality", "Eco", "Backwaters", "Sustainable"],
  },
  {
    id: "4",
    slug: "trivandrum-office-campus",
    title: "Trivandrum Tech Campus",
    category: "Commercial",
    location: "Trivandrum, Kerala",
    year: "2021",
    area: "45,000 sq ft",
    description:
      "A contemporary tech campus designed to foster collaboration, immersed in a landscape of indigenous trees and water features.",
    fullDescription:
      "The Trivandrum Tech Campus redefines what a workplace in Kerala can be. The client — a software company with a young, globally mobile workforce — wanted a campus that would serve as a recruitment tool in itself: a place so beautiful and well-considered that it would attract and retain talent.\n\nThe campus is organized as three offset building blocks connected by a series of landscaped terraces and indoor-outdoor work zones. The buildings are oriented to capture the prevailing south-west breeze, and deep verandas on every floor provide shaded outdoor working spaces. A large water body at the centre of the campus acts as a thermal mass, moderating the microclimate and providing a focal point for the social spaces.\n\nThe structural grid employs pre-cast concrete elements, allowing for rapid construction and future reconfiguration. Planting is entirely composed of indigenous Kerala species, minimizing irrigation requirements and providing habitat for birds and butterflies.",
    coverImage:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=80",
    ],
    featured: false,
    tags: ["Commercial", "Campus", "Biophilic", "Tech"],
  },
  {
    id: "5",
    slug: "thrissur-temple-restoration",
    title: "Thrissur Temple Complex",
    category: "Heritage",
    location: "Thrissur, Kerala",
    year: "2022",
    area: "12,000 sq ft",
    description:
      "Sensitive restoration and contextual expansion of a 200-year-old temple complex, honouring tradition while meeting contemporary needs.",
    fullDescription:
      "This project presented the most demanding brief in our practice's history: to carefully restore a 200-year-old temple while adding new facilities that the growing congregation required, without compromising the historical integrity or spiritual character of the complex.\n\nThe restoration work involved meticulous documentation of the existing structure using photogrammetry and LiDAR scanning, followed by careful material analysis to match the traditional lime plaster finishes and granite stonework. Craft specialists in traditional Kerala woodcarving were engaged to restore the intricate wooden friezes and door frames.\n\nNew additions — a congregation hall, a kitchen for community feasts, and administrative offices — are deliberately understated, clad in the same grey granite as the original structure but legible as contemporary additions through their cleaner geometries. The site planning organizes movement through a hierarchy of spaces that mirrors the traditional ritual procession, deepening the spiritual experience of the complex.",
    coverImage:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=80",
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1200&q=80",
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=80",
    ],
    featured: false,
    tags: ["Heritage", "Restoration", "Temple", "Thrissur"],
  },
  {
    id: "6",
    slug: "wayanad-forest-lodge",
    title: "Wayanad Forest Lodge",
    category: "Hospitality",
    location: "Wayanad, Kerala",
    year: "2024",
    area: "6,800 sq ft",
    description:
      "Six intimate lodges embedded in the Wayanad forest canopy, designed to leave the lightest possible footprint on the land.",
    fullDescription:
      "The Wayanad Forest Lodge occupies a two-hectare patch of secondary growth forest on the fringes of a wildlife corridor. The primary design constraint was ecological: the client required zero tree felling, minimal ground disturbance, and full reversibility of all structures.\n\nThe solution was a series of tree-houses and ground-level pods connected by a suspended walkway system. The tree-houses are supported by custom steel brackets that grip but do not penetrate the host trees, allowing the trees to continue growing. The pods use a helical pile foundation system that disturbs minimal soil.\n\nAll materials were selected for low embodied carbon and ease of disassembly. The cladding is reclaimed teak from demolished buildings in Kozhikode, finished with natural oil rather than synthetic coatings. Interior furniture was commissioned from tribal artisans from the local Kurichiya community, employing traditional joinery techniques and forest-sourced bamboo.",
    coverImage:
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80",
    ],
    featured: true,
    tags: ["Hospitality", "Treehouse", "Eco", "Wayanad"],
  },
];

export const galleryImages = [
  {
    id: "g1",
    src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    alt: "Malabar Residence exterior",
    category: "Residential",
  },
  {
    id: "g2",
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    alt: "Interior courtyard detail",
    category: "Residential",
  },
  {
    id: "g3",
    src: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80",
    alt: "Kochi Cultural Pavilion",
    category: "Cultural",
  },
  {
    id: "g4",
    src: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&q=80",
    alt: "Backwater Resort villas",
    category: "Hospitality",
  },
  {
    id: "g5",
    src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    alt: "Tech campus facade",
    category: "Commercial",
  },
  {
    id: "g6",
    src: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80",
    alt: "Wayanad Forest Lodge",
    category: "Hospitality",
  },
  {
    id: "g7",
    src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    alt: "Resort pool at dusk",
    category: "Hospitality",
  },
  {
    id: "g8",
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    alt: "Office interior spaces",
    category: "Commercial",
  },
  {
    id: "g9",
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    alt: "Kitchen and living space",
    category: "Residential",
  },
  {
    id: "g10",
    src: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80",
    alt: "Temple complex restoration",
    category: "Heritage",
  },
  {
    id: "g11",
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    alt: "Forest canopy walkway",
    category: "Hospitality",
  },
  {
    id: "g12",
    src: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80",
    alt: "Residence master bedroom",
    category: "Residential",
  },
];

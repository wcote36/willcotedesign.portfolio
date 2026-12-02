export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
  layout?: "full" | "half" | "third";
  sectionHeading?: string;
  fit?: "contain" | "cover";
  objectPosition?: string;
  galleryZoom?: number;
};

export type ProjectVideo = {
  src: string;
  title: string;
};

export type ProjectVideoSection = {
  eyebrow?: string;
  title?: string;
  body?: string;
  hideIntro?: boolean;
  sectionHeading?: string;
};

export type ProjectSection = {
  eyebrow?: string;
  title: string;
  body: string;
  images?: ProjectImage[];
};

export type Project = {
  title: string;
  slug: string;
  category: string;
  year: string;
  client: string;
  role: string;
  tools: string[];
  duration: string;
  description: string;
  problem?: string;
  solution?: string;
  cover: ProjectImage;
  coverVideo?: ProjectVideo;
  gallery: ProjectImage[];
  sections: ProjectSection[];
  videoSection?: ProjectVideoSection;
  videos?: ProjectVideo[];
  afterVideos?: ProjectImage[];
  featured: boolean;
  span?: "default" | "wide";
};

export const projects: Project[] = [
  {
    title: "Purple House",
    slug: "purple-house",
    category: "Brand Identity / Place System",
    year: "2025",
    client: "Self-initiated",
    role: "Identity, art direction, print system",
    tools: ["Illustrator", "Photoshop", "InDesign"],
    duration: "5 weeks",
    description:
      "A visual identity for an imagined creative house built around room-like storytelling, handmade texture, and quiet ritual. The system balances archival-feeling imagery with direct typographic structure.",
    problem:
      "The concept needed a clearer identity system that could make the place feel specific without adding too much decoration.",
    solution:
      "I used object research, coastal references, simple marks, and restrained typography to give the project a consistent visual direction.",
    cover: {
      src: "/assets/web/room-photo.jpg",
      alt: "Purple House bed installation photo"
    },
    gallery: [
      { src: "/assets/web/room-photo.jpg", alt: "Purple House bed installation", layout: "full" },
      {
        src: "/assets/web/purple-house-design-ideas-2025.png",
        alt: "Purple House design ideas and experiments",
        layout: "half"
      },
      {
        src: "/assets/web/purple-house-printed-materials-photo.jpg",
        alt: "Purple House printed materials and menus",
        layout: "half"
      },
      { src: "/assets/web/room-unbranded-snail-print.jpg", alt: "Purple House print detail", layout: "half" },
      { src: "/assets/web/room-coins.jpg", alt: "Purple House coin research", layout: "half" },
      { src: "/assets/web/room-notebook.jpg", alt: "Purple House notebook application", layout: "half" },
      { src: "/assets/web/room-texture.jpg", alt: "Purple House texture study", layout: "half" }
    ],
    sections: [
      {
        eyebrow: "Overview",
        title: "A place system with room to collect meaning.",
        body:
          "Purple House explores how a brand can feel found, lived in, and quietly specific. The identity uses collected objects, photographic fragments, and restrained typography to create a flexible visual language."
      },
      {
        eyebrow: "Applications",
        title: "Print pieces carry the tactile tone.",
        body:
          "The applications lean into material details: notebooks, small printed artifacts, texture studies, and object photography. Each piece works as part of a larger atmosphere without needing heavy decoration."
      }
    ],
    featured: true,
    span: "wide"
  },
  {
    title: "Pro Skills Basketball",
    slug: "pro-skills-basketball",
    category: "Event Identity / Sports Design",
    year: "2025/2026",
    client: "Pro Skills Basketball",
    role: "Event identity, apparel, graphics",
    tools: ["Illustrator", "Photoshop", "After Effects"],
    duration: "8 weeks",
    description:
      "An event identity system for a national basketball summit, built to feel athletic, modular, and direct. The system extends across badges, apparel, agendas, social graphics, and environmental moments.",
    problem:
      "The summit needed graphics that felt active, but still worked clearly across apparel, print, motion, and event materials.",
    solution:
      "I built the system around badges, bold type, color blocking, and repeatable elements that could be used across the different touchpoints.",
    cover: {
      src: "/assets/web/psb-poster-thumbnail.jpg",
      alt: "Pro Skills Basketball Summit poster mockup"
    },
    gallery: [
      { src: "/assets/web/proskills-badges-2.jpg", alt: "Pro Skills Basketball logo explorations 7 through 12", layout: "half", sectionHeading: "St. Petersburg Summit 2025" },
      { src: "/assets/web/proskills-badges-1.jpg", alt: "Pro Skills Basketball logo explorations 12 through 17", layout: "half" },
      { src: "/assets/web/psb-poster-wall-mockup-2.png", alt: "Pro Skills Basketball summit posters on wall", layout: "half" },
      { src: "/assets/web/psb-summit-poster-05.png", alt: "Pro Skills Basketball summit poster", layout: "half" },
      { src: "/assets/web/proskills-cards.jpg", alt: "Printed cards", layout: "half" },
      { src: "/assets/web/proskills-agenda.jpg", alt: "Agenda design", layout: "half" },
      { src: "/assets/web/psb-denver-summit-2026-marks.png", alt: "Denver Summit 2026 badge concepts", layout: "half", sectionHeading: "Denver Summit 2026" },
      { src: "/assets/web/psb-denver-summit-2026-explorations.png", alt: "Denver Summit 2026 logo explorations", layout: "half" },
      { src: "/assets/web/psb-denver-summit-2026-applications.png", alt: "Denver Summit 2026 event applications", layout: "full" },
      { src: "/assets/web/psb-denver-summit-2026-updated-badges.png", alt: "Denver Summit 2026 staff badge designs", layout: "full" }
    ],
    sections: [
      {
        eyebrow: "Challenge",
        title: "Make a summit feel structured, energetic, and useful.",
        body:
          "The identity needed to hold together across many touchpoints while staying legible in fast-moving sports contexts. A tight mark system, simple geometry, and clear hierarchy keep the work adaptable."
      },
      {
        eyebrow: "System",
        title: "Badges, type, and color do the heavy lifting.",
        body:
          "The graphic language is built from repeatable parts: team-like badges, compressed type, direct color blocking, and simple application rules. The result feels active without becoming noisy."
      }
    ],
    videos: [
      {
        src: "/assets/videos/psb-summit-2026-motion.mp4",
        title: "Summit 2026 motion system"
      },
      {
        src: "/assets/videos/psb-summit-2026-grid.mp4",
        title: "Summit 2026 application grid"
      },
      {
        src: "/assets/videos/psb-denver-summit-2026.mp4",
        title: "Denver Summit 2026 motion graphic"
      }
    ],
    afterVideos: [
      { src: "/assets/web/psb-mockups-gear-3.png", alt: "Pro Skills Basketball white game day shirt mockup", layout: "half", sectionHeading: "Merchandise" },
      { src: "/assets/web/psb-mockups-gear-7.png", alt: "Pro Skills Basketball black shirt design mockup", layout: "half" },
      { src: "/assets/web/psb-merch-pink-out.png", alt: "Pro Skills Basketball pink out merchandise graphics", layout: "half" },
      { src: "/assets/web/psb-merch-future-baller.png", alt: "Future PSB Baller merchandise graphics", layout: "half" },
      { src: "/assets/web/psb-merch-values-shirts.png", alt: "Pro Skills Basketball values shirt designs", layout: "half" },
      { src: "/assets/web/psb-merch-usa-shirt.png", alt: "Pro Skills Basketball USA shirt mockup", layout: "half" },
      { src: "/assets/web/psb-merch-sweatpants.png", alt: "Pro Skills Basketball sweatpants designs", layout: "half" },
      { src: "/assets/web/psb-merch-hoodies.jpg", alt: "Pro Skills Basketball hoodie mockups", layout: "half" },
      { src: "/assets/web/psb-merch-city-edition.jpg", alt: "Pro Skills Basketball city edition shirt designs", layout: "full" }
    ],
    featured: true
  },
  {
    title: "Digital Third Spaces",
    slug: "digital-third-spaces",
    category: "Senior Project / Visual System",
    year: "2026",
    client: "University of Connecticut",
    role: "Research, identity, editorial, digital design",
    tools: ["Figma", "Illustrator", "InDesign"],
    duration: "Semester project",
    description:
      "A senior project investigating how digital communities can function as third spaces. The work combines research, publication design, installation, and interface studies into one cohesive system.",
    problem:
      "The project needed to turn the idea of a digital third space into something people could experience as a physical installation.",
    solution:
      "I used printed pieces, interface studies, and installation details to approach the space through experiential design.",
    cover: {
      src: "/assets/web/digital-third-spaces-book-1.jpeg",
      alt: "Digital Third Spaces book cover"
    },
    gallery: [
      { src: "/assets/web/dts-process-prints.jpg", alt: "Digital Third Spaces printed research pages on a worktable", layout: "half", sectionHeading: "Process" },
      { src: "/assets/web/dts-process-design-system.png", alt: "Digital Third Spaces concept and visual system board", layout: "half" },
      { src: "/assets/web/dts-process-connection-poster.png", alt: "Digital Third Spaces connection poster with location prompt", layout: "half" },
      { src: "/assets/web/dts-process-poster-explorations.png", alt: "Digital Third Spaces poster explorations", layout: "half" },
      { src: "/assets/web/dts-process-publication-mockups.jpg", alt: "Digital Third Spaces publication mockups", layout: "half" },
      { src: "/assets/web/dts-process-interface-collage.png", alt: "Digital Third Spaces interface collage", layout: "half" },
      { src: "/assets/web/digital-third-spaces-cadc-gold.png", alt: "Digital Third Spaces CADC Gold award", layout: "half", sectionHeading: "Final Work" },
      {
        src: "/assets/web/digital-third-spaces-cadc-judges-award.png",
        alt: "Digital Third Spaces CADC Judges Award",
        layout: "half"
      },
      { src: "/assets/web/digital-third-spaces-book-1.jpeg", alt: "Digital Third Spaces book cover", layout: "full" },
      { src: "/assets/web/digital-third-spaces-book-2.jpeg", alt: "Digital Third Spaces opening spread", layout: "half" },
      { src: "/assets/web/digital-third-spaces-book-3.jpeg", alt: "Digital Third Spaces editorial spread", layout: "half" },
      { src: "/assets/web/digital-third-spaces-book-4.jpeg", alt: "Digital Third Spaces interface research spread", layout: "half" },
      { src: "/assets/web/digital-third-spaces-book-5.jpeg", alt: "Digital Third Spaces typography spread", layout: "half" },
      { src: "/assets/web/digital-third-spaces-thumb.jpg", alt: "Digital Third Spaces bench materials", layout: "full" }
    ],
    sections: [
      {
        eyebrow: "Research",
        title: "A visual system for belonging online.",
        body:
          "The project studies how digital spaces create social infrastructure, comfort, and identity. The design system needed to move between critical writing, public installation, and interface prototypes."
      },
      {
        eyebrow: "Outcome",
        title: "Editorial rhythm gives the research a public form.",
        body:
          "Large-format imagery, measured typography, and interface artifacts help the subject feel tangible. The project unfolds as a sequence of evidence rather than a single campaign."
      }
    ],
    featured: true,
    span: "wide"
  },
  {
    title: "Prost Identity System",
    slug: "prost-identity-system",
    category: "Brand Identity / Packaging",
    year: "2025",
    client: "Concept",
    role: "Identity, packaging, print collateral",
    tools: ["Illustrator", "Photoshop", "InDesign"],
    duration: "5 weeks",
    description:
      "A packaging and event identity for an Oktoberfest-inspired brand. The system uses bold color, crisp type, and direct application design across labels, tickets, postcards, and festival materials.",
    problem:
      "The identity needed to feel festive and traditional while still staying organized across packaging and event pieces.",
    solution:
      "I used bold color, structured type, and simple application rules to keep the system clear across labels, tickets, and postcards.",
    cover: {
      src: "/assets/web/oktoberfest-packaging.jpg",
      alt: "Prost packaging system"
    },
    gallery: [
      { src: "/assets/web/oktoberfest-packaging.jpg", alt: "Packaging system", layout: "full" },
      { src: "/assets/web/oktoberfest-festival-pack.jpg", alt: "Festival pack", layout: "half" },
      { src: "/assets/web/oktoberfest-ticket.jpg", alt: "Ticket design", layout: "half" },
      { src: "/assets/web/oktoberfest-label.jpg", alt: "Bottle label", layout: "half" },
      { src: "/assets/web/oktoberfest-postcard.jpg", alt: "Postcard design", layout: "half" }
    ],
    sections: [
      {
        eyebrow: "Identity",
        title: "A festival system with clear product behavior.",
        body:
          "Prost is designed to feel celebratory while staying ordered. The identity relies on confident typography, direct compositions, and a concise set of graphic rules."
      }
    ],
    featured: true
  },
  {
    title: "Animal Tour",
    slug: "animal-tour-hyde-park-london",
    category: "Motion Design / Illustration",
    year: "2025",
    client: "Self-initiated",
    role: "Animation, illustration, motion design",
    tools: ["After Effects", "Illustrator"],
    duration: "Motion study",
    description:
      "A visitor experience concept for Hyde Park in London that turns the park into an animal-led tour. The outcome gives visitors a simple rule: follow the animals, and let them guide you into parts of the park you may not normally notice.",
    problem:
      "Create a tour for visitors to embark on at Hyde Park in London, using the park's animals as the guide.",
    solution:
      "Visitors can only move by following the animals. They lead the experience through parts of the park people might not normally choose to explore.",
    cover: {
      src: "/assets/web/animal-tour-title.png",
      alt: "Animal Tour Hyde Park London animation still"
    },
    coverVideo: {
      src: "/assets/videos/animal-tour-hyde-park-london-2025.mp4",
      title: "Animal Tour Hyde Park London animation"
    },
    gallery: [
      { src: "/assets/web/animal-tour-process-guide-layouts.webp", alt: "Animal Tour bird, dog, squirrel, and human guide layouts", layout: "half", sectionHeading: "Process" },
      { src: "/assets/web/animal-tour-process-squirrel-guide.webp", alt: "Animal Tour squirrel guide spread", layout: "half" },
      { src: "/assets/web/animal-tour-process-park-references.webp", alt: "Hyde Park field photography and references", layout: "half" },
      { src: "/assets/web/animal-tour-process-route-map.webp", alt: "Hyde Park animal route map and tour symbols", layout: "half" }
    ],
    sections: [],
    videoSection: {
      hideIntro: true,
      sectionHeading: "Final"
    },
    videos: [
      {
        src: "/assets/videos/animal-tour-hyde-park-london-2025.mp4",
        title: "Animal Tour Hyde Park London 2025"
      }
    ],
    afterVideos: [
      {
        src: "/assets/web/animal-tour-final-quote-spread-1.webp",
        alt: "Animal Tour spread with green and blue park photographs and quotes",
        layout: "half"
      },
      {
        src: "/assets/web/animal-tour-final-quote-spread-2.webp",
        alt: "Animal Tour spread with orange and pink park photographs and quotes",
        layout: "half"
      },
      {
        src: "/assets/web/animal-tour-hyde-park-book-layout.jpg",
        alt: "Animal Tour Hyde Park book layout",
        layout: "full"
      }
    ],
    featured: true
  },
  {
    title: "Unreproducibility",
    slug: "unreproducibility",
    category: "Editorial / Book Design",
    year: "2025/2026",
    client: "University of Connecticut",
    role: "Concept, photography, illustration, book design",
    tools: ["Photography", "Illustration"],
    duration: "Course brief",
    description:
      "A UConn brief completed during my time at Central Saint Martins asked us to make something no one else could reproduce. I chose my own facial expressions, pairing photographs and drawings in a book.",
    problem:
      "Make something that no one else could reproduce.",
    solution:
      "I used my own facial expressions as the source, then paired photographs with drawings to show how each expression changes in translation.",
    cover: {
      src: "/assets/web/unreproducibility-cover.webp",
      alt: "Open Unreproducibility book with a photographed face and drawn expression",
      fit: "cover"
    },
    gallery: [
      {
        src: "/assets/web/unreproducibility-sour-layout.webp",
        alt: "Sour taste editorial layout with yellow expression illustrations",
        layout: "half",
        sectionHeading: "Process"
      },
      {
        src: "/assets/web/unreproducibility-after-taste-layout.webp",
        alt: "The After Taste editorial layout with a red facial expression",
        layout: "half"
      },
      {
        src: "/assets/web/unreproducibility-expression-layout.webp",
        alt: "Sour, hot, and cold facial expression studies",
        layout: "half"
      },
      {
        src: "/assets/web/unreproducibility-book-spread.webp",
        alt: "Unreproducibility book fanned open to a colorful illustrated spread",
        layout: "half",
        fit: "cover"
      },
      {
        src: "/assets/web/unreproducibility-taste-contact-sheet.webp",
        alt: "Taste book contact sheet showing the complete sequence of editorial spreads",
        layout: "full"
      },
      {
        src: "/assets/web/unreproducibility-etching-film-page-2.webp",
        alt: "Expression drawings above the two source portraits from page two of the etching film",
        layout: "half",
        sectionHeading: "Final"
      },
      {
        src: "/assets/web/unreproducibility-gray-cover.webp",
        alt: "Gray translucent Unreproducibility book cover with spiral binding",
        layout: "half",
        fit: "contain",
        galleryZoom: 1.2
      },
      {
        src: "/assets/web/unreproducibility-cover.webp",
        alt: "Open Unreproducibility book with a photographed face and drawn expression",
        layout: "half",
        fit: "cover"
      },
      {
        src: "/assets/web/unreproducibility-book-cover.webp",
        alt: "Blue translucent cover of the Unreproducibility book",
        layout: "half",
        fit: "cover",
        objectPosition: "center 60%"
      }
    ],
    sections: [],
    featured: true
  }
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  const order = [
    "digital-third-spaces",
    "pro-skills-basketball",
    "purple-house",
    "animal-tour-hyde-park-london",
    "unreproducibility",
    "prost-identity-system"
  ];

  return projects
    .filter((project) => project.featured)
    .sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
}

export const siteData = {
  brand: {
    name: "The Hall of Artisans",
    world: "Indische World",
    logoInitials: "HA",
    tagline: "A place within Indische World where extraordinary scents are born through story, craft, and timeless artistry.",
  },
  nav: [
    { label: "The Academy", href: "#academy" },
    { label: "The Library", href: "#library" },
    { label: "Bespoke Atelier", href: "#bespoke" },
    { label: "Become a Perfumer", href: "#perfumer" },
  ],
  hero: {
    eyebrow: "Indische World",
    title: "The Hall of Artisans",
    cta: "Enter The Hall",
    ctaHref: "#hall-lobby",
    scrollText: "Scroll to Discover",
    background: "assets/images/hall-entrance-bg.jpg"
  },
  whatIsHall: {
    title: "What Is The Hall of Artisans?",
    body: "The Hall of Artisans is a place within Indische World where visitors may learn the language of fragrance, explore unusual materials, and create scents of their own. Some arrive to learn. Some arrive to create. Some arrive to turn their stories into real perfumes."
  },
  paths: [
    {
      id: "academy",
      title: "The Academy",
      description: "Learn the foundations of perfumery.",
      button: "Enter The Academy",
      href: "#academy"
    },
    {
      id: "library",
      title: "The Library",
      description: "Explore materials, notes, and accords.",
      button: "Enter The Library",
      href: "#library"
    },
    {
      id: "bespoke",
      title: "Bespoke Atelier",
      description: "Discover how a fragrance becomes reality.",
      button: "Explore Bespoke",
      href: "#bespoke"
    },
    {
      id: "perfumer",
      title: "Become a Perfumer",
      description: "Receive your Perfumer ID and begin your journey.",
      button: "Become a Perfumer",
      href: "#perfumer"
    }
  ],
  finalCta: {
    title: "Every Extraordinary Scent Has A Beginning.",
    body: "Beyond these doors lies the Academy, the Library, and the Creation Chambers of The Hall of Artisans.",
    cta: "Enter The Hall",
    href: "#hall-lobby"
  }
};

export const lobbyData = {
  id: "lobby",
  title: "Artisan Hall Lobby",
  subtitle: "Choose your path inside The Hall.",
  background: {
    desktop: "assets/images/lobby-desktop-reference.jpg",
    mobile: "assets/images/lobby-mobile-reference.jpg"
  },
  paths: [
    {
      title: "Make Your Perfume",
      label: "Begin your creation",
      href: "#make-your-perfume",
      primary: true
    },
    {
      title: "The Academy",
      href: "#academy"
    },
    {
      title: "The Library",
      href: "#library"
    },
    {
      title: "Bespoke Atelier",
      href: "#bespoke-atelier"
    },
    {
      title: "Become a Perfumer",
      href: "#become-a-perfumer"
    }
  ]
};

export const makeYourPerfumeData = {
  title: "Make Your Perfume",
  eyebrow: "Creation Chamber",
  subtitle: "Every fragrance begins differently. Choose how you would like to create yours.",
  background: "assets/images/make-your-perfume-background.jpg",
  modes: [
    {
      id: "story-mode",
      number: "01",
      title: "Story Mode",
      description: "Tell a memory, place, dream, or feeling. The Hall will translate it into a fragrance concept.",
      cta: "Begin With A Story",
      href: "#story-mode",
      primary: true
    },
    {
      id: "guided-creation",
      number: "02",
      title: "Guided Creation",
      description: "Choose moods, settings, and scent directions. The Hall will help shape your creation.",
      cta: "Start Guided Creation",
      href: "#guided-creation"
    },
    {
      id: "expert-lab",
      number: "03",
      title: "Expert Lab",
      description: "Build your fragrance with notes, materials, accords, and a more detailed structure.",
      cta: "Enter Expert Lab",
      href: "#expert-lab"
    }
  ]
};

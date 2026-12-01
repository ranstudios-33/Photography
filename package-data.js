(() => {
  const weddingAddons = [
    ["Additional hour", 400],
    ["Additional premium retouched photo", 50],
    ["10 additional edited photos", 150],
    ["A3 framed portrait", 350],
    ["16 × 20 framed portrait", 500],
    ["20 × 24 framed portrait", 700],
    ["24 × 30 framed portrait", 1000],
    ["Premium photo album", 800],
    ["Same-day sneak peek", 300],
    ["Rush editing", 500],
    ["Drone photography", 800],
    ["Second photographer", 1000]
  ];
  const portraitAddons = [
    ["Additional outfit", 100],
    ["Additional location", 200],
    ["Additional premium retouched photo", 50],
    ["Rush editing", 500],
    ["16 × 20 framed portrait", 500]
  ];
  const packages = [
    {
      id: "essential", category: "wedding", name: "Essential", level: "Essential", price: 3500,
      image: "IMG_0432.jpg", description: "For couples who want their key wedding moments beautifully documented.",
      highlights: ["Up to 6 hours coverage", "1 professional photographer", "250+ edited photographs", "15 premium retouched photographs"],
      coverage: "Up to 6 hours", photographers: "1 photographer", edited: "250+", retouched: "15", albums: "—", frames: "—",
      inclusions: ["Wedding day photography coverage — up to 6 hours", "1 professional photographer", "250+ professionally edited photographs", "15 premium retouched images", "Couple portraits", "Family and group photographs", "Digital delivery via online gallery", "Complimentary pre-wedding consultation"]
    },
    {
      id: "classic-wedding", category: "wedding", name: "Classic", level: "Popular", price: 5500,
      image: "IMG_7205.jpg", popular: true, description: "A complete wedding photography experience from preparation to celebration.",
      highlights: ["Up to 10 hours coverage", "2 photography team members", "Pre-wedding photoshoot", "Premium photo album"],
      coverage: "Up to 10 hours", photographers: "Lead + assistant", edited: "400+", retouched: "25", albums: "A4 premium", frames: "1 × 16 × 20",
      inclusions: ["Wedding day photography coverage — up to 10 hours", "1 lead photographer + 1 assistant photographer", "Bride and groom preparation coverage", "Ceremony and reception coverage", "400+ professionally edited photographs", "25 premium retouched images", "Pre-wedding photoshoot", "A4 premium photo album", "1 framed wedding portrait — 16 × 20 inches", "Digital delivery via online gallery", "Complimentary consultation and photography timeline"]
    },
    {
      id: "signature-wedding", category: "wedding", name: "Signature", level: "Premium", price: 8500,
      image: "IMG_0854.jpg", description: "Designed for couples who want their entire wedding story captured with exceptional detail.",
      highlights: ["Up to 12 hours coverage", "2 professional photographers", "40 premium retouched images", "Premium album and framed portraits"],
      coverage: "Up to 12 hours", photographers: "2 photographers", edited: "600+", retouched: "40", albums: "Premium A4", frames: "2 × 16 × 20, 1 × 20 × 24",
      inclusions: ["Full wedding day photography coverage — up to 12 hours", "2 professional photographers", "Bride and groom preparation coverage", "Engagement ceremony coverage, where applicable", "Wedding ceremony and reception", "600+ professionally edited photographs", "40 premium retouched images", "Pre-wedding photoshoot", "Premium A4 photo album", "2 framed portraits — 16 × 20 inches", "1 framed portrait — 20 × 24 inches", "Couple's private online gallery", "USB delivery", "Complimentary wedding photography consultation", "Priority editing and delivery"]
    },
    {
      id: "luxury-wedding", category: "wedding", name: "Luxury", level: "Luxury", price: 12500,
      image: "D51A9825.jpg", description: "A premium, full-service photography experience for a wedding that deserves no compromise.",
      highlights: ["2 lead photographers", "Dedicated photography assistant", "Full-day coverage", "Premium album and multiple framed portraits"],
      coverage: "Full day", photographers: "2 leads + assistant", edited: "800+", retouched: "60", albums: "Premium custom", frames: "2 × 20 × 24, 1 × 24 × 30",
      inclusions: ["Full-day wedding photography coverage", "2 lead photographers", "Dedicated photography assistant", "Bride and groom preparation", "Engagement ceremony", "Wedding ceremony and reception", "800+ professionally edited photographs", "60 premium retouched images", "Pre-wedding photoshoot", "Premium custom photo album", "2 framed portraits — 20 × 24 inches", "1 framed portrait — 24 × 30 inches", "USB with final photographs", "Private online gallery", "Same-day sneak peek of selected photographs", "Priority editing and delivery", "Dedicated photography planning consultation"]
    },
    {
      id: "mini", category: "portrait", name: "Mini", level: "Essential", price: 350,
      image: "IMG_0054.jpg", description: "Simple, beautiful portraits without a lengthy session.",
      highlights: ["30-minute session", "1 outfit", "5 edited photos"],
      coverage: "30 minutes", photographers: "1 photographer", edited: "5", retouched: "2", albums: "—", frames: "—",
      inclusions: ["30-minute session", "1 outfit", "Studio or outdoor location", "5 professionally edited photographs", "2 premium retouched images", "Digital delivery"]
    },
    {
      id: "classic-portrait", category: "portrait", name: "Classic", level: "Popular", price: 550,
      image: "IMG_0064.jpg", description: "Perfect for birthdays, graduation, personal portraits and lifestyle photography.",
      highlights: ["1-hour session", "Up to 2 outfit changes", "10 edited photographs"],
      coverage: "1 hour", photographers: "1 photographer", edited: "10", retouched: "5", albums: "—", frames: "—",
      inclusions: ["1-hour photoshoot", "Up to 2 outfit changes", "Studio or outdoor session", "10 professionally edited photographs", "5 premium retouched photographs", "Complimentary posing guidance", "Digital delivery"]
    },
    {
      id: "signature-portrait", category: "portrait", name: "Signature", level: "Premium", price: 900,
      image: "IMG_0071.jpg", description: "For clients who want a variety of looks and premium-quality portraits.",
      highlights: ["1 hour 30 minutes", "Up to 3 outfits", "15 edited photographs"],
      coverage: "1 hour 30 minutes", photographers: "1 photographer", edited: "15", retouched: "8", albums: "—", frames: "1 × 8 × 10",
      inclusions: ["1 hour 30 minutes session", "Up to 3 outfit changes", "Studio or outdoor location", "15 professionally edited photographs", "8 premium retouched images", "Creative lighting setup", "Posing and styling guidance", "1 complimentary 8 × 10-inch print", "Digital delivery"]
    },
    {
      id: "luxury-editorial", category: "portrait", name: "Luxury Editorial", level: "Luxury", price: 1500,
      image: "IMG_0075.jpg", description: "A premium creative photoshoot for personal branding, fashion, milestones or portfolio development.",
      highlights: ["2-hour session", "Up to 4 outfits", "25 edited photographs", "1 framed portrait"],
      coverage: "2 hours", photographers: "1 photographer", edited: "25", retouched: "12", albums: "—", frames: "1 × 16 × 20",
      inclusions: ["2-hour photoshoot", "Up to 4 outfit changes", "Studio and/or outdoor locations", "25 professionally edited photographs", "12 premium retouched images", "Creative concept planning", "Professional posing direction", "Multiple lighting setups", "1 complimentary 16 × 20-inch framed portrait", "Private digital gallery", "Priority editing"]
    }
  ];
  window.RanPackageDefaults = {
    packages,
    addons: { wedding: weddingAddons, portrait: portraitAddons },
    bookingOptions: {
      fashion: ["Fashion Lookbook", "Fashion Campaign"],
      event: ["Event Highlights", "Event Full coverage"]
    }
  };
})();

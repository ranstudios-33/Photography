(() => {
  const categories = [
    { id: "traditional-engagement", label: "Traditional Engagement", image: "media/traditional-portrait.jpg", description: "Photo and film coverage for Ghanaian traditional engagement ceremonies." },
    { id: "white-wedding", label: "White Wedding", image: "media/wedding-couple.jpg", description: "Photography and videography options for your white wedding day." },
    { id: "two-day-wedding", label: "Two-Day Wedding", image: "media/traditional-groom.jpg", description: "Traditional engagement and white wedding coverage on two separate event dates." },
    { id: "events", label: "Events & Celebrations", image: "media/bridal-party.jpg", description: "For birthdays, anniversaries, graduations, private parties, launches, and social gatherings." },
    { id: "corporate", label: "Corporate Services", image: "media/formal-portrait.jpg", description: "For conferences, business meetings, product launches, brand activations, corporate events, and promotional campaigns." },
    { id: "portrait", label: "Portrait & Photoshoot", image: "media/portrait-duo.jpg", description: "Personal, milestone, and lifestyle portrait sessions." }
  ];

  const packages = [
    {
      id: "engagement-basic", category: "traditional-engagement", name: "Basic", level: "Basic", price: 1800,
      image: "media/traditional-portrait.jpg", description: "Thoughtful photography coverage for the traditions and people at the heart of your engagement.",
      highlights: ["Up to 4 hours", "One professional photographer", "Professionally edited photos", "Digital gallery"],
      coverage: "Up to 4 hours", photographers: "1 photographer", edited: "Professionally edited", retouched: "—", albums: "—", frames: "—",
      inclusions: ["Up to 4 hours of coverage", "One professional photographer", "One photography camera and lens", "Professionally edited photographs", "Digital gallery delivery"]
    },
    {
      id: "engagement-standard", category: "traditional-engagement", name: "Standard", level: "Standard", price: 3000, popular: true,
      image: "media/traditional-groom.jpg", description: "Photography and film coverage for a fuller, more expressive engagement story.",
      highlights: ["Up to 6 hours", "Photographer + videographer", "Gimbal-stabilized video", "Short highlight video"],
      coverage: "Up to 6 hours", photographers: "1 photographer + 1 videographer", edited: "Edited photographs", retouched: "—", albums: "—", frames: "—",
      inclusions: ["Up to 6 hours of coverage", "One photographer and one videographer", "Photography and video coverage", "Gimbal stabilization", "Edited photographs", "Short engagement highlight video"]
    },
    {
      id: "engagement-premium", category: "traditional-engagement", name: "Premium", level: "Premium", price: 4200,
      image: "D51A9825.jpg", description: "A dedicated production team and cinematic coverage for your traditional engagement.",
      highlights: ["Up to 8 hours", "Dedicated photo + video team", "Drone where permitted", "Cinematic highlight film"],
      coverage: "Up to 8 hours", photographers: "Dedicated photo + video team", edited: "Edited photographs", retouched: "—", albums: "—", frames: "—",
      inclusions: ["Up to 8 hours of coverage", "Dedicated photography and videography team", "Enhanced camera and lens setup", "Gimbal stabilization", "Drone coverage where permitted", "Professional lighting and audio equipment where required", "Edited photographs", "Cinematic engagement highlight film"]
    },
    {
      id: "white-wedding-basic", category: "white-wedding", name: "Basic", level: "Basic", price: 2000,
      image: "media/bride-portrait.jpg", description: "Essential wedding-day photography, carefully edited and delivered in a private gallery.",
      highlights: ["Up to 4 hours", "One professional photographer", "Edited photographs", "Digital gallery"],
      coverage: "Up to 4 hours", photographers: "1 photographer", edited: "Edited photographs", retouched: "—", albums: "—", frames: "—",
      inclusions: ["Up to 4 hours of coverage", "One professional photographer", "Professionally edited photographs", "Digital gallery delivery"]
    },
    {
      id: "white-wedding-standard", category: "white-wedding", name: "Standard", level: "Standard", price: 3500, popular: true,
      image: "media/wedding-couple.jpg", description: "A balanced photo and film collection of the ceremony, celebration, and people you love.",
      highlights: ["Up to 8 hours", "Photographer + videographer", "Gimbal stabilization", "Cinematic highlight"],
      coverage: "Up to 8 hours", photographers: "1 photographer + 1 videographer", edited: "Edited photographs", retouched: "—", albums: "—", frames: "—",
      inclusions: ["Up to 8 hours of coverage", "One photographer and one videographer", "Photography and video coverage", "Gimbal stabilization", "Edited photographs", "Short cinematic wedding highlight"]
    },
    {
      id: "white-wedding-premium", category: "white-wedding", name: "Premium", level: "Premium", price: 4800,
      image: "IMG_0432.jpg", description: "Full-day photo and video production with a dedicated team and priority post-production.",
      highlights: ["Up to 10 hours", "Dedicated photo + video team", "Drone where permitted", "Priority post-production"],
      coverage: "Full day, up to 10 hours", photographers: "Dedicated photo + video team", edited: "Edited photographs", retouched: "—", albums: "—", frames: "—",
      inclusions: ["Full-day coverage, up to 10 hours", "Dedicated photography and videography team", "Enhanced camera and lens setup", "Drone coverage where permitted", "Professional lighting and audio equipment", "Edited photographs", "Cinematic wedding film", "Priority post-production"]
    },
    {
      id: "two-day-wedding-standard", category: "two-day-wedding", name: "Standard", level: "Standard", price: 7500, popular: true,
      image: "IMG_0071.jpg", description: "Photography and videography across two separate dates: traditional engagement and white wedding.",
      highlights: ["Two separate event dates", "Photo + video on both days", "Two short highlight videos", "Separate crew and equipment allocation"],
      coverage: "Two separate event dates", photographers: "Photographer + videographer", edited: "Edited photographs across both days", retouched: "—", albums: "—", frames: "—",
      inclusions: ["Coverage across two separate event dates", "Traditional engagement photography and videography", "White wedding photography and videography", "One photographer and one videographer", "Gimbal stabilization", "Edited photographs across both days", "Two separate short highlight videos", "Each event date has its own production, transportation, crew, and equipment allocation"]
    },
    {
      id: "two-day-wedding-premium", category: "two-day-wedding", name: "Premium", level: "Premium", price: 10500,
      image: "IMG_0854.jpg", description: "A full two-date production with dedicated teams and a cinematic film for each celebration.",
      highlights: ["Full coverage across two dates", "Dedicated production team", "Two cinematic films", "Priority post-production"],
      coverage: "Full coverage across two separate event dates", photographers: "Dedicated production team", edited: "Edited photographs across both days", retouched: "—", albums: "—", frames: "—",
      inclusions: ["Full photography and videography coverage across two separate event dates", "Traditional engagement and white wedding coverage", "Dedicated production team", "Enhanced camera and lens setup", "Drone coverage on both days where permitted", "Professional lighting and audio equipment", "Edited photographs across both days", "Cinematic engagement film", "Cinematic white wedding film", "Priority post-production", "Each event date has its own production, transportation, crew, and equipment allocation"]
    },
    {
      id: "events-basic", category: "events", name: "Basic", level: "Basic", price: 1200,
      image: "media/bridal-party.jpg", description: "Beautifully edited photographs of the moments and people that make your event special.",
      highlights: ["Up to 3 hours", "One photographer", "Edited photographs", "Digital delivery"],
      coverage: "Up to 3 hours", photographers: "1 photographer", edited: "Edited photographs", retouched: "—", albums: "—", frames: "—",
      inclusions: ["Up to 3 hours of coverage", "One photographer", "Professionally edited photographs", "Digital delivery"]
    },
    {
      id: "events-standard", category: "events", name: "Standard", level: "Standard", price: 2200, popular: true,
      image: "media/bride-prep.jpg", description: "Photo and video coverage with a short highlight to relive your celebration.",
      highlights: ["Up to 5 hours", "Photography + videography", "Short event highlight", "Edited photographs"],
      coverage: "Up to 5 hours", photographers: "Photography + videography team", edited: "Edited photographs", retouched: "—", albums: "—", frames: "—",
      inclusions: ["Up to 5 hours of coverage", "Photography and videography", "Short event highlight video", "Professionally edited photographs"]
    },
    {
      id: "events-premium", category: "events", name: "Premium", level: "Premium", price: 3500,
      image: "IMG_7205.jpg", description: "A dedicated production team for a polished, cinematic record of your event.",
      highlights: ["Up to 8 hours", "Dedicated photo + video team", "Cinematic highlight", "Drone where permitted"],
      coverage: "Up to 8 hours", photographers: "Dedicated photography + videography team", edited: "Edited photographs", retouched: "—", albums: "—", frames: "—",
      inclusions: ["Up to 8 hours of coverage", "Dedicated photography and videography team", "Cinematic event highlight", "Drone coverage where permitted", "Professional lighting and audio equipment where required"]
    },
    {
      id: "corporate-basic", category: "corporate", name: "Basic", level: "Basic", price: 1400,
      image: "media/formal-portrait.jpg", description: "Professional photography coverage for corporate gatherings and business events.",
      highlights: ["Up to 4 hours", "Corporate event photography", "Edited photographs", "Digital delivery"],
      coverage: "Up to 4 hours", photographers: "1 photographer", edited: "Edited photographs", retouched: "—", albums: "—", frames: "—",
      inclusions: ["Up to 4 hours of coverage", "Corporate event photography", "Professionally edited photographs", "Digital delivery"]
    },
    {
      id: "corporate-standard", category: "corporate", name: "Standard", level: "Standard", price: 2500, popular: true,
      image: "IMG_0054.jpg", description: "Photography and a concise corporate film for your event, team, or campaign.",
      highlights: ["Up to 6 hours", "Photography + videography", "Corporate highlight video", "Edited photographs"],
      coverage: "Up to 6 hours", photographers: "Photography + videography team", edited: "Edited photographs", retouched: "—", albums: "—", frames: "—",
      inclusions: ["Up to 6 hours of coverage", "Photography and videography", "Corporate highlight video", "Professionally edited photographs"]
    },
    {
      id: "corporate-premium", category: "corporate", name: "Premium", level: "Premium", price: 4000,
      image: "media/portrait-duo.jpg", description: "A dedicated production team for cinematic, social-ready corporate storytelling.",
      highlights: ["Up to 8 hours", "Dedicated production team", "Cinematic highlight film", "Social-ready video + priority editing"],
      coverage: "Up to 8 hours", photographers: "Dedicated production team", edited: "Edited photographs", retouched: "—", albums: "—", frames: "—",
      inclusions: ["Up to 8 hours of coverage", "Dedicated production team", "Corporate photography", "Cinematic highlight film", "Social media-ready video content", "Priority editing"]
    },
    {
      id: "mini", category: "portrait", name: "Mini", level: "Essential", price: 350,
      image: "media/editorial-portrait.jpg", description: "Simple, beautiful portraits without a lengthy session.",
      highlights: ["30-minute session", "1 outfit", "5 edited photos"],
      coverage: "30 minutes", photographers: "1 photographer", edited: "5", retouched: "2", albums: "—", frames: "—",
      inclusions: ["30-minute session", "1 outfit", "Studio or outdoor location", "5 professionally edited photographs", "2 premium retouched images", "Digital delivery"]
    },
    {
      id: "classic-portrait", category: "portrait", name: "Classic", level: "Popular", price: 550,
      image: "IMG_0059.jpg", description: "Perfect for birthdays, graduation, personal portraits and lifestyle photography.",
      highlights: ["1-hour session", "Up to 2 outfit changes", "10 edited photographs"],
      coverage: "1 hour", photographers: "1 photographer", edited: "10", retouched: "5", albums: "—", frames: "—",
      inclusions: ["1-hour photoshoot", "Up to 2 outfit changes", "Studio or outdoor session", "10 professionally edited photographs", "5 premium retouched photographs", "Complimentary posing guidance", "Digital delivery"]
    },
    {
      id: "signature-portrait", category: "portrait", name: "Signature", level: "Premium", price: 900,
      image: "IMG_0064.jpg", description: "For clients who want a variety of looks and premium-quality portraits.",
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
    categories,
    packages,
    addons: [
      { id: "additional-hour", name: "Additional coverage hour", price: 400 },
      { id: "additional-photographer", name: "Additional photographer", price: 700 },
      { id: "additional-videographer", name: "Additional videographer", price: 800 },
      { id: "drone-coverage", name: "Drone coverage", price: 700 },
      { id: "social-media-reel", name: "Additional social media reel", price: 400 },
      { id: "same-day-selects", name: "Same-day photo selects", price: 700 },
      { id: "printed-album", name: "Printed photo album", price: null }
    ],
    bookingOptions: {
      fashion: ["Fashion lookbook", "Fashion campaign", "Other custom commission"]
    }
  };
})();

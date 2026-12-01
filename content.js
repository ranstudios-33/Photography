(() => {
  const KEY = "ran-studios-content-v1";
  const clone = value => JSON.parse(JSON.stringify(value));
  const mergeKnown = (base, saved) => {
    const result = {};
    Object.keys(base).forEach(key => {
      const baseValue = base[key];
      const savedValue = saved && Object.prototype.hasOwnProperty.call(saved, key) ? saved[key] : undefined;
      if (Array.isArray(baseValue)) {
        result[key] = Array.isArray(savedValue) ? savedValue : clone(baseValue);
      } else if (baseValue && typeof baseValue === "object") {
        result[key] = mergeKnown(baseValue, savedValue);
      } else {
        result[key] = typeof savedValue === typeof baseValue ? savedValue : baseValue;
      }
    });
    return result;
  };
  const safeHref = value => {
    try {
      const url = new URL(value || "#", window.location.href);
      return url.protocol === "http:" || url.protocol === "https:" ? url.href : "#";
    } catch {
      return "#";
    }
  };
  const packageDefaults = window.RanPackageDefaults || { packages: [], addons: { wedding: [], portrait: [] }, bookingOptions: {} };
  const defaults = {
    site: {
      brand: "RAN Studios",
      tagline: "Photography with feeling.",
      email: "hello@ranstudios.com",
      whatsapp: "https://wa.me/233240610844?text=",
      defaultTheme: "system",
      copyright: "© 2026 RAN Studios",
      comingSoonLabel: "Coming soon",
      instagram: "",
      behance: "",
      vimeo: ""
    },
    navigation: {
      home: "Home",
      services: "Services",
      packages: "Packages",
      about: "About",
      journal: "Journal",
      booking: "Book a session"
    },
    home: {
      eyebrow: "Available for select commissions",
      titleFirst: "Stories worth",
      titleSecond: "remembering.",
      copy: "Editorial portraiture and visual storytelling for people, places, and brands with something meaningful to say.",
      noteTitle: "Honest moments.",
      noteSecond: "Lasting images."
    },
    servicePage: {
      eyebrow: "Photography for the moments that matter",
      titleFirst: "Our",
      titleSecond: "Services.",
      description: "Portraits, fashion stories, weddings, and events — photographed with feeling and care.",
      noticeEnabled: true,
      notice: "We’re putting the finishing touches on this page. In the meantime, explore our packages or book a session.",
      sectionTitle: "Find your kind of story",
      sectionKicker: "01 — What we photograph",
      galleryKicker: "02 — Selected stories",
      galleryTitle: "A little of what we do",
      sectionIntro: "Every session is thoughtfully planned around you, your people, and the moments worth keeping."
    },
    packagePage: {
      eyebrow: "Thoughtful options for every story",
      titleFirst: "Our",
      titleSecond: "Packages.",
      description: "Explore the details, find the right fit, and make the experience your own.",
      sectionTitle: "Made for your moment"
    },
    bookingPage: {
      eyebrow: "Start a conversation",
      titleFirst: "Let’s make",
      titleSecond: "something memorable.",
      heading: "Have a story in mind?",
      intro: "Choose a service, share a few details, and request a date. We’ll confirm availability and details with you personally.",
      note: "Your selected date is a request only; it is not reserved until RAN Studios confirms.",
      datePlaceholder: "Choose a date to request.",
      submit: "Preview my booking",
      timePlaceholder: "Select a time",
      timeSlots: ["Morning (9 am–12 pm)", "Afternoon (12 pm–4 pm)", "Evening (4 pm–7 pm)", "Flexible / event schedule"],
      servicePlaceholder: "Select a service",
      packagePlaceholder: "Select a package",
      packageServicePlaceholder: "Select a service first",
      previewIntro: "Please check your details. This is a request only; your date is not confirmed until RAN Studios confirms availability.",
      screenshotNote: "Take a screenshot of this preview, then attach it in WhatsApp before sending your request.",
      whatsappButton: "Continue to WhatsApp",
      whatsappDisabled: "WhatsApp link coming soon",
      whatsappNote: "The studio’s WhatsApp contact link will be added here when it’s available.",
      whatsappReadyNote: "WhatsApp will open with your booking details. Attach the screenshot before sending.",
      whatsappInvalidNote: "The WhatsApp contact link is not valid yet. Please contact the studio directly.",
      serviceLabel: "Service",
      packageLabel: "Package",
      eventTypeLabel: "What kind of event?",
      nameLabel: "Your name",
      emailLabel: "Email address",
      phoneLabel: "Phone number",
      locationLabel: "Event location",
      messageLabel: "Tell us about your plans",
      timeLabel: "Preferred start time"
    },
    services: [
      { id: "portrait", category: "Portraits", title: "Portrait & photoshoot", description: "Personal, milestone, and lifestyle portraits shaped around your character and style.", image: "IMG_0054.jpg", alt: "Expressive outdoor portrait", linkLabel: "Explore portrait packages" },
      { id: "fashion", category: "Creative commissions", title: "Fashion & editorial", description: "Distinctive imagery for creatives, designers, campaigns, and visual stories.", image: "IMG_0064.jpg", alt: "Fashion portrait in an editorial setting", linkLabel: "Plan an editorial shoot" },
      { id: "wedding", category: "Weddings", title: "Wedding photography", description: "Honest, artful coverage of the people and moments that make your day yours.", image: "IMG_0432.jpg", alt: "Bride holding a white wedding bouquet", linkLabel: "Explore wedding packages" },
      { id: "event", category: "Gatherings", title: "Events & celebrations", description: "Warm, energetic coverage for intimate celebrations and meaningful gatherings.", image: "IMG_7205.jpg", alt: "Groom at a wedding celebration", linkLabel: "Plan event coverage" }
    ],
    projects: [
      { title: "A new chapter", category: "Portrait / Celebration", place: "Portrait session", image: "IMG_0054.jpg", alt: "Portrait in a red suit outdoors" },
      { title: "In her element", category: "Portrait / Editorial", place: "Portrait session", image: "IMG_0064.jpg", alt: "Portrait seated on a sofa" },
      { title: "Her moment", category: "Portrait / Milestone", place: "Portrait session", image: "IMG_0075.jpg", alt: "Close-up portrait in ceremonial dress" }
    ],
    packages: clone(packageDefaults.packages),
    addons: clone(packageDefaults.addons),
    bookingOptions: clone(packageDefaults.bookingOptions),
    about: {
      noticeEnabled: true,
      notice: "We’re putting the finishing touches on this page. In the meantime, explore our packages or book a session.",
      eyebrow: "The person behind the camera",
      sectionKicker: "01 — Our approach",
      titleFirst: "A thoughtful",
      titleSecond: "way of seeing.",
      approachTitle: "I photograph the honest moments in between.",
      approach: "My work is grounded in natural light, thoughtful direction, and a quiet observance of character. The result is imagery that feels considered, intimate, and entirely yours.",
      image: "IMG_0069.jpg",
      imageAlt: "Portrait in a black robe",
      quote: "“The frame is only the beginning. The feeling is what stays.”",
      quoteBy: "RAN — Founder & Photographer",
      ctaTitle: "Have a story in mind?"
    },
    journal: {
      noticeEnabled: true,
      notice: "We’re putting the finishing touches on this page. In the meantime, explore our packages or book a session.",
      eyebrow: "Notes, ideas, and inspiration",
      titleFirst: "Notes from",
      titleSecond: "the field.",
      heading: "Stories behind the images",
      sectionKicker: "01 — The journal",
      intro: "A few thoughts on photography, preparation, and the moments that make a frame feel alive.",
      articles: [
        { image: "IMG_0059.jpg", alt: "Portrait in a red suit", category: "Field Notes — 6 min read", title: "The patience behind a single frame", linkLabel: "Plan a portrait session", link: "booking.html" },
        { image: "IMG_0071.jpg", alt: "Portrait in a graduation robe", category: "Process — 4 min read", title: "How to prepare for an editorial shoot", linkLabel: "Explore our services", link: "services.html" }
      ]
    },
    hero: "IMG_0054.jpg"
  };

  const migrateImagePath = path => {
    if (typeof path !== "string") return path;
    return path
      .replace(/^Assets\/Portriat\//, "")
      .replace(/^Assets\/Thumbnail\//, "")
      .replace(/^Photography\/Portrait\//, "")
      .replace(/^Photography\/Thumbnail\//, "");
  };
  const migrateImages = data => {
    data.hero = migrateImagePath(data.hero);
    ["services", "projects", "packages", "journal.articles"].forEach(path => {
      const [key, nested] = path.split(".");
      const items = nested ? data[key]?.[nested] : data[key];
      if (Array.isArray(items)) items.forEach(item => { item.image = migrateImagePath(item.image); });
    });
    data.about.image = migrateImagePath(data.about.image);
    return data;
  };
  const migrateNoticeCopy = data => {
    const previousCopy = "We’re still preparing this page. You can browse packages and request a shoot in the meantime.";
    const updatedCopy = "We’re putting the finishing touches on this page. In the meantime, explore our packages or book a session.";
    ["servicePage", "about", "journal"].forEach(page => {
      if (data[page].notice === previousCopy) data[page].notice = updatedCopy;
    });
    return data;
  };
  const read = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!saved || typeof saved !== "object" || Array.isArray(saved)) return clone(defaults);
      return migrateNoticeCopy(migrateImages(mergeKnown(defaults, saved)));
    } catch (error) {
      console.error("Saved site content could not be read; showing the defaults.", error);
      return clone(defaults);
    }
  };
  const write = value => localStorage.setItem(KEY, JSON.stringify(value));
  window.RanContent = { key: KEY, defaults, read, write, clone };

  const getPath = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
  const renderNotice = (selector, enabled, message) => {
    const notice = document.querySelector(selector);
    if (!notice) return;
    notice.hidden = !enabled;
    const main = notice.closest("main");
    if (main) {
      main.classList.toggle("coming-soon-page", enabled);
      Array.from(main.children).forEach(section => {
        if (section !== notice) section.hidden = enabled;
      });
    }
    const copy = notice.querySelector(".coming-soon-copy");
    if (copy) copy.textContent = message;
  };
  const serviceHref = id => id === "portrait" || id === "wedding"
    ? `packages.html?category=${encodeURIComponent(id)}`
    : `booking.html?service=${encodeURIComponent(id)}`;
  const renderServices = services => {
    const grid = document.querySelector("#service-list");
    if (!grid) return;
    grid.replaceChildren();
    services.forEach((service, index) => {
      const article = document.createElement("article");
      article.className = "service-feature";
      const imageLink = document.createElement("a");
      imageLink.className = "service-feature-image skeleton-media";
      imageLink.href = serviceHref(service.id);
      imageLink.setAttribute("aria-label", service.title);
      const image = document.createElement("img");
      image.src = service.image;
      image.alt = service.alt || service.title;
      image.loading = "lazy";
      const number = document.createElement("span");
      number.textContent = String(index + 1).padStart(2, "0");
      imageLink.append(image, number);
      const copy = document.createElement("div");
      copy.className = "service-feature-copy";
      const category = document.createElement("p");
      category.className = "service-number";
      category.textContent = service.category;
      const heading = document.createElement("h3");
      heading.textContent = service.title;
      const description = document.createElement("p");
      description.textContent = service.description;
      const link = document.createElement("a");
      link.className = "text-link dark";
      link.href = serviceHref(service.id);
      link.append(document.createTextNode(service.linkLabel || "Learn more"));
      const arrow = document.createElement("span");
      arrow.textContent = " ↗";
      link.append(arrow);
      copy.append(category, heading, description, link);
      article.append(imageLink, copy);
      grid.append(article);
      image.addEventListener("load", () => imageLink.classList.add("is-loaded"), { once: true });
      image.addEventListener("error", () => imageLink.classList.add("is-loaded"), { once: true });
      if (image.complete) imageLink.classList.add("is-loaded");
    });
  };
  const renderProjects = projects => {
    const gallery = document.querySelector("#gallery");
    if (!gallery) return;
    gallery.replaceChildren();
    projects.forEach((project, index) => {
      const card = document.createElement("article");
      card.className = `project skeleton-media${index === 0 ? " project-large" : ""}`;
      const link = document.createElement("a");
      link.href = "booking.html";
      link.setAttribute("aria-label", `Request a session: ${project.title}`);
      const image = document.createElement("img");
      image.src = project.image;
      image.alt = project.alt || project.title;
      image.loading = "lazy";
      const meta = document.createElement("div");
      meta.className = "project-meta";
      const category = document.createElement("p");
      category.textContent = project.category;
      const title = document.createElement("h3");
      title.textContent = project.title;
      const place = document.createElement("span");
      place.textContent = project.place;
      meta.append(category, title, place);
      link.append(image, meta);
      card.append(link);
      gallery.append(card);
      image.addEventListener("load", () => card.classList.add("is-loaded"), { once: true });
      image.addEventListener("error", () => card.classList.add("is-loaded"), { once: true });
      if (image.complete) card.classList.add("is-loaded");
    });
  };
  const renderJournal = articles => {
    const grid = document.querySelector("#journal-grid");
    if (!grid) return;
    grid.replaceChildren();
    articles.forEach(articleData => {
      const article = document.createElement("article");
      const image = document.createElement("img");
      image.src = articleData.image;
      image.alt = articleData.alt || articleData.title;
      image.loading = "lazy";
      const category = document.createElement("p");
      category.textContent = articleData.category;
      const heading = document.createElement("h3");
      heading.textContent = articleData.title;
      const link = document.createElement("a");
      link.href = safeHref(articleData.link || "booking.html");
      link.setAttribute("aria-label", articleData.linkLabel || articleData.title);
      link.textContent = articleData.linkLabel || "Read more";
      article.append(image, category, heading, link);
      grid.append(article);
    });
  };
  const render = () => {
    const data = read();
    const storedTheme = localStorage.getItem("ran-studios-theme");
    const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.dataset.theme = storedTheme === "dark" || storedTheme === "light"
      ? storedTheme
      : data.site.defaultTheme === "system" ? preferredTheme : data.site.defaultTheme;
    document.documentElement.style.setProperty("--hero-image", `url("${data.hero}")`);
    document.querySelectorAll("[data-content]").forEach(element => {
      const value = getPath(data, element.dataset.content);
      if (value !== undefined) element.textContent = value;
    });
    const [brandFirst, ...brandRest] = data.site.brand.trim().split(/\s+/);
    document.querySelectorAll(".brand-name").forEach(element => {
      element.querySelector(".brand-first").textContent = brandFirst || "";
      const second = element.querySelector(".brand-second");
      second.textContent = brandRest.join(" ");
      second.hidden = brandRest.length === 0;
    });
    document.querySelectorAll("footer > p").forEach(element => { element.textContent = data.site.tagline; });
    document.querySelectorAll("footer small").forEach(element => { element.textContent = data.site.copyright; });
    document.querySelectorAll(".coming-soon-label").forEach(element => { element.textContent = data.site.comingSoonLabel; });
    document.querySelectorAll(".footer-links a").forEach((link, index) => {
      const key = ["instagram", "behance", "vimeo"][index];
      link.href = safeHref(data.site[key] || "#");
      link.hidden = !data.site[key];
    });
    document.querySelectorAll(".booking-email").forEach(link => {
      link.href = `mailto:${data.site.email}`;
      link.textContent = `${data.site.email} ↗`;
    });
    const bookingForm = document.querySelector("#booking-form");
    if (bookingForm) {
      bookingForm.dataset.whatsappUrl = data.site.whatsapp;
      const serviceSelect = bookingForm.querySelector("#booking-service");
      if (serviceSelect) {
        const selected = serviceSelect.value;
        serviceSelect.replaceChildren(new Option(data.bookingPage.servicePlaceholder, ""));
        data.services.forEach(service => serviceSelect.add(new Option(service.title, service.id)));
        serviceSelect.value = selected;
      }
      const timeSelect = bookingForm.querySelector("#booking-time");
      if (timeSelect) {
        const selected = timeSelect.value;
        timeSelect.replaceChildren(new Option(data.bookingPage.timePlaceholder, ""));
        data.bookingPage.timeSlots.forEach(time => timeSelect.add(new Option(time, time)));
        timeSelect.value = selected;
      }
    }
    renderNotice('[data-coming-soon-page="services"]', data.servicePage.noticeEnabled, data.servicePage.notice);
    renderNotice('[data-coming-soon-page="about"]', data.about.noticeEnabled, data.about.notice);
    renderNotice('[data-coming-soon-page="journal"]', data.journal.noticeEnabled, data.journal.notice);
    renderServices(data.services);
    renderJournal(data.journal.articles);
    renderProjects(data.projects);
    const aboutImage = document.querySelector("[data-about-image]");
    if (aboutImage) {
      aboutImage.src = data.about.image;
      aboutImage.alt = data.about.imageAlt;
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();

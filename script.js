const storedTheme = localStorage.getItem("ran-studios-theme");
const configuredTheme = window.RanContent?.read().site.defaultTheme || "system";
const preferredTheme = configuredTheme === "light" || configuredTheme === "dark"
  ? configuredTheme
  : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
const initialTheme = storedTheme === "dark" || storedTheme === "light" ? storedTheme : preferredTheme;
document.documentElement.dataset.theme = initialTheme;

const existingThemeToggle = document.querySelector(".theme-toggle");
if (!existingThemeToggle) {
  const themeToggle = document.createElement("button");
  themeToggle.type = "button";
  themeToggle.className = "theme-toggle";
  themeToggle.setAttribute("aria-label", initialTheme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  themeToggle.setAttribute("aria-pressed", String(initialTheme === "dark"));
  themeToggle.textContent = initialTheme === "dark" ? "☀" : "◐";
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("ran-studios-theme", nextTheme);
    themeToggle.setAttribute("aria-pressed", String(nextTheme === "dark"));
    themeToggle.setAttribute("aria-label", nextTheme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    themeToggle.textContent = nextTheme === "dark" ? "☀" : "◐";
  });
  document.body.append(themeToggle);
}

const watchSkeletonImage = image => {
  const media = image.closest(".skeleton-media");
  if (!media) return;
  const revealImage = () => media.classList.add("is-loaded");
  if (image.complete) {
    revealImage();
    return;
  }
  image.addEventListener("load", revealImage, { once: true });
  image.addEventListener("error", revealImage, { once: true });
};

document.querySelectorAll(".skeleton-media img").forEach(watchSkeletonImage);

const nav = document.querySelector(".nav-wrap");
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

const updateNavigation = () => {
  nav.classList.toggle("scrolled", window.scrollY > 80);
};
window.addEventListener("scroll", updateNavigation);
updateNavigation();

const setMenuOpen = open => {
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  navLinks?.classList.toggle("mobile-open", open);
};

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  setMenuOpen(!open);
});
navLinks?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => setMenuOpen(false));
});
document.addEventListener("click", event => {
  if (menuButton.getAttribute("aria-expanded") === "true" && !nav.contains(event.target)) {
    setMenuOpen(false);
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuButton.focus();
  }
});

document.querySelectorAll(".package-choose").forEach(button => {
  button.addEventListener("click", () => {
    const bookingUrl = new URL("booking.html", window.location.href);
    bookingUrl.searchParams.set("service", button.dataset.service);
    bookingUrl.searchParams.set("package", button.dataset.package);
    window.location.href = bookingUrl.href;
  });
});

const packageCatalogue = document.querySelector("#package-grid");

if (packageCatalogue) {
  const imageSets = [
    "IMG_0054.jpg",
    "IMG_0064.jpg",
    "IMG_0071.jpg",
    "IMG_0075.jpg"
  ];
  const weddingImages = [
    "IMG_0432.jpg",
    "IMG_7205.jpg",
    "IMG_0854.jpg",
    "D51A9825.jpg"
  ];

  const legacyWeddingAddons = [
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
  const legacyPortraitAddons = [
    ["Additional outfit", 100],
    ["Additional location", 200],
    ["Additional premium retouched photo", 50],
    ["Rush editing", 500],
    ["16 × 20 framed portrait", 500]
  ];

  const legacyPackages = [
    {
      id: "essential", category: "wedding", name: "Essential", level: "Essential", price: 3500,
      image: weddingImages[0], description: "For couples who want their key wedding moments beautifully documented.",
      highlights: ["Up to 6 hours coverage", "1 professional photographer", "250+ edited photographs", "15 premium retouched photographs"],
      coverage: "Up to 6 hours", photographers: "1 photographer", edited: "250+", retouched: "15", albums: "—", frames: "—",
      inclusions: ["Wedding day photography coverage — up to 6 hours", "1 professional photographer", "250+ professionally edited photographs", "15 premium retouched images", "Couple portraits", "Family and group photographs", "Digital delivery via online gallery", "Complimentary pre-wedding consultation"]
    },
    {
      id: "classic-wedding", category: "wedding", name: "Classic", level: "Popular", price: 5500,
      image: weddingImages[1], popular: true, description: "A complete wedding photography experience from preparation to celebration.",
      highlights: ["Up to 10 hours coverage", "2 photography team members", "Pre-wedding photoshoot", "Premium photo album"],
      coverage: "Up to 10 hours", photographers: "Lead + assistant", edited: "400+", retouched: "25", albums: "A4 premium", frames: "1 × 16 × 20",
      inclusions: ["Wedding day photography coverage — up to 10 hours", "1 lead photographer + 1 assistant photographer", "Bride and groom preparation coverage", "Ceremony and reception coverage", "400+ professionally edited photographs", "25 premium retouched images", "Pre-wedding photoshoot", "A4 premium photo album", "1 framed wedding portrait — 16 × 20 inches", "Digital delivery via online gallery", "Complimentary consultation and photography timeline"]
    },
    {
      id: "signature-wedding", category: "wedding", name: "Signature", level: "Premium", price: 8500,
      image: weddingImages[2], description: "Designed for couples who want their entire wedding story captured with exceptional detail.",
      highlights: ["Up to 12 hours coverage", "2 professional photographers", "40 premium retouched images", "Premium album and framed portraits"],
      coverage: "Up to 12 hours", photographers: "2 photographers", edited: "600+", retouched: "40", albums: "Premium A4", frames: "2 × 16 × 20, 1 × 20 × 24",
      inclusions: ["Full wedding day photography coverage — up to 12 hours", "2 professional photographers", "Bride and groom preparation coverage", "Engagement ceremony coverage, where applicable", "Wedding ceremony and reception", "600+ professionally edited photographs", "40 premium retouched images", "Pre-wedding photoshoot", "Premium A4 photo album", "2 framed portraits — 16 × 20 inches", "1 framed portrait — 20 × 24 inches", "Couple's private online gallery", "USB delivery", "Complimentary wedding photography consultation", "Priority editing and delivery"]
    },
    {
      id: "luxury-wedding", category: "wedding", name: "Luxury", level: "Luxury", price: 12500,
      image: weddingImages[3], description: "A premium, full-service photography experience for a wedding that deserves no compromise.",
      highlights: ["2 lead photographers", "Dedicated photography assistant", "Full-day coverage", "Premium album and multiple framed portraits"],
      coverage: "Full day", photographers: "2 leads + assistant", edited: "800+", retouched: "60", albums: "Premium custom", frames: "2 × 20 × 24, 1 × 24 × 30",
      inclusions: ["Full-day wedding photography coverage", "2 lead photographers", "Dedicated photography assistant", "Bride and groom preparation", "Engagement ceremony", "Wedding ceremony and reception", "800+ professionally edited photographs", "60 premium retouched images", "Pre-wedding photoshoot", "Premium custom photo album", "2 framed portraits — 20 × 24 inches", "1 framed portrait — 24 × 30 inches", "USB with final photographs", "Private online gallery", "Same-day sneak peek of selected photographs", "Priority editing and delivery", "Dedicated photography planning consultation"]
    },
    {
      id: "mini", category: "portrait", name: "Mini", level: "Essential", price: 350,
      image: imageSets[0], description: "Simple, beautiful portraits without a lengthy session.",
      highlights: ["30-minute session", "1 outfit", "5 edited photos"],
      coverage: "30 minutes", photographers: "1 photographer", edited: "5", retouched: "2", albums: "—", frames: "—",
      inclusions: ["30-minute session", "1 outfit", "Studio or outdoor location", "5 professionally edited photographs", "2 premium retouched images", "Digital delivery"]
    },
    {
      id: "classic-portrait", category: "portrait", name: "Classic", level: "Popular", price: 550,
      image: imageSets[1], description: "Perfect for birthdays, graduation, personal portraits and lifestyle photography.",
      highlights: ["1-hour session", "Up to 2 outfit changes", "10 edited photographs"],
      coverage: "1 hour", photographers: "1 photographer", edited: "10", retouched: "5", albums: "—", frames: "—",
      inclusions: ["1-hour photoshoot", "Up to 2 outfit changes", "Studio or outdoor session", "10 professionally edited photographs", "5 premium retouched photographs", "Complimentary posing guidance", "Digital delivery"]
    },
    {
      id: "signature-portrait", category: "portrait", name: "Signature", level: "Premium", price: 900,
      image: imageSets[2], description: "For clients who want a variety of looks and premium-quality portraits.",
      highlights: ["1 hour 30 minutes", "Up to 3 outfits", "15 edited photographs"],
      coverage: "1 hour 30 minutes", photographers: "1 photographer", edited: "15", retouched: "8", albums: "—", frames: "1 × 8 × 10",
      inclusions: ["1 hour 30 minutes session", "Up to 3 outfit changes", "Studio or outdoor location", "15 professionally edited photographs", "8 premium retouched images", "Creative lighting setup", "Posing and styling guidance", "1 complimentary 8 × 10-inch print", "Digital delivery"]
    },
    {
      id: "luxury-editorial", category: "portrait", name: "Luxury Editorial", level: "Luxury", price: 1500,
      image: imageSets[3], description: "A premium creative photoshoot for personal branding, fashion, milestones or portfolio development.",
      highlights: ["2-hour session", "Up to 4 outfits", "25 edited photographs", "1 framed portrait"],
      coverage: "2 hours", photographers: "1 photographer", edited: "25", retouched: "12", albums: "—", frames: "1 × 16 × 20",
      inclusions: ["2-hour photoshoot", "Up to 4 outfit changes", "Studio and/or outdoor locations", "25 professionally edited photographs", "12 premium retouched images", "Creative concept planning", "Professional posing direction", "Multiple lighting setups", "1 complimentary 16 × 20-inch framed portrait", "Private digital gallery", "Priority editing"]
    }
  ];

  const contentData = window.RanContent.read();
  const packages = contentData.packages.length ? contentData.packages : legacyPackages;
  const weddingAddons = contentData.addons.wedding || legacyWeddingAddons;
  const portraitAddons = contentData.addons.portrait || legacyPortraitAddons;
  const requestedCategory = new URLSearchParams(window.location.search).get("category");
  let activeCategory = requestedCategory === "portrait" ? "portrait" : "wedding";
  let lastFocused = null;

  const formatPrice = price => `GH₵ ${price.toLocaleString("en-US")}`;
  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  const renderCards = category => {
    activeCategory = category;
    packageCatalogue.replaceChildren();
    packages.filter(item => item.category === category && item.enabled !== false).forEach(item => {
      const card = document.createElement("article");
      card.className = `package-card${item.popular ? " featured" : ""}`;
      card.innerHTML = `
        ${item.popular ? '<span class="popular-badge">Most popular</span>' : ""}
        <div class="package-cover skeleton-media"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)} photography package" loading="lazy" /><span class="package-level">${escapeHtml(item.level)}</span></div>
        <div class="package-body">
          <p class="package-category">${category === "wedding" ? "Wedding photography" : "Portrait & photoshoot"}</p>
          <h3>${escapeHtml(item.name)}</h3>
          <p class="package-price">${formatPrice(item.price)}</p>
          <p class="package-description">${escapeHtml(item.description)}</p>
          <ul class="package-highlights">${(item.highlights || []).map(highlight => `<li>${escapeHtml(highlight)}</li>`).join("")}</ul>
          <button class="explore-package" type="button" data-package-id="${escapeHtml(item.id)}">Explore this package <span aria-hidden="true">→</span></button>
        </div>`;
      packageCatalogue.append(card);
      watchSkeletonImage(card.querySelector(".package-cover img"));
    });
  };

  const closeModal = modal => {
    modal.hidden = true;
    document.body.style.overflow = "";
    lastFocused?.focus();
  };

  const openPackageModal = item => {
    lastFocused = document.activeElement;
    const existing = document.querySelector(".package-modal");
    if (existing) existing.remove();
    const addons = item.category === "wedding" ? weddingAddons : portraitAddons;
    const categoryLabel = item.category === "wedding" ? "Wedding photography" : "Portrait & photoshoot";
    const modal = document.createElement("div");
    modal.className = "package-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", `${item.name} package details`);
    modal.innerHTML = `
      <div class="modal-shell">
        <button class="modal-close" type="button" aria-label="Close package details">×</button>
        <div class="modal-layout">
          <div class="modal-image"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)} photography" /></div>
          <div class="modal-details">
            <p class="package-category">${categoryLabel} · ${escapeHtml(item.level)}</p>
            <h3>${escapeHtml(item.name)}</h3>
            <p class="modal-price">${formatPrice(item.price)}</p>
            <p class="modal-description">${escapeHtml(item.description)}</p>
            <ul class="modal-inclusions">${(item.inclusions || []).map(inclusion => `<li>${escapeHtml(inclusion)}</li>`).join("")}</ul>
            <div class="extras-box">
              <h4>Personalize with extras</h4>
              <div class="extras-list">${addons.map(([name, cost]) => `
                <label class="extra-option"><input type="checkbox" value="${Number(cost)}" data-extra-name="${escapeHtml(name)}" />${escapeHtml(name)}<strong>+ GH₵ ${Number(cost).toLocaleString("en-US")}</strong></label>`).join("")}</div>
            </div>
            <div class="estimate-row"><span>Booking estimate</span><strong id="package-estimate">${formatPrice(item.price)}</strong></div>
            <button class="button button-dark modal-book" type="button" data-category="${escapeHtml(item.category)}" data-package="${escapeHtml(item.name)}" data-price="${Number(item.price)}">Make a booking <span>↗</span></button>
          </div>
        </div>
      </div>`;
    document.body.append(modal);
    document.body.style.overflow = "hidden";

    const estimate = modal.querySelector("#package-estimate");
    const updateEstimate = () => {
      const extraTotal = [...modal.querySelectorAll(".extra-option input:checked")]
        .reduce((total, input) => total + Number(input.value), 0);
      const total = item.price + extraTotal;
      estimate.textContent = formatPrice(total);
      modal.querySelector(".modal-book").dataset.price = String(total);
    };
    modal.querySelectorAll(".extra-option input").forEach(input => input.addEventListener("change", updateEstimate));
    modal.querySelector(".modal-close").addEventListener("click", () => closeModal(modal));
    modal.addEventListener("click", event => { if (event.target === modal) closeModal(modal); });
    modal.querySelector(".modal-book").addEventListener("click", event => {
      const button = event.currentTarget;
      const selectedExtras = [...modal.querySelectorAll(".extra-option input:checked")].map(input => input.dataset.extraName);
      const bookingUrl = new URL("booking.html", window.location.href);
      bookingUrl.searchParams.set("service", button.dataset.category);
      bookingUrl.searchParams.set("package", button.dataset.package);
      bookingUrl.searchParams.set("price", button.dataset.price);
      if (selectedExtras.length) bookingUrl.searchParams.set("extras", selectedExtras.join(", "));
      window.location.href = bookingUrl.href;
    });
    modal.querySelector(".modal-close").focus();
  };

  const openComparison = () => {
    lastFocused = document.activeElement;
    const existing = document.querySelector(".compare-modal");
    if (existing) existing.remove();
    const modal = document.createElement("div");
    modal.className = "compare-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Compare photography packages");
    modal.innerHTML = `
      <div class="compare-shell">
        <button class="modal-close" type="button" aria-label="Close comparison">×</button>
        <h3>Compare packages</h3>
        <div class="compare-picker">${packages.filter(item => item.enabled !== false && ["wedding", "portrait"].includes(item.category)).map(item => `
          <label><input type="checkbox" value="${escapeHtml(item.id)}" ${item.category === "wedding" && ["essential", "classic-wedding", "signature-wedding"].includes(item.id) ? "checked" : ""} /> ${item.category === "wedding" ? "Wedding" : "Portrait"} · ${escapeHtml(item.name)}</label>`).join("")}</div>
        <div class="compare-results"></div>
      </div>`;
    document.body.append(modal);
    document.body.style.overflow = "hidden";
    const renderComparison = () => {
      const checked = [...modal.querySelectorAll(".compare-picker input:checked")];
      if (checked.length > 3) {
        checked[3].checked = false;
      }
      const selected = [...modal.querySelectorAll(".compare-picker input:checked")].map(input => packages.find(item => item.id === input.value));
      const rows = [
        ["Price", "price"], ["Coverage duration", "coverage"], ["Photographers", "photographers"],
        ["Edited images", "edited"], ["Retouched images", "retouched"], ["Albums", "albums"], ["Frames", "frames"]
      ];
      const results = modal.querySelector(".compare-results");
      results.innerHTML = selected.length
        ? `<table class="compare-table"><thead><tr><th>Feature</th>${selected.map(item => `<th>${item.category === "wedding" ? "Wedding" : "Portrait"} · ${escapeHtml(item.name)}</th>`).join("")}</tr></thead><tbody>${rows.map(([label, key]) => `<tr><td>${label}</td>${selected.map(item => `<td>${escapeHtml(key === "price" ? formatPrice(item.price) : item[key])}</td>`).join("")}</tr>`).join("")}</tbody></table>`
        : "<p>Select at least one package to compare.</p>";
    };
    modal.querySelectorAll(".compare-picker input").forEach(input => input.addEventListener("change", () => {
      const checked = [...modal.querySelectorAll(".compare-picker input:checked")];
      if (checked.length > 3) input.checked = false;
      renderComparison();
    }));
    modal.querySelector(".modal-close").addEventListener("click", () => closeModal(modal));
    modal.addEventListener("click", event => { if (event.target === modal) closeModal(modal); });
    renderComparison();
    modal.querySelector(".modal-close").focus();
  };

  packageCatalogue.addEventListener("click", event => {
    const button = event.target.closest("[data-package-id]");
    if (!button) return;
    openPackageModal(packages.find(item => item.id === button.dataset.packageId));
  });
  document.querySelectorAll(".package-tabs button").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".package-tabs button").forEach(other => other.setAttribute("aria-selected", "false"));
      tab.setAttribute("aria-selected", "true");
      packageCatalogue.setAttribute("aria-labelledby", tab.id);
      renderCards(tab.dataset.category);
    });
  });
  document.querySelector("#open-compare")?.addEventListener("click", openComparison);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      document.querySelectorAll(".package-modal, .compare-modal").forEach(modal => { if (!modal.hidden) closeModal(modal); });
    }
  });
  const initialTab = document.querySelector(`.package-tabs button[data-category="${activeCategory}"]`);
  if (initialTab) {
    document.querySelectorAll(".package-tabs button").forEach(tab => {
      tab.setAttribute("aria-selected", String(tab === initialTab));
    });
    packageCatalogue.setAttribute("aria-labelledby", initialTab.id);
  }
  renderCards(activeCategory);
}

const bookingForm = document.querySelector("#booking-form");
const serviceSelect = document.querySelector("#booking-service");
const packageSelect = document.querySelector("#booking-package");
const eventTypeField = document.querySelector("#event-type-field");
const eventTypeInput = document.querySelector("#event-type");
const calendarDays = document.querySelector("#calendar-days");
const calendarMonth = document.querySelector("#calendar-month");
const selectedDateText = document.querySelector("#selected-date");
const bookingResult = document.querySelector("#booking-result");

if (bookingForm && serviceSelect && packageSelect && calendarDays) {
  const currentContent = window.RanContent.read();
  const bookingCopy = currentContent.bookingPage;
  const packageOptions = {
    ...currentContent.bookingOptions,
    portrait: currentContent.packages.filter(item => item.category === "portrait" && item.enabled !== false).map(item => item.name),
    wedding: currentContent.packages.filter(item => item.category === "wedding" && item.enabled !== false).map(item => item.name)
  };
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let visibleMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  let selectedDate = null;

  const dateKey = date => [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");

  const renderCalendar = () => {
    const year = visibleMonth.getFullYear();
    const month = visibleMonth.getMonth();
    calendarMonth.textContent = visibleMonth.toLocaleDateString(undefined, { month: "long", year: "numeric" });
    calendarDays.replaceChildren();

    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    for (let blank = 0; blank < firstWeekday; blank += 1) {
      const empty = document.createElement("span");
      empty.className = "calendar-empty";
      empty.setAttribute("aria-hidden", "true");
      calendarDays.append(empty);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = new Date(year, month, day);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "calendar-day";
      button.textContent = String(day);
      button.setAttribute("aria-label", date.toLocaleDateString(undefined, { dateStyle: "full" }));
      button.disabled = date < today;
      if (selectedDate && dateKey(date) === dateKey(selectedDate)) {
        button.classList.add("is-selected");
        button.setAttribute("aria-pressed", "true");
      } else {
        button.setAttribute("aria-pressed", "false");
      }
      button.addEventListener("click", () => {
        selectedDate = date;
        selectedDateText.textContent = `Requested date: ${date.toLocaleDateString(undefined, { dateStyle: "long" })}`;
        bookingResult.replaceChildren();
        renderCalendar();
      });
      calendarDays.append(button);
    }

    document.querySelector("#calendar-prev").disabled =
      year === today.getFullYear() && month === today.getMonth();
  };

  const updatePackages = () => {
    const options = packageOptions[serviceSelect.value] || [];
    packageSelect.replaceChildren(new Option(options.length ? bookingCopy.packagePlaceholder : bookingCopy.packageServicePlaceholder, ""));
    options.forEach(name => packageSelect.add(new Option(name, name)));
    packageSelect.disabled = options.length === 0;
    const isEvent = serviceSelect.value === "event";
    eventTypeField.hidden = !isEvent;
    eventTypeInput.required = isEvent;
    bookingResult.replaceChildren();
  };

  const requestedService = new URLSearchParams(window.location.search).get("service");
  const requestedPackage = new URLSearchParams(window.location.search).get("package");
  const requestedPrice = new URLSearchParams(window.location.search).get("price");
  const requestedExtras = new URLSearchParams(window.location.search).get("extras");
  if (requestedService && packageOptions[requestedService]) {
    serviceSelect.value = requestedService;
    updatePackages();
    if (requestedPackage && packageOptions[requestedService].includes(requestedPackage)) {
      packageSelect.value = requestedPackage;
    }
  }
  if (requestedPrice) {
    const estimate = document.createElement("p");
    estimate.className = "booking-estimate";
    estimate.textContent = `Selected package estimate: GH₵ ${Number(requestedPrice).toLocaleString("en-US")}`;
    bookingForm.prepend(estimate);
  }
  if (requestedExtras) {
    const extrasField = document.createElement("textarea");
    extrasField.hidden = true;
    extrasField.name = "extras";
    extrasField.value = requestedExtras;
    bookingForm.append(extrasField);
  }

  serviceSelect.addEventListener("change", updatePackages);
  document.querySelector("#calendar-prev").addEventListener("click", () => {
    visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1);
    renderCalendar();
  });
  document.querySelector("#calendar-next").addEventListener("click", () => {
    visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1);
    renderCalendar();
  });
  bookingForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!selectedDate) {
      selectedDateText.textContent = "Please choose a date for your request.";
      calendarDays.querySelector("button:not(:disabled)")?.focus();
      return;
    }

    const data = new FormData(bookingForm);
    const serviceName = serviceSelect.options[serviceSelect.selectedIndex].text;
    const packageName = packageSelect.options[packageSelect.selectedIndex].text;
    const dateLabel = selectedDate.toLocaleDateString(undefined, { dateStyle: "long" });
    const extras = String(data.get("extras") || "").trim();
    const price = Number(requestedPrice);
    const details = [
      ["Name", data.get("name")],
      ["Email", data.get("email")],
      ["Phone", data.get("phone")],
      ["Service", serviceName],
      ["Package", packageName],
      ...(serviceSelect.value === "event" ? [["Event type", data.get("eventType")]] : []),
      ["Requested date", dateLabel],
      ["Preferred time", data.get("time")],
      ["Event location", data.get("location")],
      ...(extras ? [["Selected extras", extras]] : []),
      ...(Number.isFinite(price) && requestedPrice ? [["Package estimate", `GH₵ ${price.toLocaleString("en-US")}`]] : []),
      ["Additional details", data.get("message") || "Not provided"]
    ].map(([label, value]) => [label, String(value || "Not provided")]);
    const message = [
      "Booking request — RAN Studios",
      ...details.map(([label, value]) => `${label}: ${value}`),
      "",
      "This is a booking request, not a confirmed reservation."
    ].join("\n");

    bookingResult.replaceChildren();
    const preview = document.createElement("section");
    preview.className = "booking-confirmation";
    preview.setAttribute("aria-labelledby", "booking-preview-heading");
    const heading = document.createElement("h3");
    heading.id = "booking-preview-heading";
    heading.tabIndex = -1;
    heading.textContent = "Your booking preview";
    const introduction = document.createElement("p");
    introduction.textContent = bookingCopy.previewIntro;
    const list = document.createElement("dl");
    list.className = "booking-preview-list";
    details.forEach(([label, value]) => {
      const term = document.createElement("dt");
      term.textContent = label;
      const description = document.createElement("dd");
      description.textContent = value;
      list.append(term, description);
    });
    const screenshotNote = document.createElement("p");
    screenshotNote.className = "booking-screenshot-note";
    screenshotNote.textContent = bookingCopy.screenshotNote;
    const whatsappButton = document.createElement("button");
    whatsappButton.type = "button";
    whatsappButton.className = "button button-dark booking-whatsapp";
    const whatsappNote = document.createElement("p");
    whatsappNote.className = "booking-whatsapp-note";
    whatsappButton.disabled = true;
    whatsappButton.textContent = bookingCopy.whatsappDisabled;
    whatsappNote.textContent = bookingCopy.whatsappNote;

    const configuredWhatsAppUrl = bookingForm.dataset.whatsappUrl.trim();
    if (configuredWhatsAppUrl) {
      try {
        const whatsappUrl = new URL(configuredWhatsAppUrl);
        const allowedHosts = ["wa.me", "api.whatsapp.com", "www.whatsapp.com"];
        if (whatsappUrl.protocol !== "https:" || !allowedHosts.includes(whatsappUrl.hostname)) {
          throw new Error("Use a secure WhatsApp click-to-chat URL.");
        }
        whatsappUrl.searchParams.set("text", message);
        whatsappButton.disabled = false;
        whatsappButton.textContent = bookingCopy.whatsappButton;
        whatsappNote.textContent = bookingCopy.whatsappReadyNote;
        whatsappButton.addEventListener("click", () => {
          window.open(whatsappUrl.href, "_blank", "noopener,noreferrer");
        });
      } catch (error) {
        console.error("The configured WhatsApp contact URL is invalid.", error);
        whatsappNote.textContent = bookingCopy.whatsappInvalidNote;
      }
    }

    preview.append(heading, introduction, list, screenshotNote, whatsappButton, whatsappNote);
    bookingResult.append(preview);
    heading.focus();
  });

  renderCalendar();
}

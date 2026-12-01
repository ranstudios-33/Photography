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

const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
if (heroSlides.length > 1) {
  const slideshowToggle = document.querySelector(".hero-slideshow-toggle");
  const currentSlideLabel = document.querySelector("[data-hero-current]");
  const totalSlidesLabel = document.querySelector("[data-hero-total]");
  const progress = document.querySelector(".hero-progress i");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let activeSlide = heroSlides.findIndex(slide => slide.classList.contains("is-active"));
  let paused = reducedMotion;
  let slideshowInterval = null;
  if (activeSlide < 0) activeSlide = 0;

  const updateSlideshowStatus = () => {
    const label = paused ? "Play slideshow" : "Pause slideshow";
    slideshowToggle.setAttribute("aria-label", label);
    slideshowToggle.setAttribute("title", label);
    slideshowToggle.setAttribute("aria-pressed", String(paused));
    slideshowToggle.textContent = paused ? "▶" : "Ⅱ";
  };
  const updateSlideshowPosition = () => {
    currentSlideLabel.textContent = String(activeSlide + 1).padStart(2, "0");
    totalSlidesLabel.textContent = String(heroSlides.length).padStart(2, "0");
    progress.style.width = `${((activeSlide + 1) / heroSlides.length) * 100}%`;
  };
  const advanceSlideshow = () => {
    heroSlides[activeSlide].classList.remove("is-active");
    activeSlide = (activeSlide + 1) % heroSlides.length;
    heroSlides[activeSlide].classList.add("is-active");
    updateSlideshowPosition();
  };
  const stopSlideshow = () => {
    window.clearInterval(slideshowInterval);
    slideshowInterval = null;
  };
  const startSlideshow = () => {
    if (!paused && slideshowInterval === null) {
      slideshowInterval = window.setInterval(advanceSlideshow, 6500);
    }
  };

  updateSlideshowPosition();
  updateSlideshowStatus();
  startSlideshow();
  slideshowToggle.addEventListener("click", () => {
    paused = !paused;
    if (paused) stopSlideshow();
    else startSlideshow();
    updateSlideshowStatus();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopSlideshow();
    else startSlideshow();
  });
}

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
  const contentData = window.RanContent.read();
  const categories = contentData.packageCategories;
  const packages = contentData.packages;
  const addons = contentData.addons;
  const categoryById = new Map(categories.map(category => [category.id, category]));
  const requestedCategory = new URLSearchParams(window.location.search).get("category");
  let activeCategory = categoryById.has(requestedCategory) ? requestedCategory : categories[0]?.id;
  let lastFocused = null;

  const formatPrice = price => `GH₵ ${price.toLocaleString("en-US")}`;
  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  const renderTabs = () => {
    const tabs = document.querySelector("#package-tabs");
    tabs.replaceChildren();
    categories.forEach((category, index) => {
      const tab = document.createElement("button");
      tab.id = `tab-${category.id}`;
      tab.type = "button";
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", String(category.id === activeCategory));
      tab.setAttribute("aria-controls", "package-grid");
      tab.dataset.category = category.id;
      tab.textContent = category.label;
      tabs.append(tab);
      if (index === 0) packageCatalogue.setAttribute("aria-labelledby", tab.id);
    });
  };

  const renderCards = category => {
    activeCategory = category;
    packageCatalogue.replaceChildren();
    document.querySelector("#package-category-description").textContent = categoryById.get(category)?.description || "";
    packages.filter(item => item.category === category && item.enabled !== false).forEach(item => {
      const card = document.createElement("article");
      card.className = `package-card${item.popular ? " featured" : ""}${item.level === "Premium" ? " premium" : ""}`;
      card.innerHTML = `
        ${item.popular ? '<span class="popular-badge">Most popular</span>' : ""}
        <div class="package-cover skeleton-media"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)} ${escapeHtml(categoryById.get(category)?.label || "photography")} package" loading="lazy" /><span class="package-level">${escapeHtml(item.level)}</span></div>
        <div class="package-body">
          <p class="package-category">${escapeHtml(categoryById.get(category)?.label || category)}</p>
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
    const categoryLabel = categoryById.get(item.category)?.label || item.category;
    const modal = document.createElement("div");
    modal.className = "package-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", `${item.name} package details`);
    modal.innerHTML = `
      <div class="modal-shell">
        <button class="modal-close" type="button" aria-label="Close package details">×</button>
        <div class="modal-layout">
          <div class="modal-image"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)} ${escapeHtml(categoryLabel)} package" /></div>
          <div class="modal-details">
            <p class="package-category">${categoryLabel} · ${escapeHtml(item.level)}</p>
            <h3>${escapeHtml(item.name)}</h3>
            <p class="modal-price">${formatPrice(item.price)}</p>
            <p class="modal-description">${escapeHtml(item.description)}</p>
            <ul class="modal-inclusions">${(item.inclusions || []).map(inclusion => `<li>${escapeHtml(inclusion)}</li>`).join("")}</ul>
            <div class="extras-box">
              <h4>Personalize with extras</h4>
              <div class="extras-list">${addons.map(addon => `
                <label class="extra-option"><input type="checkbox" value="${escapeHtml(addon.id)}" data-extra-name="${escapeHtml(addon.name)}" />${escapeHtml(addon.name)}<strong>${addon.price === null ? "Custom quotation" : `+ ${formatPrice(addon.price)}`}</strong></label>`).join("")}</div>
            </div>
            <div class="estimate-row"><span>Booking estimate</span><strong id="package-estimate">${formatPrice(item.price)}</strong></div>
            <p class="modal-estimate-note" id="package-estimate-note"></p>
            <button class="button button-dark modal-book" type="button" data-category="${escapeHtml(item.category)}" data-package="${escapeHtml(item.id)}">Make a booking <span>↗</span></button>
          </div>
        </div>
      </div>`;
    document.body.append(modal);
    document.body.style.overflow = "hidden";

    const estimate = modal.querySelector("#package-estimate");
    const updateEstimate = () => {
      const selectedAddons = [...modal.querySelectorAll(".extra-option input:checked")]
        .map(input => addons.find(addon => addon.id === input.value))
        .filter(Boolean);
      const extraTotal = selectedAddons.reduce((total, addon) => total + (addon.price ?? 0), 0);
      const total = item.price + extraTotal;
      estimate.textContent = formatPrice(total);
      const customItems = selectedAddons.filter(addon => addon.price === null).map(addon => addon.name);
      modal.querySelector("#package-estimate-note").textContent = customItems.length
        ? `${customItems.join(", ")} ${customItems.length === 1 ? "requires a separate quotation and is excluded" : "require separate quotations and are excluded"} from this estimate.`
        : "";
    };
    modal.querySelectorAll(".extra-option input").forEach(input => input.addEventListener("change", updateEstimate));
    modal.querySelector(".modal-close").addEventListener("click", () => closeModal(modal));
    modal.addEventListener("click", event => { if (event.target === modal) closeModal(modal); });
    modal.querySelector(".modal-book").addEventListener("click", event => {
      const button = event.currentTarget;
      const selectedExtras = [...modal.querySelectorAll(".extra-option input:checked")].map(input => input.value);
      const bookingUrl = new URL("booking.html", window.location.href);
      bookingUrl.searchParams.set("service", button.dataset.category);
      bookingUrl.searchParams.set("package", button.dataset.package);
      if (selectedExtras.length) bookingUrl.searchParams.set("addons", selectedExtras.join(","));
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
        <div class="compare-picker">${packages.filter(item => item.enabled !== false && categoryById.has(item.category)).map(item => `
          <label><input type="checkbox" value="${escapeHtml(item.id)}" ${item.category === activeCategory && item.popular ? "checked" : ""} /> ${escapeHtml(categoryById.get(item.category).label)} · ${escapeHtml(item.name)}</label>`).join("")}</div>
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
        ? `<table class="compare-table"><thead><tr><th>Feature</th>${selected.map(item => `<th>${escapeHtml(categoryById.get(item.category)?.label || item.category)} · ${escapeHtml(item.name)}</th>`).join("")}</tr></thead><tbody>${rows.map(([label, key]) => `<tr><td>${label}</td>${selected.map(item => `<td>${escapeHtml(key === "price" ? formatPrice(item.price) : item[key])}</td>`).join("")}</tr>`).join("")}</tbody></table>`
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
  document.querySelector("#package-tabs").addEventListener("click", event => {
    const tab = event.target.closest('[role="tab"]');
    if (!tab) return;
    document.querySelectorAll("#package-tabs [role='tab']").forEach(other => other.setAttribute("aria-selected", "false"));
    tab.setAttribute("aria-selected", "true");
    packageCatalogue.setAttribute("aria-labelledby", tab.id);
    renderCards(tab.dataset.category);
  });
  document.querySelector("#open-compare")?.addEventListener("click", openComparison);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      document.querySelectorAll(".package-modal, .compare-modal").forEach(modal => { if (!modal.hidden) closeModal(modal); });
    }
  });
  renderTabs();
  const initialTab = document.querySelector(`#package-tabs [data-category="${activeCategory}"]`);
  if (initialTab) packageCatalogue.setAttribute("aria-labelledby", initialTab.id);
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
  const categories = currentContent.packageCategories;
  const categoryIds = new Set(categories.map(category => category.id));
  const packageOptions = Object.fromEntries(categories.map(category => [
    category.id,
    currentContent.packages.filter(item => item.category === category.id && item.enabled !== false)
  ]));
  Object.entries(currentContent.bookingOptions).forEach(([service, options]) => {
    if (!categoryIds.has(service)) {
      packageOptions[service] = options.map(name => ({ id: name, name, price: null, category: service }));
    }
  });
  const addonOptions = currentContent.addons;
  const singleDatePicker = document.querySelector("#single-date-picker");
  const twoDayDateFields = document.querySelector("#two-day-date-fields");
  const engagementDateInput = document.querySelector("#engagement-date");
  const whiteWeddingDateInput = document.querySelector("#white-wedding-date");
  const addonsSection = document.querySelector("#booking-addons");
  const addonList = document.querySelector("#booking-addon-list");
  const estimatePanel = document.querySelector("#booking-estimate-panel");
  const selectedPackagePrice = document.querySelector("#estimate-package-price");
  const selectedAddonPrice = document.querySelector("#estimate-addon-price");
  const estimatedTotal = document.querySelector("#estimate-total");
  const estimatedDeposit = document.querySelector("#estimate-deposit");
  const customEstimateNote = document.querySelector("#estimate-custom-note");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let visibleMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  let selectedDate = null;
  let preselectedAddonIds = new Set();
  const formatPrice = amount => `GH₵ ${amount.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
  const selectedPackage = () => (packageOptions[serviceSelect.value] || [])
    .find(item => item.id === packageSelect.value);
  const selectedAddons = () => [...addonList.querySelectorAll("input:checked")]
    .map(input => addonOptions.find(addon => addon.id === input.value))
    .filter(Boolean);

  const updateEstimate = () => {
    const packageItem = selectedPackage();
    if (!packageItem) {
      estimatePanel.hidden = true;
      addonsSection.hidden = true;
      return;
    }
    const chosenAddons = selectedAddons();
    const addonTotal = chosenAddons.reduce((total, addon) => total + (addon.price ?? 0), 0);
    const basePrice = Number.isFinite(packageItem.price) ? packageItem.price : null;
    const total = basePrice === null ? null : basePrice + addonTotal;
    const customItems = chosenAddons.filter(addon => addon.price === null).map(addon => addon.name);
    estimatePanel.hidden = false;
    addonsSection.hidden = false;
    selectedPackagePrice.textContent = basePrice === null ? "Custom quotation" : formatPrice(basePrice);
    selectedAddonPrice.textContent = formatPrice(addonTotal);
    estimatedTotal.textContent = total === null ? `${formatPrice(addonTotal)} add-ons; package quoted separately` : formatPrice(total);
    estimatedDeposit.textContent = total === null ? "Calculated after quotation" : formatPrice(total * 0.6);
    customEstimateNote.textContent = customItems.length
      ? `${customItems.join(", ")} ${customItems.length === 1 ? "requires a separate quotation and is excluded" : "require separate quotations and are excluded"} from the displayed total and deposit estimate.`
      : "";
  };

  const renderAddons = () => {
    addonList.replaceChildren();
    addonOptions.forEach(addon => {
      const label = document.createElement("label");
      label.className = "booking-addon-option";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.name = "addons";
      checkbox.value = addon.id;
      checkbox.checked = preselectedAddonIds.has(addon.id);
      checkbox.addEventListener("change", updateEstimate);
      const name = document.createElement("span");
      name.textContent = addon.name;
      const price = document.createElement("strong");
      price.textContent = addon.price === null ? "Custom quotation" : `+ ${formatPrice(addon.price)}`;
      label.append(checkbox, name, price);
      addonList.append(label);
    });
  };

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

  const updateDateFields = () => {
    const packageItem = selectedPackage();
    const isTwoDay = packageItem?.category === "two-day-wedding";
    singleDatePicker.hidden = isTwoDay;
    twoDayDateFields.hidden = !isTwoDay;
    engagementDateInput.required = isTwoDay;
    whiteWeddingDateInput.required = isTwoDay;
    const needsEventType = ["events", "corporate"].includes(serviceSelect.value);
    eventTypeField.hidden = !needsEventType;
    eventTypeInput.required = needsEventType;
    renderAddons();
    updateEstimate();
  };

  const clearRequestedDates = () => {
    selectedDate = null;
    selectedDateText.textContent = bookingCopy.datePlaceholder;
    engagementDateInput.value = "";
    whiteWeddingDateInput.value = "";
    renderCalendar();
  };

  const updatePackages = selectedId => {
    const options = packageOptions[serviceSelect.value] || [];
    packageSelect.replaceChildren(new Option(options.length ? bookingCopy.packagePlaceholder : bookingCopy.packageServicePlaceholder, ""));
    options.forEach(item => {
      const label = Number.isFinite(item.price)
        ? `${item.name} — ${formatPrice(item.price)}`
        : item.name;
      packageSelect.add(new Option(label, item.id));
    });
    packageSelect.disabled = options.length === 0;
    if (selectedId && options.some(item => item.id === selectedId)) packageSelect.value = selectedId;
    bookingResult.replaceChildren();
    updateDateFields();
  };

  const requestedParams = new URLSearchParams(window.location.search);
  const requestedService = requestedParams.get("service");
  const serviceAliases = { wedding: "white-wedding", event: "events" };
  const normalizedService = serviceAliases[requestedService] || requestedService;
  const requestedPackage = requestedParams.get("package");
  const requestedAddonIds = requestedParams.get("addons");
  const legacyExtras = requestedParams.get("extras");
  if (legacyExtras) {
    legacyExtras.split(",").map(value => value.trim()).forEach(name => {
      const addon = addonOptions.find(item => item.name === name);
      if (addon) preselectedAddonIds.add(addon.id);
    });
  }
  if (requestedAddonIds) {
    requestedAddonIds.split(",").forEach(id => {
      if (addonOptions.some(addon => addon.id === id)) preselectedAddonIds.add(id);
    });
  }
  if (normalizedService && packageOptions[normalizedService]) {
    serviceSelect.value = normalizedService;
    const options = packageOptions[normalizedService];
    const requested = options.find(item => item.id === requestedPackage || item.name === requestedPackage);
    updatePackages(requested?.id);
  } else {
    updatePackages();
  }
  const todayKey = dateKey(today);
  engagementDateInput.min = todayKey;
  whiteWeddingDateInput.min = todayKey;

  serviceSelect.addEventListener("change", () => {
    clearRequestedDates();
    updatePackages();
  });
  packageSelect.addEventListener("change", () => {
    clearRequestedDates();
    updateDateFields();
  });
  whiteWeddingDateInput.addEventListener("input", () => whiteWeddingDateInput.setCustomValidity(""));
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
    const packageItem = selectedPackage();
    if (!packageItem) {
      packageSelect.focus();
      return;
    }
    const isTwoDay = packageItem.category === "two-day-wedding";
    if (isTwoDay && engagementDateInput.value === whiteWeddingDateInput.value) {
      whiteWeddingDateInput.setCustomValidity("Choose a separate date for the white wedding.");
      whiteWeddingDateInput.reportValidity();
      return;
    }
    if (!isTwoDay && !selectedDate) {
      selectedDateText.textContent = "Please choose a date for your request.";
      calendarDays.querySelector("button:not(:disabled)")?.focus();
      return;
    }

    const data = new FormData(bookingForm);
    const serviceName = serviceSelect.options[serviceSelect.selectedIndex].text;
    const packageName = packageSelect.options[packageSelect.selectedIndex].text;
    const chosenAddons = selectedAddons();
    const addonTotal = chosenAddons.reduce((total, addon) => total + (addon.price ?? 0), 0);
    const basePrice = Number.isFinite(packageItem.price) ? packageItem.price : null;
    const total = basePrice === null ? null : basePrice + addonTotal;
    const customAddons = chosenAddons.filter(addon => addon.price === null).map(addon => addon.name);
    const formatDateInput = value => new Date(`${value}T12:00:00`).toLocaleDateString(undefined, { dateStyle: "long" });
    const requestedDates = isTwoDay
      ? [
          ["Traditional engagement date", formatDateInput(engagementDateInput.value)],
          ["White wedding date", formatDateInput(whiteWeddingDateInput.value)]
        ]
      : [["Requested date", selectedDate.toLocaleDateString(undefined, { dateStyle: "long" })]];
    const details = [
      ["Name", data.get("name")],
      ["Email", data.get("email")],
      ["Phone", data.get("phone")],
      ["Service", serviceName],
      ["Package", packageItem.name || packageName],
      ...(["events", "corporate"].includes(serviceSelect.value) ? [["Event type", data.get("eventType")]] : []),
      ...requestedDates,
      ["Preferred time", data.get("time")],
      ["Event location", data.get("location")],
      ["Selected add-ons", chosenAddons.length ? chosenAddons.map(addon => addon.name).join(", ") : "None"],
      ["Package price", basePrice === null ? "Custom quotation" : formatPrice(basePrice)],
      ["Priced add-ons", formatPrice(addonTotal)],
      ["Estimated total", total === null ? "Package price quoted separately" : formatPrice(total)],
      ["Estimated 60% deposit", total === null ? "Calculated after quotation" : formatPrice(total * 0.6)],
      ...(customAddons.length ? [["Custom-quoted add-ons", customAddons.join(", ")]] : []),
      ...(customAddons.length ? [["Estimate note", "Custom-quoted add-ons are excluded from the displayed total and deposit estimate."]] : []),
      ["Additional details", data.get("message") || "Not provided"]
    ].map(([label, value]) => [label, String(value || "Not provided")]);
    const message = [
      "Booking request — RAN Studios",
      ...details.map(([label, value]) => `${label}: ${value}`),
      "",
      "This request is not a confirmed reservation. Dates are confirmed subject to availability and the required deposit."
    ].join("\n");

    bookingResult.replaceChildren();
    const previousFocus = document.activeElement;
    const previousBodyOverflow = document.body.style.overflow;
    const overlay = document.createElement("div");
    overlay.className = "booking-preview-overlay";
    const preview = document.createElement("section");
    preview.className = "booking-confirmation";
    preview.setAttribute("role", "dialog");
    preview.setAttribute("aria-modal", "true");
    preview.setAttribute("aria-labelledby", "booking-preview-heading");
    preview.setAttribute("aria-describedby", "booking-preview-introduction");

    const topbar = document.createElement("div");
    topbar.className = "booking-preview-topbar";
    const kicker = document.createElement("p");
    kicker.className = "booking-preview-kicker";
    kicker.textContent = "RAN STUDIOS / BOOKING REQUEST";
    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "booking-preview-close";
    closeButton.setAttribute("aria-label", "Close booking preview");
    closeButton.textContent = "×";
    topbar.append(kicker, closeButton);

    const heading = document.createElement("h3");
    heading.className = "booking-preview-heading";
    heading.id = "booking-preview-heading";
    heading.tabIndex = -1;
    heading.textContent = "Review your session";
    const introduction = document.createElement("p");
    introduction.id = "booking-preview-introduction";
    introduction.textContent = bookingCopy.previewIntro;
    const list = document.createElement("dl");
    list.className = "booking-preview-list";
    details.forEach(([label, value]) => {
      const item = document.createElement("div");
      item.className = "booking-preview-item";
      const term = document.createElement("dt");
      term.textContent = label;
      const description = document.createElement("dd");
      description.textContent = value;
      item.append(term, description);
      list.append(item);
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

    const actions = document.createElement("div");
    actions.className = "booking-preview-actions";
    actions.append(screenshotNote, whatsappButton);
    preview.append(topbar, heading, introduction, list, actions, whatsappNote);
    overlay.append(preview);
    document.body.append(overlay);
    document.body.style.overflow = "hidden";

    const closePreview = () => {
      overlay.remove();
      document.body.style.overflow = previousBodyOverflow;
      previousFocus?.focus();
    };
    closeButton.addEventListener("click", closePreview);
    overlay.addEventListener("click", event => {
      if (event.target === overlay) closePreview();
    });
    preview.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closePreview();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = [...preview.querySelectorAll("button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled)")];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (focusable.length === 1 || (event.shiftKey && document.activeElement === first)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
    closeButton.focus();
  });

  renderCalendar();
}

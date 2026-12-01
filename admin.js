(() => {
  const content = window.RanContent;
  let data = content.read();
  let editingProject = -1;
  const projectList = document.querySelector("#project-list");
  const projectForm = document.querySelector("#project-form");
  const status = document.querySelector("#admin-status");
  const contentForm = document.querySelector("#site-content-form");
  const contentStatus = document.querySelector("#content-status");
  const pendingUploads = new Map();

  const fileToDataUrl = file => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("That image could not be read."));
    reader.readAsDataURL(file);
  });
  const optimize = async file => {
    const source = await fileToDataUrl(file);
    const image = new Image();
    image.src = source;
    await image.decode();
    const scale = Math.min(1, 1700 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("This browser could not prepare the image.");
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.8);
  };
  const save = (message, target = contentStatus) => {
    try {
      content.write(data);
      target.textContent = message;
      window.setTimeout(() => { target.textContent = ""; }, 4000);
      return true;
    } catch (error) {
      target.textContent = error.name === "QuotaExceededError"
        ? "Browser storage is full. Remove large images and try again."
        : `Could not save changes: ${error.message}`;
      return false;
    }
  };
  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const field = (parent, labelText, value, options = {}) => {
    const label = element("label", options.wide ? "wide-field" : "");
    label.append(document.createTextNode(labelText));
    let control;
    if (options.type === "textarea") {
      control = element("textarea");
      control.rows = options.rows || 3;
    } else {
      control = element("input");
      control.type = options.type || "text";
    }
    if (options.type !== "file" && options.type !== "checkbox") control.value = value ?? "";
    if (options.type === "checkbox") control.checked = Boolean(value);
    if (options.required) control.required = true;
    if (options.min !== undefined) control.min = String(options.min);
    if (options.maxlength) control.maxLength = options.maxlength;
    if (options.placeholder) control.placeholder = options.placeholder;
    if (options.field) control.dataset.field = options.field;
    if (options.index !== undefined) control.dataset.index = String(options.index);
    if (options.collection) control.dataset.collection = options.collection;
    if (options.uploadField) {
      control.type = "file";
      control.accept = "image/*";
      control.dataset.uploadField = options.uploadField;
      control.dataset.index = String(options.index);
      control.dataset.collection = options.collection;
    }
    label.append(control);
    parent.append(label);
    return control;
  };
  const pathValue = path => path.split(".").reduce((value, key) => value?.[key], data);
  const setPath = (path, value) => {
    const keys = path.split(".");
    const last = keys.pop();
    const target = keys.reduce((object, key) => object[key], data);
    target[last] = value;
  };

  const renderProjects = () => {
    projectList.replaceChildren();
    data.projects.forEach((project, index) => {
      const row = element("article", "project-row");
      const image = element("img");
      image.src = project.image;
      image.alt = "";
      const details = element("div");
      details.append(element("h3", "", project.title), element("p", "", `${project.category} · ${project.place || "No location"}`));
      const actions = element("div", "row-actions");
      const edit = element("button", "", "Edit");
      edit.type = "button";
      edit.addEventListener("click", () => beginProjectEdit(index));
      const remove = element("button", "", "Remove");
      remove.type = "button";
      remove.setAttribute("aria-label", `Remove ${project.title}`);
      remove.addEventListener("click", () => {
        data.projects.splice(index, 1);
        if (save("Gallery story removed.", status)) renderProjects();
      });
      actions.append(edit, remove);
      row.append(image, details, actions);
      projectList.append(row);
    });
    document.querySelector("#project-count").textContent = `${data.projects.length} gallery ${data.projects.length === 1 ? "story" : "stories"}`;
    document.querySelector("#hero-preview").src = data.hero;
  };
  const beginProjectEdit = index => {
    editingProject = index;
    const project = data.projects[index];
    for (const key of ["title", "category", "place"]) projectForm.elements[key].value = project[key] || "";
    document.querySelector("#form-heading").textContent = "Edit service gallery image";
    projectForm.querySelector(".save-button").textContent = "Update story";
    document.querySelector("#cancel-edit").hidden = false;
    projectForm.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  const resetProjectForm = () => {
    editingProject = -1;
    projectForm.reset();
    document.querySelector("#form-heading").textContent = "Add a service gallery image";
    projectForm.querySelector(".save-button").textContent = "Save story";
    document.querySelector("#cancel-edit").hidden = true;
  };

  const addArrayItem = path => {
    if (path === "services") {
      data.services.push({ id: `service-${Date.now()}`, category: "New service", title: "New service", description: "", image: "IMG_0054.jpg", alt: "", linkLabel: "Learn more" });
    } else if (path === "packages") {
      data.packages.push({
        id: `custom-${Date.now()}`, category: data.packageCategories[0]?.id || "portrait", name: "New package", level: "Custom", price: 0,
        image: "IMG_0054.jpg", description: "", highlights: [], inclusions: [],
        coverage: "—", photographers: "—", edited: "—", retouched: "—", albums: "—", frames: "—"
      });
    } else if (path === "journal.articles") {
      data.journal.articles.push({ image: "IMG_0054.jpg", alt: "", category: "Story", title: "New story", linkLabel: "Learn more", link: "booking.html" });
    }
    renderContentEditors();
  };
  const itemCard = (title, collection, index) => {
    const card = element("article", "editable-item");
    const heading = element("div", "editable-item-heading");
    heading.append(element("h3", "", title));
    const remove = element("button", "remove-item-button", "Remove");
    remove.type = "button";
    remove.addEventListener("click", () => {
      const list = collection === "journal.articles" ? data.journal.articles : data[collection];
      list.splice(index, 1);
      renderContentEditors();
    });
    heading.append(remove);
    card.append(heading);
    return card;
  };
  const renderServicesEditor = () => {
    const container = document.querySelector("#services-editor");
    container.replaceChildren();
    data.services.forEach((service, index) => {
      const card = itemCard(service.title || `Service ${index + 1}`, "services", index);
      const fields = element("div", "form-grid");
      field(fields, "Booking service ID (portrait, wedding, fashion, or event)", service.id, { field: "id", index, collection: "services", required: true });
      field(fields, "Category label", service.category, { field: "category", index, collection: "services", required: true });
      field(fields, "Service title", service.title, { field: "title", index, collection: "services", required: true });
      field(fields, "Description", service.description, { type: "textarea", field: "description", index, collection: "services", wide: true });
      field(fields, "Image description (alt text)", service.alt, { field: "alt", index, collection: "services" });
      field(fields, "Link label", service.linkLabel, { field: "linkLabel", index, collection: "services" });
      field(fields, "Replace service image", "", { type: "file", index, collection: "services", uploadField: "image" });
      const preview = element("img", "inline-image-preview");
      preview.src = service.image;
      preview.alt = `${service.title} preview`;
      fields.append(preview);
      card.append(fields);
      container.append(card);
    });
  };
  const renderPackagesEditor = () => {
    const container = document.querySelector("#packages-editor");
    container.replaceChildren();
    data.packages.forEach((item, index) => {
      const card = itemCard(`${item.name} · ${item.category}`, "packages", index);
      const fields = element("div", "form-grid");
      const enabledLabel = element("label", "check-field");
      const enabled = element("input");
      enabled.type = "checkbox";
      enabled.checked = item.enabled !== false;
      enabled.dataset.field = "enabled";
      enabled.dataset.collection = "packages";
      enabled.dataset.index = String(index);
      enabledLabel.append(enabled, document.createTextNode(" Show on the package page and booking form"));
      fields.append(enabledLabel);
      const popularLabel = element("label", "check-field");
      const popular = element("input");
      popular.type = "checkbox";
      popular.checked = Boolean(item.popular);
      popular.dataset.field = "popular";
      popular.dataset.collection = "packages";
      popular.dataset.index = String(index);
      popularLabel.append(popular, document.createTextNode(" Mark as most popular"));
      fields.append(popularLabel);
      const categoryLabel = element("label");
      categoryLabel.append(document.createTextNode("Category"));
      const category = element("select");
      category.dataset.field = "category";
      category.dataset.collection = "packages";
      category.dataset.index = String(index);
      data.packageCategories.forEach(packageCategory => {
        const option = new Option(packageCategory.label, packageCategory.id);
        category.add(option);
      });
      category.value = item.category;
      categoryLabel.append(category);
      fields.append(categoryLabel);
      field(fields, "Package name", item.name, { field: "name", index, collection: "packages", required: true });
      field(fields, "Level badge", item.level, { field: "level", index, collection: "packages" });
      field(fields, "Price (GH₵)", item.price, { type: "number", min: 0, field: "price", index, collection: "packages", required: true });
      field(fields, "Short description", item.description, { type: "textarea", field: "description", index, collection: "packages", wide: true });
      field(fields, "Highlights (one per line)", (item.highlights || []).join("\n"), { type: "textarea", field: "highlights", index, collection: "packages" });
      field(fields, "Full inclusions (one per line)", (item.inclusions || []).join("\n"), { type: "textarea", field: "inclusions", index, collection: "packages" });
      field(fields, "Comparison — coverage", item.coverage, { field: "coverage", index, collection: "packages" });
      field(fields, "Comparison — photographers", item.photographers, { field: "photographers", index, collection: "packages" });
      field(fields, "Comparison — edited images", item.edited, { field: "edited", index, collection: "packages" });
      field(fields, "Comparison — retouched images", item.retouched, { field: "retouched", index, collection: "packages" });
      field(fields, "Comparison — albums", item.albums, { field: "albums", index, collection: "packages" });
      field(fields, "Comparison — frames", item.frames, { field: "frames", index, collection: "packages" });
      field(fields, "Replace package image", "", { type: "file", index, collection: "packages", uploadField: "image" });
      const preview = element("img", "inline-image-preview");
      preview.src = item.image;
      preview.alt = `${item.name} preview`;
      fields.append(preview);
      card.append(fields);
      container.append(card);
    });
  };
  const renderAddonsEditor = () => {
    const container = document.querySelector("#addons-editor");
    container.replaceChildren();
    data.addons.forEach((addon, index) => {
      const row = element("div", "addon-row");
      const nameInput = element("input");
      nameInput.value = addon.name;
      nameInput.dataset.addonId = addon.id;
      nameInput.dataset.addonIndex = String(index);
      nameInput.dataset.addonField = "name";
      nameInput.setAttribute("aria-label", "Add-on name");
      const priceInput = element("input");
      priceInput.type = "number";
      priceInput.min = "0";
      priceInput.value = addon.price === null ? "" : String(addon.price);
      priceInput.placeholder = "Custom quote";
      priceInput.dataset.addonId = addon.id;
      priceInput.dataset.addonIndex = String(index);
      priceInput.dataset.addonField = "price";
      priceInput.setAttribute("aria-label", "Add-on price in Ghana cedis; blank means custom quotation");
      const remove = element("button", "remove-item-button", "Remove");
      remove.type = "button";
      remove.addEventListener("click", () => {
        data.addons.splice(index, 1);
        renderContentEditors();
      });
      row.append(nameInput, priceInput, remove);
      container.append(row);
    });
  };
  const renderJournalEditor = () => {
    const container = document.querySelector("#journal-editor");
    container.replaceChildren();
    data.journal.articles.forEach((article, index) => {
      const card = itemCard(article.title || `Story ${index + 1}`, "journal.articles", index);
      const fields = element("div", "form-grid");
      field(fields, "Story title", article.title, { field: "title", index, collection: "journal.articles", required: true });
      field(fields, "Category / reading time", article.category, { field: "category", index, collection: "journal.articles" });
      field(fields, "Image description (alt text)", article.alt, { field: "alt", index, collection: "journal.articles" });
      field(fields, "Link label", article.linkLabel, { field: "linkLabel", index, collection: "journal.articles" });
      field(fields, "Link URL", article.link, { field: "link", index, collection: "journal.articles" });
      field(fields, "Replace story image", "", { type: "file", index, collection: "journal.articles", uploadField: "image" });
      const preview = element("img", "inline-image-preview");
      preview.src = article.image;
      preview.alt = `${article.title} preview`;
      fields.append(preview);
      card.append(fields);
      container.append(card);
    });
  };
  const renderBookingOptions = () => {
    const container = document.querySelector("#service-booking-options");
    container.replaceChildren();
    data.services.forEach((service, index) => {
      const label = element("label");
      label.append(document.createTextNode(`${service.title} package choices (one per line)`));
      const textarea = element("textarea");
      textarea.rows = 3;
      textarea.value = (data.bookingOptions[service.id] || []).join("\n");
      textarea.dataset.bookingOptions = "true";
      textarea.dataset.serviceIndex = String(index);
      label.append(textarea);
      container.append(label);
    });
  };
  const renderContentEditors = () => {
    contentForm.querySelectorAll("[data-path]").forEach(control => {
      const value = pathValue(control.dataset.path);
      if (control.type === "checkbox") control.checked = Boolean(value);
      else control.value = Array.isArray(value) ? value.join("\n") : value ?? "";
    });
    renderServicesEditor();
    renderPackagesEditor();
    renderAddonsEditor();
    renderJournalEditor();
    renderBookingOptions();
    const aboutPreview = document.querySelector("#about-image-preview");
    aboutPreview.src = data.about.image;
  };
  const parseLines = value => value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  const collectionItems = {
    services: () => data.services,
    packages: () => data.packages,
    "journal.articles": () => data.journal.articles
  };
  const updateContentValue = control => {
    if (control.matches("[data-path]")) {
      const value = control.type === "checkbox" ? control.checked : control.value.trim();
      const listField = control.dataset.path.startsWith("bookingOptions.") || control.dataset.path === "bookingPage.timeSlots";
      setPath(control.dataset.path, listField ? parseLines(value) : value);
      return;
    }
    if (control.matches("[data-field]")) {
      const item = collectionItems[control.dataset.collection]?.()[Number(control.dataset.index)];
      if (!item) return;
      const key = control.dataset.field;
      if (control.type === "checkbox") item[key] = control.checked;
      else if (control.type === "number") item[key] = Number(control.value);
      else if (key === "highlights" || key === "inclusions") item[key] = parseLines(control.value);
      else item[key] = control.value.trim();
      return;
    }
    if (control.matches("[data-addon-field]")) {
      const addon = data.addons[Number(control.dataset.addonIndex)];
      if (!addon) return;
      if (control.dataset.addonField === "name") addon.name = control.value.trim();
      else addon.price = control.value.trim() ? Number(control.value) : null;
      return;
    }
    if (control.matches("[data-booking-options]")) {
      const service = data.services[Number(control.dataset.serviceIndex)];
      if (service) data.bookingOptions[service.id] = parseLines(control.value);
    }
  };

  contentForm.addEventListener("input", event => updateContentValue(event.target));
  contentForm.addEventListener("change", event => {
    const control = event.target;
    if (control.matches('input[type="file"][data-upload-field]')) {
      const item = collectionItems[control.dataset.collection]?.()[Number(control.dataset.index)];
      const file = control.files[0];
      if (item && file) pendingUploads.set(item, { field: control.dataset.uploadField, file });
      return;
    }
    if (control.matches('input[type="file"][data-upload-path="about.image"]')) {
      const file = control.files[0];
      if (file) pendingUploads.set(data.about, { field: "image", file });
      return;
    }
    updateContentValue(control);
  });

  document.querySelector("#hero-upload").addEventListener("change", async event => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      data.hero = await optimize(file);
      if (save("Hero photograph updated.", status)) renderProjects();
    } catch (error) {
      status.textContent = error.message || "Could not upload that image.";
    }
    event.target.value = "";
  });
  document.querySelector("#cancel-edit").addEventListener("click", resetProjectForm);
  projectForm.addEventListener("submit", async event => {
    event.preventDefault();
    const submit = projectForm.querySelector(".save-button");
    submit.disabled = true;
    try {
      const current = editingProject >= 0 ? data.projects[editingProject] : {};
      const file = projectForm.elements.image.files[0];
      const title = projectForm.elements.title.value.trim();
      const project = {
        ...current,
        title,
        category: projectForm.elements.category.value.trim(),
        place: projectForm.elements.place.value.trim(),
        image: file ? await optimize(file) : current.image,
        alt: title
      };
      if (!project.image) throw new Error("Choose a photo for this story.");
      if (editingProject >= 0) data.projects[editingProject] = project;
      else data.projects.push(project);
      if (save(editingProject >= 0 ? "Story updated." : "Story added.", status)) {
        renderProjects();
        resetProjectForm();
      }
    } catch (error) {
      status.textContent = error.message || "Could not save the story.";
    } finally {
      submit.disabled = false;
    }
  });
  contentForm.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add]");
    if (addButton) addArrayItem(addButton.dataset.add);
    const addonButton = event.target.closest("[data-add-addon]");
    if (addonButton) {
      data.addons.push({ id: `custom-addon-${Date.now()}`, name: "New add-on", price: 0 });
      renderContentEditors();
    }
  });
  contentForm.addEventListener("submit", async event => {
    event.preventDefault();
    const submit = contentForm.querySelector('[type="submit"]');
    submit.disabled = true;
    try {
      contentForm.querySelectorAll("[data-path]").forEach(control => {
        let value = control.type === "checkbox" ? control.checked : control.value.trim();
        if (control.dataset.path.startsWith("bookingOptions.") || control.dataset.path === "bookingPage.timeSlots") value = parseLines(value);
        setPath(control.dataset.path, value);
      });
      const collections = {
        services: data.services,
        packages: data.packages,
        "journal.articles": data.journal.articles
      };
      contentForm.querySelectorAll("[data-field]").forEach(control => {
        const item = collections[control.dataset.collection]?.[Number(control.dataset.index)];
        if (!item) return;
        const { field: key } = control.dataset;
        if (control.type === "checkbox") item[key] = control.checked;
        else if (control.type === "number") item[key] = Number(control.value);
        else if (key === "highlights" || key === "inclusions") item[key] = parseLines(control.value);
        else item[key] = control.value.trim();
      });
      contentForm.querySelectorAll("[data-addon-field]").forEach(control => {
        const addon = data.addons[Number(control.dataset.addonIndex)];
        if (!addon) return;
        if (control.dataset.addonField === "name") addon.name = control.value.trim();
        else addon.price = control.value.trim() ? Number(control.value) : null;
      });
      contentForm.querySelectorAll("[data-booking-options]").forEach(control => {
        const service = data.services[Number(control.dataset.serviceIndex)];
        if (service) data.bookingOptions[service.id] = parseLines(control.value);
      });
      for (const [item, upload] of pendingUploads) {
        const stillPresent = item === data.about
          || data.services.includes(item)
          || data.packages.includes(item)
          || data.journal.articles.includes(item);
        if (stillPresent) item[upload.field] = await optimize(upload.file);
      }
      const ids = data.services.map(service => service.id.trim());
      if (ids.some(id => !id) || new Set(ids).size !== ids.length) {
        throw new Error("Each service needs a unique booking service ID.");
      }
      const packageIds = data.packages.map(item => item.id);
      if (new Set(packageIds).size !== packageIds.length) throw new Error("Package identifiers must be unique.");
      if (data.packages.some(item => !item.name.trim() || !Number.isFinite(item.price) || item.price < 0)) {
        throw new Error("Every package needs a name and a valid non-negative price.");
      }
      const categoryIds = new Set(data.packageCategories.map(category => category.id));
      if (data.packages.some(item => !categoryIds.has(item.category))) {
        throw new Error("Every package must use a supported package category.");
      }
      const addonIds = data.addons.map(addon => addon.id);
      if (new Set(addonIds).size !== addonIds.length
        || data.addons.some(addon => !addon.id.trim() || !addon.name.trim()
          || (addon.price !== null && (!Number.isFinite(addon.price) || addon.price < 0)))) {
        throw new Error("Every add-on needs a unique identifier, a name, and a valid price or blank custom quote.");
      }
      data.journal.articles.forEach(article => {
        const url = new URL(article.link || "booking.html", window.location.href);
        if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error("Journal links must use http or https URLs.");
      });
      if (data.site.whatsapp) {
        const url = new URL(data.site.whatsapp);
        if (url.protocol !== "https:" || !["wa.me", "api.whatsapp.com", "www.whatsapp.com"].includes(url.hostname)) {
          throw new Error("Use a secure WhatsApp click-to-chat URL.");
        }
      }
      if (save("All website content saved in this browser.")) {
        pendingUploads.clear();
        renderContentEditors();
        renderProjects();
      }
    } catch (error) {
      contentStatus.textContent = error.message || "Could not save website content.";
    } finally {
      submit.disabled = false;
    }
  });
  document.querySelector("#export-content").addEventListener("click", () => {
    const file = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(file);
    const link = element("a");
    link.href = url;
    link.download = "ran-studios-content-backup.json";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    contentStatus.textContent = "Content backup downloaded.";
  });
  document.querySelector("#import-content").addEventListener("change", async event => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      const imported = JSON.parse(await file.text());
      if (!imported || !Array.isArray(imported.services) || !Array.isArray(imported.packages)
        || !Array.isArray(imported.projects) || !Array.isArray(imported.journal?.articles)
        || !imported.site || !imported.about || !imported.home || !imported.bookingOptions) {
        throw new Error("That file does not look like a RAN Studios content backup.");
      }
      data = content.normalize(imported);
      pendingUploads.clear();
      if (save("Content backup imported.")) renderContentEditors();
    } catch (error) {
      contentStatus.textContent = error.message || "Could not import that backup.";
    }
    event.target.value = "";
  });
  document.querySelector("#reset-content").addEventListener("click", () => {
    if (!window.confirm("Reset all site content to its original defaults? This cannot be undone unless you have a backup.")) return;
    data = content.clone(content.defaults);
    pendingUploads.clear();
    if (save("Site content reset to defaults.")) {
      renderContentEditors();
      renderProjects();
    }
  });
  renderContentEditors();
  renderProjects();
})();

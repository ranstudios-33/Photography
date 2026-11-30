(() => {
  const content = window.RanContent;
  let data = content.read();
  let editing = -1;
  const list = document.querySelector("#project-list");
  const form = document.querySelector("#project-form");
  const status = document.querySelector("#admin-status");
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
    const scale = Math.min(1, 1800 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.naturalWidth * scale);
    canvas.height = Math.round(image.naturalHeight * scale);
    canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.84);
  };
  const save = message => {
    try {
      content.write(data);
      status.textContent = message;
      window.setTimeout(() => { status.textContent = ""; }, 2600);
      return true;
    } catch {
      status.textContent = "Browser storage is full. Remove a photo or use a smaller image.";
      return false;
    }
  };
  const render = () => {
    list.replaceChildren();
    data.projects.forEach((project, index) => {
      const row = document.createElement("article");
      row.className = "project-row";
      const image = document.createElement("img"); image.src = project.image; image.alt = "";
      const details = document.createElement("div");
      const title = document.createElement("h3"); title.textContent = project.title;
      const meta = document.createElement("p"); meta.textContent = `${project.category} · ${project.place || "No location"}`;
      details.append(title, meta);
      const actions = document.createElement("div"); actions.className = "row-actions";
      const edit = document.createElement("button"); edit.type = "button"; edit.textContent = "Edit"; edit.addEventListener("click", () => beginEdit(index));
      const remove = document.createElement("button"); remove.type = "button"; remove.textContent = "Remove"; remove.setAttribute("aria-label", `Remove ${project.title}`); remove.addEventListener("click", () => {
        data.projects.splice(index, 1);
        if (save("Story removed.")) render();
      });
      actions.append(edit, remove); row.append(image, details, actions); list.append(row);
    });
    document.querySelector("#project-count").textContent = `${data.projects.length} / 3 stories`;
    document.querySelector("#hero-preview").src = data.hero;
  };
  const beginEdit = index => {
    editing = index;
    const project = data.projects[index];
    for (const key of ["title", "category", "place"]) form.elements[key].value = project[key] || "";
    document.querySelector("#form-heading").textContent = "Edit service gallery image";
    form.querySelector(".save-button").textContent = "Update story";
    document.querySelector("#cancel-edit").hidden = false;
    form.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  const resetForm = () => {
    editing = -1; form.reset();
    document.querySelector("#form-heading").textContent = "Add a service gallery image";
    form.querySelector(".save-button").textContent = "Save story";
    document.querySelector("#cancel-edit").hidden = true;
  };
  document.querySelector("#hero-upload").addEventListener("change", async event => {
    const file = event.target.files[0]; if (!file) return;
    try { data.hero = await optimize(file); if (save("Hero photograph updated.")) render(); }
    catch { status.textContent = "Could not upload that image."; }
    event.target.value = "";
  });
  document.querySelector("#cancel-edit").addEventListener("click", resetForm);
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const submit = form.querySelector(".save-button"); submit.disabled = true;
    try {
      const current = editing >= 0 ? data.projects[editing] : {};
      const file = form.elements.image.files[0];
      const project = {
        ...current,
        title: form.elements.title.value.trim(),
        category: form.elements.category.value.trim(),
        place: form.elements.place.value.trim(),
        image: file ? await optimize(file) : current.image,
        alt: form.elements.title.value.trim()
      };
      if (!project.image) throw new Error("Choose a photo for this story.");
      if (editing >= 0) data.projects[editing] = project;
      else {
        if (data.projects.length >= 3) throw new Error("Remove a gallery image before adding another. The Our Services page shows three images.");
        data.projects.push(project);
      }
      if (save(editing >= 0 ? "Story updated." : "Story added.")) { render(); resetForm(); }
    } catch (error) { status.textContent = error.message || "Could not save the story."; }
    finally { submit.disabled = false; }
  });
  render();
})();

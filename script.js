const grid = document.querySelector("#tutorial-grid");
const filters = [...document.querySelectorAll(".filter-chip")];
const searchInput = document.querySelector("#tutorial-search");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#tutorial-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogCategory = document.querySelector("#dialog-category");
const dialogBody = document.querySelector("#dialog-body");
let catalog = null;
let activeCategory = "all";
let navigation = 0;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function lessonsFor(group) {
  return catalog.lessons.filter((lesson) => lesson.group === group);
}

function drawLibrary() {
  if (!catalog) return;
  const query = searchInput.value.trim().toLowerCase();
  const visible = catalog.groups.filter((group) => {
    const searchable = [group.title, group.summary, ...lessonsFor(group.id)
      .flatMap((lesson) => [lesson.title, lesson.summary])].join(" ").toLowerCase();
    return (activeCategory === "all" || activeCategory === group.id) && searchable.includes(query);
  });
  grid.replaceChildren();
  for (const group of visible) {
    const card = element("a", "tutorial-card");
    card.href = `#subject/${group.id}`;
    const visual = element("div", `subject-visual visual-${group.id}`);
    visual.setAttribute("aria-hidden", "true");
    visual.append(element("span", "subject-visual-symbol", group.symbol));
    const meta = element("div", "card-meta");
    meta.append(element("span", "", group.level), element("span", "", `${lessonsFor(group.id).length} TOPICS`));
    const link = element("span", "card-link", "Explore topics");
    link.append(element("b", "", "↗"));
    card.append(visual, meta, element("h3", "", group.title), element("p", "", group.summary), link);
    grid.append(card);
  }
  emptyState.hidden = visible.length > 0;
}

function showDialog(title, category) {
  dialogTitle.textContent = title;
  dialogCategory.textContent = category;
  dialogBody.replaceChildren();
  if (!dialog.open) dialog.showModal();
  dialogTitle.tabIndex = -1;
  dialogTitle.focus();
}

function showGroup(group) {
  showDialog(group.title, "Subject pathway");
  dialogBody.append(element("p", "", group.summary));
  const list = element("ul", "topic-list");
  for (const lesson of lessonsFor(group.id)) {
    const item = element("li");
    const link = element("a", "topic-link");
    link.href = `#lesson/${lesson.id}`;
    const title = element("strong", "", lesson.title);
    if (lesson.level) title.append(element("small", "topic-level", lesson.level));
    link.append(title, element("span", "", lesson.summary));
    item.append(link);
    list.append(item);
  }
  dialogBody.append(list);
}

async function showLesson(lesson) {
  const group = catalog.groups.find((item) => item.id === lesson.group);
  showDialog(lesson.title, lesson.level ? `${group.title} · ${lesson.level}` : group.title);
  const back = element("a", "topic-back", `← All ${group.title} topics`);
  back.href = `#subject/${group.id}`;
  const content = element("div", "lesson-content", "Loading guide…");
  dialogBody.append(back, content);
  const current = navigation;
  try {
    const response = await fetch(lesson.path);
    if (!response.ok) throw new Error("Guide unavailable");
    const markdown = await response.text();
    if (current !== navigation || !dialog.open) return;
    content.replaceChildren();
    const fragment = document.createElement("div");
    renderMarkdownInto(markdown, fragment);
    content.replaceChildren(...fragment.childNodes);
  } catch {
    if (current === navigation && dialog.open) content.textContent = "This guide could not be loaded. Please try again.";
  }
}

// Render template headings, paragraphs and lists as text nodes.
function renderMarkdownInto(markdown, container) {
  const source = markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "");
  let target = container;
  for (const block of source.trim().split(/\r?\n\s*\r?\n/)) {
    const text = block.trim();
    if (!text || text.startsWith("# ")) continue;
    if (text.startsWith("## ")) {
      const heading = text.slice(3).trim();
      if (heading.toLowerCase() === "answer") {
        const details = element("details", "answer-details");
        details.append(element("summary", "", "Show answer"));
        container.append(details);
        target = details;
      } else {
        target = container;
        container.append(element("h3", "", heading));
      }
    } else if (/^(?:[-*] |\d+\. )/.test(text)) {
      const list = element(/^\d+\. /.test(text) ? "ol" : "ul");
      for (const line of text.split(/\r?\n/)) {
        list.append(element("li", "", line.replace(/^(?:[-*] |\d+\. )/, "")));
      }
      target.append(list);
    } else {
      target.append(element("p", "", text.replace(/\r?\n/g, " ")));
    }
  }
}

function navigate() {
  if (!catalog) return;
  navigation += 1;
  const hash = window.location.hash;
  const group = catalog.groups.find((item) => hash === `#subject/${item.id}`);
  const lesson = catalog.lessons.find((item) => hash === `#lesson/${item.id}`);
  if (group) showGroup(group);
  else if (lesson) showLesson(lesson);
  else if (dialog.open) dialog.close();
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;
    filters.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    drawLibrary();
  });
});
searchInput.addEventListener("input", drawLibrary);
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
document.querySelector(".dialog-return").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  navigation += 1;
  if (/^#(?:subject|lesson)\//.test(window.location.hash)) history.replaceState(null, "", "#library");
});
window.addEventListener("hashchange", navigate);
document.querySelector("#year").textContent = new Date().getFullYear();

fetch("data/tutorials.json")
  .then((response) => {
    if (!response.ok) throw new Error("Catalog unavailable");
    return response.json();
  })
  .then((data) => {
    catalog = data;
    drawLibrary();
    navigate();
  })
  .catch(() => {
    grid.textContent = "The tutorial catalog is unavailable right now.";
    emptyState.hidden = true;
  });

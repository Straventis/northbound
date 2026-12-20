const areaNames = {
  mathematics: "Mathematics",
  "computing-data": "Computing & data",
  "engineering-science": "Science & engineering",
  "school-foundations": "School foundations",
  "test-prep": "Test prep",
  professional: "Professional",
};
const areaOrder = Object.keys(areaNames);
let subjects = [];
let activeArea = "all";
const groups = document.querySelector("#subject-groups");
const search = document.querySelector("#subject-search");
const empty = document.querySelector("#subject-empty");

function drawSubjects() {
  const query = search.value.trim().toLowerCase();
  const visible = subjects.filter((subject) => {
    return (activeArea === "all" || subject.area === activeArea)
      && `${subject.title} ${subject.area}`.toLowerCase().includes(query);
  });
  groups.replaceChildren();
  for (const area of areaOrder) {
    const entries = visible.filter((subject) => subject.area === area);
    if (entries.length === 0) continue;
    const section = document.createElement("section");
    section.className = "subject-group";
    const heading = document.createElement("h2");
    heading.textContent = areaNames[area];
    const count = document.createElement("span");
    count.textContent = `${String(entries.length).padStart(2, "0")} SUBJECTS`;
    heading.append(count);
    const list = document.createElement("div");
    list.className = "subject-list";
    entries.forEach((subject) => {
      const item = document.createElement("div");
      item.className = "subject-item";
      const name = document.createElement("span");
      name.textContent = subject.title;
      const id = document.createElement("code");
      id.textContent = subject.id;
      item.append(name, id);
      list.append(item);
    });
    section.append(heading, list);
    groups.append(section);
  }
  empty.hidden = visible.length !== 0;
}

document.querySelectorAll(".area-filters .filter-chip").forEach((button) => {
  button.addEventListener("click", () => {
    activeArea = button.dataset.area;
    document.querySelectorAll(".area-filters .filter-chip").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    drawSubjects();
  });
});
search.addEventListener("input", drawSubjects);
document.querySelector("#year").textContent = new Date().getFullYear();
fetch("data/subjects.json")
  .then((response) => {
    if (!response.ok) throw new Error("Could not load the subject catalog.");
    return response.json();
  })
  .then((catalog) => {
    subjects = catalog;
    document.querySelector("#subject-count").textContent = String(subjects.length).padStart(2, "0");
    drawSubjects();
  })
  .catch(() => {
    groups.textContent = "The subject catalog is unavailable right now.";
    empty.hidden = true;
  });

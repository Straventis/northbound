const guides = {
  "guide-1": {
    category: "PLANNING · 6 MIN READ",
    title: "Turn a broad goal into a workable plan",
    intro: "A useful plan connects the outcome you want to a small number of actions you can actually take.",
    steps: [
      ["Describe the outcome", "Write one sentence about what will be different when this work is complete. Keep it concrete enough that you could recognize it."],
      ["Name the constraints", "List the time, people, information, or decisions the work depends on. Mark what is fixed and what you can influence."],
      ["Choose the first milestones", "Pick two or three observable checkpoints between today and the outcome. Put them in the order they need to happen."],
      ["Make the first move small", "Choose one action you can start without waiting for the whole plan to be perfect. Give it an owner and a date."],
    ],
    prompt: "If I could make useful progress in the next 48 hours, what would I do first?",
  },
  "guide-2": {
    category: "DECISION MAKING · 5 MIN READ",
    title: "Make a decision with incomplete information",
    intro: "You rarely get every fact before a decision is due. Separate the unknowns that matter from the ones that can be learned later.",
    steps: [
      ["State the decision", "Write the choice in plain language and note when it needs to be made. If the decision can be revisited, say so."],
      ["Set the criteria", "Choose a few things the best option must do. Include practical limits such as time, cost, risk, or impact."],
      ["Sort facts from assumptions", "List what you know, what you believe, and what you do not know. Identify which uncertain point could change your choice."],
      ["Choose a next step", "Get one high value answer if time allows. Then decide, record the reason, and set a moment to review the result."],
    ],
    prompt: "What is the one unknown most likely to change my decision?",
  },
  "guide-3": {
    category: "COMMUNICATION · 4 MIN READ",
    title: "Prepare a focused working session",
    intro: "A good working session has a question to answer, the right inputs, and a clear finish line.",
    steps: [
      ["Choose one purpose", "Write the question the group should answer or the task it should complete. Use that to decide who needs to join."],
      ["Share context ahead of time", "Send only the information people need to participate. Point out any decision, draft, or data they should review."],
      ["Plan the work, not just the agenda", "Break the time into a few activities. Leave room to compare ideas, resolve open points, and agree on a conclusion."],
      ["Close with ownership", "Summarize decisions, next actions, owners, and dates before everyone leaves. Share the notes while they are still fresh."],
    ],
    prompt: "By the end of the session, what should be clearer or decided?",
  },
  "guide-4": {
    category: "PLANNING · 5 MIN READ",
    title: "Review progress and choose what comes next",
    intro: "A short review helps you keep what is working, address what is stuck, and update the plan with evidence.",
    steps: [
      ["Compare with the intended outcome", "Look at what has changed since the last review. Use observable results where you can, not only a sense of activity."],
      ["Notice what helped", "Name the actions, conditions, and decisions that made progress easier. Keep the practices that are still useful."],
      ["Surface friction", "Identify the biggest delay, uncertainty, or dependency. Decide whether it needs a conversation, a change of scope, or more information."],
      ["Set the next checkpoint", "Update the next few actions and choose when to look again. A plan should respond to what you learn."],
    ],
    prompt: "What did I learn that should change the next part of my plan?",
  },
};

const cards = [...document.querySelectorAll(".tutorial-card")];
const filters = [...document.querySelectorAll(".filter-chip")];
const searchInput = document.querySelector("#tutorial-search");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#tutorial-dialog");
let activeCategory = "all";

function updateLibrary() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
  for (const card of cards) {
    const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
    const matchesSearch = `${card.dataset.title} ${card.dataset.category} ${card.querySelector("p").textContent}`.toLowerCase().includes(query);
    const show = matchesCategory && matchesSearch;
    card.hidden = !show;
    if (show) visible += 1;
  }
  emptyState.hidden = visible !== 0;
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;
    filters.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    updateLibrary();
  });
});
searchInput.addEventListener("input", updateLibrary);

function renderGuide(id) {
  const guide = guides[id];
  if (!guide) return false;
  document.querySelector("#dialog-category").textContent = guide.category;
  document.querySelector("#dialog-title").textContent = guide.title;
  const body = document.querySelector("#dialog-body");
  body.replaceChildren();
  const intro = document.createElement("p");
  intro.textContent = guide.intro;
  body.append(intro);
  guide.steps.forEach(([heading, detail], index) => {
    const section = document.createElement("section");
    const title = document.createElement("h3");
    title.textContent = `${String(index + 1).padStart(2, "0")} / ${heading}`;
    const paragraph = document.createElement("p");
    paragraph.textContent = detail;
    section.append(title, paragraph);
    body.append(section);
  });
  const prompt = document.createElement("p");
  prompt.className = "prompt";
  prompt.textContent = guide.prompt;
  body.append(prompt);
  return true;
}

cards.forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    const id = card.getAttribute("href").slice(1);
    if (renderGuide(id)) dialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  const hash = window.location.hash;
  if (hash.startsWith("#guide-")) history.replaceState(null, "", "#library");
});
document.querySelector("#year").textContent = new Date().getFullYear();

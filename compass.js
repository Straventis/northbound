const compassRoot = document.documentElement;
const compassToggle = document.querySelector(".compass-toggle");
const compassPreference = "true-north-compass-paused";

if (compassToggle) {
  function setCompassPaused(paused) {
    compassRoot.toggleAttribute("data-compass-paused", paused);
    const label = paused ? "Resume compass animation" : "Pause compass animation";
    compassToggle.setAttribute("aria-label", label);
    compassToggle.title = label;
  }

  let paused = false;
  try {
    paused = localStorage.getItem(compassPreference) === "true";
  } catch {
    // Animation controls also work when storage is unavailable.
  }
  setCompassPaused(paused);
  compassRoot.classList.add("compass-controls-ready");
  compassToggle.addEventListener("click", () => {
    paused = !paused;
    setCompassPaused(paused);
    try {
      localStorage.setItem(compassPreference, String(paused));
    } catch {
      // Keep the current page preference in memory.
    }
  });
}

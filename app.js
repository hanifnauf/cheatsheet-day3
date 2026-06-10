const searchInput = document.querySelector("#searchInput");
const tabs = Array.from(document.querySelectorAll(".tab"));
const cards = Array.from(document.querySelectorAll(".card"));
const cardsWrap = document.querySelector("#cards");

let activeFilter = "all";
const emptyState = document.createElement("div");
emptyState.className = "empty-state";
emptyState.textContent = "Tidak ada kartu yang cocok dengan pencarian ini.";

function normalize(value) {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

function cardText(card) {
  return normalize(`${card.textContent} ${card.dataset.keywords || ""}`);
}

function applyFilters() {
  const query = normalize(searchInput.value);
  let visibleCount = 0;

  cards.forEach((card) => {
    const groupMatch = activeFilter === "all" || card.dataset.group === activeFilter;
    const textMatch = !query || cardText(card).includes(query);
    const visible = groupMatch && textMatch;
    card.classList.toggle("is-hidden", !visible);
    if (visible) visibleCount += 1;
  });

  if (visibleCount === 0 && !emptyState.isConnected) {
    cardsWrap.appendChild(emptyState);
  }

  if (visibleCount > 0 && emptyState.isConnected) {
    emptyState.remove();
  }
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activeFilter = tab.dataset.filter;
    tabs.forEach((item) => item.classList.toggle("is-active", item === tab));
    applyFilters();
  });
});

searchInput.addEventListener("input", applyFilters);

document.querySelectorAll("pre").forEach((pre) => {
  const button = document.createElement("button");
  button.className = "copy-btn";
  button.type = "button";
  button.textContent = "Copy";

  button.addEventListener("click", async () => {
    const code = pre.querySelector("code")?.innerText || "";
    try {
      await navigator.clipboard.writeText(code);
      button.textContent = "Copied";
      window.setTimeout(() => {
        button.textContent = "Copy";
      }, 1200);
    } catch {
      button.textContent = "Select";
      window.setTimeout(() => {
        button.textContent = "Copy";
      }, 1200);
    }
  });

  pre.appendChild(button);
});

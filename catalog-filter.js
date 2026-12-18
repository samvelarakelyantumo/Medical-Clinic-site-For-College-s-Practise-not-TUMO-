document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.querySelector(".search-input");
  const cards = document.querySelectorAll(".cards-grid .card");
  const emptyMessage = document.querySelector(".empty-msg");

  if (!cards.length) return;

  let activeCategory = "all";

  function applyFilters() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let visibleCount = 0;

    cards.forEach((card) => {
      const category = card.dataset.category || "";
      const searchableText = `${card.textContent} ${card.dataset.title || ""}`.toLowerCase();

      const matchesCategory = activeCategory === "all" || category === activeCategory;
      const matchesQuery = !query || searchableText.includes(query);

      const isVisible = matchesCategory && matchesQuery;
      card.hidden = !isVisible;

      if (isVisible) {
        visibleCount += 1;
      }
    });

    if (emptyMessage) {
      emptyMessage.hidden = visibleCount > 0;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category || "all";
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }
});
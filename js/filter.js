/* SnetTrip Filter Module (Tour & Hotel Multi-Criteria Filter) */
(function () {
  const formatVND = (amount) =>
    Number(amount || 0).toLocaleString("vi-VN") + "đ";

  const parseList = (value) =>
    (value || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

  function initCatalogFilter(root) {
    const grid = root.querySelector("[data-filter-grid]");
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll("[data-filter-item]"));
    const countEl = root.querySelector("[data-result-count]");
    const emptyEl = root.querySelector("[data-empty-state]");
    const chipsEl = root.querySelector("[data-active-chips]");
    const sortSelect = root.querySelector("[data-sort-select]");
    const searchInput = root.querySelector("[data-search-input]");
    const priceRange = root.querySelector("[data-price-range]");
    const priceLabel = root.querySelector("[data-price-label]");
    const resetButtons = root.querySelectorAll("[data-filter-reset]");
    const checkboxes = Array.from(
      root.querySelectorAll('input[type="checkbox"][data-filter-key]')
    );

    function getCheckedValues(key) {
      return checkboxes
        .filter((cb) => cb.dataset.filterKey === key && cb.checked)
        .map((cb) => cb.value);
    }

    function matchesFilters(card) {
      const keyword = (searchInput?.value || "").trim().toLowerCase();
      if (keyword) {
        const hay = (card.dataset.keywords || card.textContent || "").toLowerCase();
        if (!hay.includes(keyword)) return false;
      }

      if (priceRange) {
        const maxPrice = Number(priceRange.value);
        const itemPrice = Number(card.dataset.price || 0);
        if (itemPrice > maxPrice) return false;
      }

      // Nhóm khóa lọc dạng single value (region, type, transport, stars, duration...)
      const activeKeys = new Set(checkboxes.map((cb) => cb.dataset.filterKey));
      for (const key of activeKeys) {
        const selected = getCheckedValues(key);
        if (selected.length === 0) continue;

        if (key === "amenity") {
          const itemAmenities = parseList(card.dataset.amenities);
          const hasAll = selected.every((a) => itemAmenities.includes(a));
          if (!hasAll) return false;
        } else if (key === "priceBucket") {
          const price = Number(card.dataset.price || 0);
          const matchBucket = selected.some((bucket) => {
            if (bucket === "duoi-2tr") return price < 2000000;
            if (bucket === "2-5tr") return price >= 2000000 && price <= 5000000;
            if (bucket === "5-10tr") return price > 5000000 && price <= 10000000;
            if (bucket === "tren-10tr") return price > 10000000;
            return true;
          });
          if (!matchBucket) return false;
        } else if (key === "minScore") {
          const score = Number(card.dataset.score || 0);
          const minRequired = Math.max(...selected.map(Number));
          if (score < minRequired) return false;
        } else {
          const cardVal = card.dataset[key] || "";
          if (!selected.includes(cardVal)) return false;
        }
      }

      return true;
    }

    function renderChips() {
      if (!chipsEl) return;
      chipsEl.innerHTML = "";

      checkboxes
        .filter((cb) => cb.checked)
        .forEach((cb) => {
          const label = cb.dataset.label || cb.value;
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "filter-chip";
          chip.textContent = `${label} ×`;
          chip.addEventListener("click", () => {
            cb.checked = false;
            apply();
          });
          chipsEl.appendChild(chip);
        });
    }

    function sortCards(visibleCards) {
      if (!sortSelect) return visibleCards;
      const mode = sortSelect.value;
      const sorted = [...visibleCards];

      if (mode === "price-asc") {
        sorted.sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price));
      } else if (mode === "price-desc") {
        sorted.sort((a, b) => Number(b.dataset.price) - Number(a.dataset.price));
      } else if (mode === "rating-desc") {
        sorted.sort((a, b) => Number(b.dataset.score || 0) - Number(a.dataset.score || 0));
      }

      sorted.forEach((card) => grid.appendChild(card));
      return sorted;
    }

    function apply() {
      if (priceRange && priceLabel) {
        priceLabel.textContent = `Đến ${formatVND(priceRange.value)}`;
      }

      const visible = [];
      cards.forEach((card) => {
        const show = matchesFilters(card);
        card.hidden = !show;
        if (show) visible.push(card);
      });

      sortCards(visible);
      renderChips();

      if (countEl) {
        const unit = root.dataset.unitLabel || "kết quả";
        countEl.textContent = `Tìm thấy ${visible.length} ${unit}`;
      }
      if (emptyEl) {
        emptyEl.hidden = visible.length > 0;
      }
    }

    function resetAll() {
      checkboxes.forEach((cb) => (cb.checked = false));
      if (searchInput) searchInput.value = "";
      if (priceRange) priceRange.value = priceRange.max;
      if (sortSelect) sortSelect.value = "default";
      apply();
    }

    checkboxes.forEach((cb) => cb.addEventListener("change", apply));
    if (searchInput) searchInput.addEventListener("input", apply);
    if (priceRange) priceRange.addEventListener("input", apply);
    if (sortSelect) sortSelect.addEventListener("change", apply);
    resetButtons.forEach((btn) => btn.addEventListener("click", resetAll));

    apply();
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-filter-root]").forEach(initCatalogFilter);
  });
})();
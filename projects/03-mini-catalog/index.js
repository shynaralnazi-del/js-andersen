const items = [
  { id: 1, title: "JS Core Fundamentals", category: "course", price: 49, inStock: true },
  { id: 2, title: "DOM & Events Lab", category: "course", price: 39, inStock: true },
  { id: 3, title: "DevTools Audit Checklist", category: "guide", price: 19, inStock: false },
  { id: 4, title: "HTTP Request Builder", category: "tool", price: 29, inStock: true },
  { id: 5, title: "Regex Cheat Pack", category: "guide", price: 15, inStock: true },
  { id: 6, title: "API Mock Runner", category: "tool", price: 59, inStock: false },
];

const categoryFilter = document.getElementById("categoryFilter");
const stockFilter = document.getElementById("stockFilter");
const maxPriceFilter = document.getElementById("maxPriceFilter");
const summaryEl = document.getElementById("summary");
const gridEl = document.getElementById("catalogGrid");

function getFilteredItems() {
  const category = categoryFilter.value;
  const onlyInStock = stockFilter.checked;
  const rawMaxPrice = maxPriceFilter.value.trim();
  const maxPrice = rawMaxPrice === "" ? Infinity : Number(rawMaxPrice);

  return items.filter((item) => {
    const matchesCategory = category === "all" || item.category === category;
    const matchesStock = !onlyInStock || item.inStock;
    const matchesPrice = Number.isNaN(maxPrice) || maxPrice < 0 ? true : item.price <= maxPrice;
    return matchesCategory && matchesStock && matchesPrice;
  });
}

function renderCatalog() {
  const filtered = getFilteredItems();
  const totalPrice = filtered.reduce((sum, item) => sum + item.price, 0);

  summaryEl.textContent = `Showing ${filtered.length} of ${items.length} items • Total: $${totalPrice}`;

  if (filtered.length === 0) {
    gridEl.innerHTML = `<p class="summary">No items match the selected filters.</p>`;
    return;
  }

  gridEl.innerHTML = filtered
    .map((item) => {
      const stockClass = item.inStock ? "in-stock" : "out-of-stock";
      const stockLabel = item.inStock ? "In stock" : "Out of stock";

      return `
        <article class="card">
          <div class="meta">${item.category}</div>
          <h3>${item.title}</h3>
          <div class="price">$${item.price}</div>
          <span class="badge ${stockClass}">${stockLabel}</span>
        </article>
      `;
    })
    .join("");
}

categoryFilter.addEventListener("change", renderCatalog);
stockFilter.addEventListener("change", renderCatalog);
maxPriceFilter.addEventListener("input", renderCatalog);

renderCatalog();

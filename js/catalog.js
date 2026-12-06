//фильтр «Группа» (свойство group)

function formatPrice(value) {
  return value.toLocaleString("ru-RU") + " ₽";
}

function uniqueValues(list, key) {
  const values = [...new Set(list.map((item) => item[key]))];
  values.sort((a, b) => String(a).localeCompare(String(b), "ru"));
  return values;
}

function renderCard(product) {
  const badge = product.inStock
    ? ""
    : '<span class="badge">Нет в наличии</span>';

  return `
    <article class="card" data-id="${product.id}"
             data-description="${product.description}">
      <img src="../img/${product.image}" alt="${product.name}">
      <h3>
        <a href="product.html?id=${product.id}">${product.name}</a>
      </h3>
      <p class="card__category">${product.category}</p>
      <p class="card__price">${formatPrice(product.price)}</p>
      ${badge}
      <button type="button" class="card__quick">Быстрый просмотр</button>
    </article>
  `;
}

function renderCatalog(list, container) {
  if (list.length === 0) {
    container.innerHTML =
      '<p class="catalog__empty">По заданным условиям ничего не найдено.</p>';
    return;
  }
  container.innerHTML = list.map(renderCard).join("");
}

function fillSelect(select, list, key) {
  if (!select) return;
  const values = uniqueValues(list, key);
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.append(option);
  });
}

function readFilters(form) {
  const f = form.elements;
  return {
    query: f.query.value.trim().toLowerCase(),
    category: f.category.value,
    group: f.group.value,
    inStock: f.inStock.checked,
    sort: f.sort.value,
  };
}

function filterProducts(list, filters) {
  return list.filter(
    (p) =>
      (filters.category === "" || p.category === filters.category) &&
      (filters.group === "" || p.group === filters.group) &&
      (!filters.inStock || p.inStock) &&
      p.name.toLowerCase().includes(filters.query),
  );
}

function sortProducts(list, order) {
  const sorted = [...list];
  if (order === "price-asc") sorted.sort((a, b) => a.price - b.price);
  if (order === "price-desc") sorted.sort((a, b) => b.price - a.price);
  if (order === "name")
    sorted.sort((a, b) => a.name.localeCompare(b.name, "ru"));
  return sorted;
}

function initCatalog() {
  const catalog = document.querySelector("#catalog");
  const form = document.querySelector("#filters");
  if (!catalog || !form) return;

  fillSelect(form.elements.category, products, "category");
  fillSelect(form.elements.group, products, "group");

  function render() {
    const filters = readFilters(form);
    const filtered = filterProducts(products, filters);
    const list = sortProducts(filtered, filters.sort);
    renderCatalog(list, catalog);
  }

  form.addEventListener("input", render);
  form.addEventListener("submit", (event) => event.preventDefault());

  render();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initCatalog);
} else {
  initCatalog();
}

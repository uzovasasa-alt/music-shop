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
      <button type="button" class="card__add" ${product.inStock ? "" : "disabled"}>В корзину</button>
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
    minPrice:
      f.minPrice && f.minPrice.value !== "" ? Number(f.minPrice.value) : 0,
    maxPrice:
      f.maxPrice && f.maxPrice.value !== ""
        ? Number(f.maxPrice.value)
        : Infinity,
  };
}

function filterProducts(list, filters) {
  return list.filter(
    (p) =>
      (filters.category === "" || p.category === filters.category) &&
      (filters.group === "" || p.group === filters.group) &&
      (!filters.inStock || p.inStock) &&
      (p.name.toLowerCase().includes(filters.query) ||
        p.description.toLowerCase().includes(filters.query)) &&
      p.price >= filters.minPrice &&
      p.price <= filters.maxPrice,
  );
}

function sortProducts(list, order) {
  let result = [...list];

  if (order === "under-1000") {
    result = result.filter((p) => p.price < 1000);
  } else if (order === "over-1000") {
    result = result.filter((p) => p.price >= 1000);
  }

  if (
    order === "price-asc" ||
    order === "under-1000" ||
    order === "over-1000"
  ) {
    result.sort((a, b) => a.price - b.price);
  }
  if (order === "price-desc") result.sort((a, b) => b.price - a.price);
  if (order === "name")
    result.sort((a, b) => a.name.localeCompare(b.name, "ru"));
  if (order === "name-desc")
    result.sort((a, b) => b.name.localeCompare(a.name, "ru"));

  return result;
}
function initCatalog() {
  const catalog = document.querySelector("#catalog");
  const form = document.querySelector("#filters");
  if (!catalog || !form) return;

  fillSelect(form.elements.category, products, "category");
  fillSelect(form.elements.group, products, "group");
  form.addEventListener("input", render);
  form.addEventListener("change", render);
  form.addEventListener("submit", (event) => event.preventDefault());

  function render() {
    const filters = readFilters(form);
    const filtered = filterProducts(products, filters);
    const list = sortProducts(filtered, filters.sort);
    renderCatalog(list, catalog);
  }
  form.addEventListener("input", render);
  form.addEventListener("change", render);
  form.addEventListener("submit", (event) => event.preventDefault());
  form.addEventListener("input", render);
  form.addEventListener("submit", (event) => event.preventDefault());
  catalog.addEventListener("click", (event) => {
    const button = event.target.closest(".card__add");
    if (!button || button.disabled) return;
    const id = Number(button.closest(".card").dataset.id);
    addToCart(id);
    button.textContent = "Добавлено ✓";
    setTimeout(() => {
      button.textContent = "В корзину";
    }, 1000);
  });
  const clearBtn = document.querySelector("#cart-clear");
  if (clearBtn) {
    clearBtn.addEventListener("click", clearCart);
  }
  const profile = document.querySelector("#profile");
  if (profile) {
    function loadProfile() {
      try {
        return JSON.parse(localStorage.getItem("melody_profile")) || {};
      } catch (error) {
        return {};
      }
    }
    function showProfile() {
      const data = loadProfile();
      profile.elements.userName.value = data.userName || "";
      profile.elements.city.value = data.city || "";
      const text = document.querySelector("#profile-text");
      if (text) {
        text.textContent = data.userName
          ? data.userName + ", " + data.city
          : "";
      }
    }
    profile.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = {
        userName: profile.elements.userName.value.trim(),
        city: profile.elements.city.value.trim(),
      };
      localStorage.setItem("melody_profile", JSON.stringify(data));
      showProfile();
    });
    showProfile();
  }
  render();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initCatalog);
} else {
  initCatalog();
}

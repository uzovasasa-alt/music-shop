async function loadExtra(productId) {
  const list = document.querySelector("#extra-list");
  const status = document.querySelector("#extra-status");
  if (!list || !status) return;

  list.innerHTML = "";
  status.hidden = false;
  status.className = "status status--loading";
  status.textContent = "Загружаем материалы…";

  const rows = await loadOptional("../data/media.json", null);
  if (rows === null) {
    status.className = "status status--error";
    status.textContent = "Не удалось загрузить материалы.";
    return;
  }

  const mine = rows.filter((row) => row.productId === productId);
  if (mine.length === 0) {
    status.className = "status status--empty";
    status.textContent = "Материалов пока нет.";
    return;
  }

  status.hidden = true;
  mine.forEach((row) => {
    const li = document.createElement("li");
    li.textContent = row.type + ": " + row.title;
    list.append(li);
  });
}

async function initProduct() {
  const id = getId(location.search);

  document.querySelectorAll(".product").forEach((el) => {
    el.hidden = el.id !== "product-" + id;
  });

  await loadExtra(id);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initProduct);
} else {
  initProduct();
}

async function loadJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Не удалось загрузить ${url}: ответ ${response.status}`);
  }
  return response.json();
}

async function loadProducts() {
  const data = await loadJson("../data/products.json");
  if (!Array.isArray(data)) {
    throw new Error("В products.json должен быть список товаров");
  }
  return data;
}

async function loadOptional(url, fallback) {
  try {
    return await loadJson(url);
  } catch (error) {
    console.error(error);
    return fallback;
  }
}

function getId(search) {
  return Number(new URLSearchParams(search).get("id")) || 1;
}

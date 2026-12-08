const CART_KEY = "melody_cart";
function loadCart() {
  try {
    const list = JSON.parse(localStorage.getItem(CART_KEY));
    return Array.isArray(list) ? list : [];
  } catch (error) {
    return [];
  }
}
function saveCart(list) {
  localStorage.setItem(CART_KEY, JSON.stringify(list));
  updateCartCount();
}
function addToCart(id) {
  const list = loadCart();
  list.push(id);
  saveCart(list);
}
function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartCount();
}
function updateCartCount() {
  document.querySelectorAll(".cart-count").forEach((element) => {
    element.textContent = loadCart().length;
  });
}
updateCartCount();
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".product__form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const product = form.closest(".product");
      if (!product) return;
      const id = Number(product.id.replace("product-", ""));
      if (!id) return;
      const qty = Number(form.elements.qty?.value) || 1;
      for (let i = 0; i < qty; i++) {
        addToCart(id);
      }
      const btn = form.querySelector('button[type="submit"]');
      if (btn) {
        const prev = btn.textContent;
        btn.textContent = "Добавлено ✓";
        setTimeout(() => {
          btn.textContent = prev;
        }, 1000);
      }
    });
  });
});

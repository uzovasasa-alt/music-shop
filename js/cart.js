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

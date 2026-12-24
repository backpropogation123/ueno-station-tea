const CART_KEY = "sankouen-cart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  renderCartCount();
}

function addToCart(item) {
  const cart = getCart();
  const found = cart.find((row) => row.id === item.id);
  if (found) found.qty += 1;
  else cart.push({ ...item, qty: 1 });
  saveCart(cart);
}

function setQty(id, qty) {
  let cart = getCart();
  if (qty <= 0) cart = cart.filter((row) => row.id !== id);
  else cart = cart.map((row) => (row.id === id ? { ...row, qty } : row));
  saveCart(cart);
}

function cartCount() {
  return getCart().reduce((n, row) => n + row.qty, 0);
}

function cartTotal() {
  return getCart().reduce((n, row) => n + row.price * row.qty, 0);
}

function money(n) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
}

function renderCartCount() {
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    const n = cartCount();
    el.textContent = n ? String(n) : "";
    el.hidden = n === 0;
  });
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-add]");
  if (!btn) return;
  addToCart({
    id: btn.dataset.id,
    name: btn.dataset.name,
    price: Number(btn.dataset.price),
    img: btn.dataset.img,
  });
  btn.textContent = "In the bag";
  setTimeout(() => {
    btn.textContent = "Add to bag";
  }, 900);
});

document.addEventListener("DOMContentLoaded", renderCartCount);

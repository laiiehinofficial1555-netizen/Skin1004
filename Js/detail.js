const cartIcon = document.querySelector("#cartToggle");
const cart = document.querySelector(".cart");
const cartClose = document.querySelector("#cart-close");
const cartContent = document.querySelector(".cart-container");
const totalPriceEl = document.querySelector(".total-price");
const STORAGE_KEY = "skin1004-cart";

const readCart = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

const saveCart = (items) => localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
let cartItems = readCart();

cartIcon?.addEventListener("click", () => cart?.classList.add("active"));
cartClose?.addEventListener("click", () => cart?.classList.remove("active"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") cart?.classList.remove("active");
});

function updateCartTotal() {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (totalPriceEl) totalPriceEl.textContent = `$${total.toFixed(2)}`;
  document.querySelectorAll(".cart-count").forEach((node) => {
    node.textContent = String(cartItems.reduce((sum, item) => sum + item.quantity, 0));
  });
}

function renderCart() {
  if (!cartContent) return;
  cartContent.innerHTML = cartItems.length
    ? ""
    : '<p class="cart-empty">Your cart is empty.</p>';

  cartItems.forEach((item) => {
    const box = document.createElement("div");
    box.className = "cart-box";
    box.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-img">
      <div class="cart-detail">
        <h2 class="cart-product-title">${item.name}</h2>
        <span class="cart-price">$${item.price.toFixed(2)}</span>
        <div class="cardqty">
          <button class="decrement" aria-label="Decrease ${item.name} quantity">-</button>
          <span class="number">${item.quantity}</span>
          <button class="increment" aria-label="Increase ${item.name} quantity">+</button>
        </div>
      </div>
      <button class="cart-remove" aria-label="Remove ${item.name}">
        <i class="fa-solid fa-trash"></i>
      </button>
    `;
    box.querySelector(".increment").addEventListener("click", () => {
      item.quantity += 1;
      saveCart(cartItems);
      renderCart();
    });
    box.querySelector(".decrement").addEventListener("click", () => {
      item.quantity -= 1;
      if (item.quantity < 1) cartItems = cartItems.filter((entry) => entry.id !== item.id);
      saveCart(cartItems);
      renderCart();
    });
    box.querySelector(".cart-remove").addEventListener("click", () => {
      cartItems = cartItems.filter((entry) => entry.id !== item.id);
      saveCart(cartItems);
      renderCart();
    });
    cartContent.appendChild(box);
  });
  updateCartTotal();
}

document.addEventListener("click", (event) => {
  const button = event.target.closest(".btn-add-cart");
  if (!button) return;
  const productBox = button.closest(".card_b, .card_body");
  if (!productBox) return;

  const titleElement = productBox.querySelector(".card-title");
  const name = titleElement?.childNodes[0]?.textContent?.trim() || titleElement?.textContent?.trim();
  const priceText = productBox.querySelector(".price-now")?.textContent || "$0";
  const price = Number.parseFloat(priceText.replace(/[^0-9.]/g, ""));
  const image = productBox.querySelector("img")?.src || "";
  const id = name.toLowerCase();
  const existing = cartItems.find((item) => item.id === id);

  if (existing) existing.quantity += 1;
  else cartItems.push({ id, name, price, image, quantity: 1 });

  saveCart(cartItems);
  renderCart();
  cart?.classList.add("active");
  button.textContent = "Added";
  setTimeout(() => (button.textContent = "Add to Cart"), 900);
});

renderCart();
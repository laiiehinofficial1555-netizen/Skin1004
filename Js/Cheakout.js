const checkoutBody = document.querySelector("#checkoutBody");
const CART_KEY = "skin1004-cart";

function readCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

let cartItems = readCart();
let selectedCourier = "VET";
const FREE_DELIVERY_MINIMUM = 50;
const courierPrices = { VET: 3, ZTO: 2.5, "J&T": 3.5 };

function formatMoney(value) {
  return `$${value.toFixed(2)}`;
}

function saveAndRender() {
  localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  renderCheckout();
}

function renderCheckout() {
  if (!checkoutBody) return;

  if (!cartItems.length) {
    checkoutBody.innerHTML = `
      <div class="checkout-empty">
        <i class="fa-solid fa-basket-shopping"></i>
        <h2>Your cart is empty</h2>
        <a href="viewallproduct.html">Continue shopping</a>
      </div>
    `;
  } else {
    checkoutBody.innerHTML = cartItems.map((item) => `
      <div class="product-display" data-id="${item.id}">
        <div class="pro1">
          <img src="${item.image}" alt="${item.name}">
          <span>${item.name}</span>
        </div>
        <span class="pr1">${formatMoney(item.price)}</span>
        <div class="cardqty">
          <button class="checkout-decrement" aria-label="Decrease quantity">-</button>
          <span class="number">${item.quantity}</span>
          <button class="checkout-increment" aria-label="Increase quantity">+</button>
        </div>
        <span class="suntotal">${formatMoney(item.price * item.quantity)}</span>
        <button class="checkout-remove" aria-label="Remove ${item.name}">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `).join("");

    checkoutBody.querySelectorAll(".product-display").forEach((row) => {
      const item = cartItems.find((entry) => entry.id === row.dataset.id);
      if (!item) return;
      row.querySelector(".checkout-increment").addEventListener("click", () => {
        item.quantity += 1;
        saveAndRender();
      });
      row.querySelector(".checkout-decrement").addEventListener("click", () => {
        item.quantity -= 1;
        if (item.quantity < 1) cartItems = cartItems.filter((entry) => entry.id !== item.id);
        saveAndRender();
      });
      row.querySelector(".checkout-remove").addEventListener("click", () => {
        cartItems = cartItems.filter((entry) => entry.id !== item.id);
        saveAndRender();
      });
    });
  }

  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = selectedCourier && subtotal > 0 && subtotal < FREE_DELIVERY_MINIMUM
    ? courierPrices[selectedCourier]
    : 0;
  const discount = subtotal >= 100 ? subtotal * 0.1 : 0;
  const total = subtotal + delivery - discount;

  document.querySelector("#sumItems").textContent = itemCount;
  document.querySelector("#sumSubtotal").textContent = formatMoney(subtotal);
  document.querySelector("#sumDelivery").textContent = formatMoney(delivery);
  document.querySelector("#sumDiscount").textContent = formatMoney(discount);
  document.querySelector("#sumTotal").textContent = formatMoney(total);
}

document.querySelector("#buyNow")?.addEventListener("click", () => {
  if (!cartItems.length) {
    alert("Your cart is empty.");
    return;
  }
  openCheckoutModal();
});

function getCheckoutTotals() {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal >= FREE_DELIVERY_MINIMUM ? 0 : courierPrices[selectedCourier];
  const discount = subtotal >= 100 ? subtotal * 0.1 : 0;
  return { subtotal, delivery, discount, total: subtotal + delivery - discount };
}

function openCheckoutModal() {
  const modal = document.querySelector("#checkoutModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  showCheckoutStep(1);
  updateCourierPrices();
  setTimeout(() => document.querySelector("#customerName")?.focus(), 50);
}

function closeCheckoutModal() {
  const modal = document.querySelector("#checkoutModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  showCheckoutStep(1);
}

function showCheckoutStep(step) {
  const deliveryStep = document.querySelector("#deliveryStep");
  const paymentStep = document.querySelector("#paymentStep");
  const backButton = document.querySelector("#checkoutBack");
  const nextButton = document.querySelector("#checkoutNext");

  deliveryStep.hidden = step !== 1;
  paymentStep.hidden = step !== 2;
  backButton.hidden = step !== 2;
  document.querySelector("#checkoutStep").textContent = `${step} / 2`;
  document.querySelector("#checkoutDialogTitle").textContent =
    step === 1 ? "Delivery Details" : "Payment";
  nextButton.textContent = step === 1 ? "Continue to Payment" : "Confirm Order";
  nextButton.disabled = false;
  if (step === 2) updateConfirmation();
}

function updateCourierPrices() {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const free = subtotal >= FREE_DELIVERY_MINIMUM;
  document.querySelectorAll("[data-courier-price]").forEach((label) => {
    const courier = label.dataset.courierPrice;
    label.textContent = free ? "FREE" : formatMoney(courierPrices[courier]);
  });
  document.querySelector("#deliveryRule").textContent =
    free
      ? "You qualify for free delivery."
      : `Add ${formatMoney(FREE_DELIVERY_MINIMUM - subtotal)} more for free delivery.`;
  renderCheckout();
}

function updateConfirmation() {
  const totals = getCheckoutTotals();
  const courierName = selectedCourier === "J&T"
    ? "J&T Express"
    : `${selectedCourier} Express`;
  document.querySelector("#confirmAddress").textContent =
    `${document.querySelector("#houseNumber").value}, ${document.querySelector("#streetAddress").value}, ${document.querySelector("#cityAddress").value}`;
  document.querySelector("#confirmCourier").textContent =
    `${courierName} - ${totals.delivery === 0 ? "Free delivery" : formatMoney(totals.delivery)}`;
  document.querySelector("#confirmSubtotal").textContent = formatMoney(totals.subtotal);
  document.querySelector("#confirmDelivery").textContent =
    totals.delivery === 0 ? "FREE" : formatMoney(totals.delivery);
  document.querySelector("#confirmDiscount").textContent = formatMoney(totals.discount);
  document.querySelector("#confirmTotal").textContent = formatMoney(totals.total);
}

document.querySelectorAll('input[name="courier"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    selectedCourier = radio.value;
    updateCourierPrices();
  });
});

document.querySelectorAll("[data-close-modal]").forEach((control) => {
  control.addEventListener("click", closeCheckoutModal);
});

document.querySelector("#checkoutBack")?.addEventListener("click", () => showCheckoutStep(1));

document.querySelector("#deliveryForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const paymentStep = document.querySelector("#paymentStep");
  if (paymentStep.hidden) {
    showCheckoutStep(2);
    return;
  }

  if (!document.querySelector("#paymentConfirmed").checked) {
    document.querySelector("#paymentConfirmed").focus();
    alert("Please confirm that the QR payment is completed.");
    return;
  }

  const nextButton = document.querySelector("#checkoutNext");
  nextButton.disabled = true;
  nextButton.textContent = "Order confirmed";

  const order = {
    number: `SK-${Date.now()}`,
    customer: document.querySelector("#customerName").value,
    phone: document.querySelector("#customerPhone").value,
    address: {
      house: document.querySelector("#houseNumber").value,
      street: document.querySelector("#streetAddress").value,
      city: document.querySelector("#cityAddress").value
    },
    courier: selectedCourier,
    totals: getCheckoutTotals(),
    items: cartItems
  };
  localStorage.setItem("skin1004-last-order", JSON.stringify(order));
  localStorage.removeItem(CART_KEY);
  cartItems = [];

  setTimeout(() => {
    window.location.assign("../index.html");
  }, 500);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.querySelector("#checkoutModal")?.classList.contains("open")) {
    closeCheckoutModal();
  }
});

renderCheckout();
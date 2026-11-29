console.log("WISHLIST FILE RUNNING");

// ---------- jab element yk element  in html ----------
const wishlistToggle = document.querySelector("#FavoriteToggle");
const wishlistPanel = document.querySelector("#wishlistPanel");
const wishlistOverlay = document.querySelector("#wishlistOverlay");
const wishlistClose = document.querySelector("#wishlistClose");
const wishlistContinue = document.querySelector("#wishlistContinue");
const wishlistBody = document.querySelector("#wishlistBody");
const wishlistCount = document.querySelector("#wishlistCount");

// ---------- open and close panel ----------
function openWishlist() {
  wishlistPanel.classList.add("open");
  wishlistOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeWishlist() {
  wishlistPanel.classList.remove("open");
  wishlistOverlay.classList.remove("open");
  document.body.style.overflow = "";
}
wishlistToggle.addEventListener("click", openWishlist);
wishlistClose.addEventListener("click", closeWishlist);
wishlistContinue.addEventListener("click", closeWishlist);
wishlistOverlay.addEventListener("click", closeWishlist);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeWishlist();
});

// check  product mean wishlist nv
function isInWishlist(title) {
  const titles = wishlistBody.querySelectorAll(".wishlist-product-title");
  for (let item of titles) {
    if (item.textContent === title) return true;
  }
  return false;
}

//  update  heart number  and mss empty if ot tan add product
function updateWishlist() {
  const items = wishlistBody.querySelectorAll(".wishlist-item");
  const hasItems = items.length > 0;

  wishlistCount.textContent = `(${items.length})`;

  wishlistToggle.classList.toggle("fa-solid", hasItems);
  wishlistToggle.classList.toggle("fa-regular", !hasItems);
  wishlistToggle.classList.toggle("active", hasItems);

  const emptyMsg = wishlistBody.querySelector(".wishlist-empty");
  if (!hasItems && !emptyMsg) {
    wishlistBody.innerHTML = '<p class="wishlist-empty">Your wishlist is empty.</p>';
  }
  if (hasItems && emptyMsg) {
    emptyMsg.remove();
  }

  document.querySelectorAll(".card_b, .card_body").forEach((card) => {
    const heart = card.querySelector(".heart");
    const titleEl = card.querySelector(".card-title");
    if (!heart || !titleEl) return;
    const inList = isInWishlist(titleEl.textContent.trim());
    heart.classList.toggle("fa-solid", inList);
    heart.classList.toggle("fa-regular", !inList);
    heart.classList.toggle("active", inList);
  });
}


function removeFromWishlist(title) {
  wishlistBody.querySelectorAll(".wishlist-item").forEach((item) => {
    const itemTitle = item.querySelector(".wishlist-product-title").textContent;
    if (itemTitle === title) item.remove();
  });
  updateWishlist();
}

// add product to wishlist
function addToWishlist(productbox) {
  const productImgSrc = productbox.querySelector("img").src;
  const productTitle = productbox.querySelector(".card-title").textContent.trim();
  const productPrice = productbox.querySelector(".price-now").textContent;

  // ber sin product mean in wish list hx pel click bsd mdg tt vea ng dork jenh pi wishlist panel
  if (isInWishlist(productTitle)) {
    removeFromWishlist(productTitle);
    return;
  }
// store product 
  const wishlistBox = document.createElement("div");
  wishlistBox.classList.add("wishlist-item");
  wishlistBox.innerHTML = `
    <img src="${productImgSrc}" alt="" class="wishlist-img" />
    <div class="wishlist-info">
      <p class="wishlist-product-title wishlist-name">${productTitle}</p>
      <p class="wishlist-price">${productPrice}</p>
    </div>
    <button class="wishlist-remove" aria-label="Remove">
      <i class="fa-regular fa-trash-can"></i>
    </button>
  `;
  wishlistBody.appendChild(wishlistBox);

  wishlistBox.querySelector(".wishlist-remove").addEventListener("click", () => {
    wishlistBox.remove();
    updateWishlist();
  });

  updateWishlist();
}


document.addEventListener("click", (e) => {
  const heart = e.target.closest(".heart");
  if (!heart) return;

  const productbox = heart.closest(".card_b, .card_body");
  if (productbox) addToWishlist(productbox);
});


updateWishlist();
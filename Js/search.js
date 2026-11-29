
// search panel open and close panel
const searchToggle = document.getElementById("searchToggle");
const searchPanel = document.getElementById("searchPanel");
const searchClose = document.getElementById("searchClose");
const searchInput = document.getElementById("searchInput");

searchToggle?.addEventListener("click", () => {
  searchPanel.classList.toggle("active");
  if (searchPanel.classList.contains("active")) {
    searchInput.focus();
  }
});

searchClose?.addEventListener("click", () => {
  searchPanel.classList.remove("active");
});

// close search with Esc
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    searchPanel.classList.remove("active");
  }
});
//endsearh..

//search by name and result
const productsearch = document.getElementById("resultsearch");
const search = document.getElementById("searchInput");

function displayProduct(data) {
  if (!productsearch) return;
  productsearch.innerHTML = "";

  if (data.length === 0) {
    productsearch.innerHTML = "<p>Product not found!</p>";
    return;
  }

  data.forEach((p) => {
    productsearch.innerHTML += `
      <button type="button" class="resultsearch" data-product-id="${p.id}">
        <i class="fa-solid fa-magnifying-glass"></i>
        <span>${p.Name}</span>
        <strong>$${Number(p.Price).toFixed(2)}</strong>
      </button>
    `;
  });
  productsearch.querySelectorAll(".resultsearch").forEach((result) => {
    result.addEventListener("click", () => {
      searchPanel.classList.remove("active");
      const nestedPage = window.location.pathname.includes("/Page/");
      const shopPage = nestedPage ? "viewallproduct.html" : "Page/viewallproduct.html";
      window.location.assign(`${shopPage}?product=${encodeURIComponent(result.dataset.productId)}`);
    });
  });
}

search?.addEventListener("input", function () {
  const keyword = search.value.trim().toLowerCase();

  const result = Products.filter((p) => {
    return p.Name.toLowerCase().includes(keyword);
  });

  displayProduct(result);
});


// search 
// Edit this list to change the products. Every product shows in the grid and in its popup.
const ORDER_LINK = "https://www.instagram.com/the_maze_11"; // where customers order
// Products per page. women.html sets window.CATEGORY = "women".
// Add/remove lines to change what is shown. Leave price "" to hide it.
const CATALOG = {
  men: [
    { name: "The Maze World - 50 ml", price: "", img: "img/product-1.jpg", desc: "" },
    { name: "The Maze World - 50 ml", price: "", img: "img/product-2.jpg", desc: "" },
    { name: "The Maze World - 50 ml", price: "", img: "img/product-3.jpg", desc: "" },
    { name: "The Maze World - 50 ml", price: "", img: "img/product-4.jpg", desc: "" },
  ],
  women: [
    // Replace these with your women's perfume photos when you have them
    { name: "The Maze World - 50 ml", price: "", img: "img/product-1.jpg", desc: "" },
    { name: "The Maze World - 50 ml", price: "", img: "img/product-3.jpg", desc: "" },
  ],
};
const PRODUCTS = CATALOG[window.CATEGORY || "men"];

const grid = document.getElementById("products");
const overlay = document.getElementById("preview-overlay");

function esc(t) {
  const d = document.createElement("div");
  d.textContent = t;
  return d.innerHTML;
}

// Build the product cards
PRODUCTS.forEach((p, i) => {
  const card = document.createElement("div");
  card.className = "product";
  card.dataset.index = i;
  card.innerHTML = `<img src="${esc(p.img)}" alt="${esc(p.name)}">
    <h3>${esc(p.name)}</h3>
    ${p.price ? `<div class="price">${esc(p.price)}</div>` : ""}`;
  card.addEventListener("click", () => openPreview(i));
  grid.appendChild(card);
});

function openPreview(i) {
  const p = PRODUCTS[i];
  overlay.innerHTML = `<div class="preview active">
      <i class="fas fa-times" id="close-preview" aria-label="Close"></i>
      <img src="${esc(p.img)}" alt="${esc(p.name)}">
      <h3>${esc(p.name)}</h3>
      ${p.desc ? `<p>${esc(p.desc)}</p>` : ""}
      ${p.price ? `<div class="price">${esc(p.price)}</div>` : ""}
      <div class="buttons">
        <a href="${ORDER_LINK}" class="buy" target="_blank" rel="noopener">Order on Instagram</a>
      </div>
    </div>`;
  overlay.style.display = "flex";
  document.getElementById("close-preview").addEventListener("click", closePreview);
}

function closePreview() {
  overlay.style.display = "none";
  overlay.innerHTML = "";
}

// Close when clicking the dark area or pressing Escape
overlay.addEventListener("click", (e) => { if (e.target === overlay) closePreview(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePreview(); });

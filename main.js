const productList = document.getElementById("product-list");
const categorySelect = document.getElementById("categorySelect");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");

let products = [];


async function fetchProducts() {
  const res = await fetch("https://fakestoreapi.com/products");
  products = await res.json();
  renderProducts(products);
  await loadCategories(); 
}


async function loadCategories() {
  const res = await fetch("https://fakestoreapi.com/products/categories");
  const categories = await res.json();

  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
    categorySelect.appendChild(option);
  });
}


function renderProducts(data) {
  const maxPrice = priceRange.value;
  const selectedCategory = categorySelect.value;

  const filtered = data.filter(item => {
    const inPriceRange = item.price <= maxPrice;
    const inCategory = selectedCategory === "all" || item.category === selectedCategory;
    return inPriceRange && inCategory;
  });

  productList.innerHTML = filtered.map(item => `
    <div class="col-md-3 col-sm-6 mb-4">
      <div class="card h-100 shadow-sm">
        <img src="${item.image}" class="card-img-top p-3" alt="${item.title}" style="height:200px;object-fit:contain;">
        <div class="card-body d-flex flex-column">
          <h6 class="card-title">${item.title}</h6>
          <p class="card-text fw-bold mb-3">$${item.price.toFixed(2)}</p>
          <button class="btn btn-primary mt-auto" onclick="addToCart(${item.id})">
            <i class="bi bi-cart-plus me-1"></i> Add to Cart
          </button>
        </div>
      </div>
    </div>
  `).join("");
}


priceRange.addEventListener("input", () => {
  priceValue.textContent = `$0 - $${priceRange.value}`;
  renderProducts(products);
});


categorySelect.addEventListener("change", () => renderProducts(products));

function addToCart(id) {
  const product = products.find(p => p.id === id);
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existing = cart.find(i => i.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}


function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCount = document.getElementById("cart-count");

  if (count > 0) {
    cartCount.style.display = "flex";
    cartCount.textContent = count;
  } else {
    cartCount.style.display = "none";
  }
}

fetchProducts();
updateCartCount();

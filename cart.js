const cartContainer = document.getElementById("cart-items");
const totalElement = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");

function renderCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);


  if (count === 0) {
    cartCount.style.display = "none";
  } else {
    cartCount.style.display = "flex";
    cartCount.textContent = count;
  }

  
  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="text-center my-5">
        <h5 class="text-muted">Your cart is empty 🛒</h5>
        <a href="index.html" class="btn btn-primary mt-3">Go Shopping</a>
      </div>`;
  } else {
    cartContainer.innerHTML = cart
      .map(
        (item) => `
      <div class="card mb-3 shadow-sm">
        <div class="row g-0 align-items-center">
          <div class="col-md-2 text-center">
            <img src="${item.image}" alt="${item.title}" class="img-fluid p-2" style="height:120px;object-fit:contain;">
          </div>
          <div class="col-md-6">
            <div class="card-body">
              <h6 class="card-title">${item.title}</h6>
              <p class="card-text fw-bold">$${item.price.toFixed(2)}</p>
            </div>
          </div>
          <div class="col-md-4 d-flex justify-content-end align-items-center pe-3">
            <button class="btn btn-outline-secondary btn-sm" onclick="updateQuantity(${item.id}, -1)">−</button>
            <span class="mx-2">${item.quantity}</span>
            <button class="btn btn-outline-secondary btn-sm" onclick="updateQuantity(${item.id}, 1)">+</button>
            <button class="btn btn-danger btn-sm ms-3" onclick="removeItem(${item.id})"><i class="bi bi-trash"></i></button>
          </div>
        </div>
      </div>`
      )
      .join("");
  }

  totalElement.textContent = total.toFixed(2);
}

function updateQuantity(id, delta) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const item = cart.find((i) => i.id === id);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    const idx = cart.indexOf(item);
    cart.splice(idx, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function removeItem(id) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const newCart = cart.filter((i) => i.id !== id);
  localStorage.setItem("cart", JSON.stringify(newCart));
  renderCart();
}

renderCart();

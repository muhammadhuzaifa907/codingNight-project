const cartCount = document.getElementById("cart-count");
const orderSummary = document.getElementById("order-summary");
const form = document.getElementById("checkout-form");

function renderSummary() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((sum, i) => sum + i.quantity, 0);
  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  if (count === 0) {
    cartCount.style.display = "none";
    orderSummary.innerHTML = `<p class="text-muted">Your cart is empty.</p>`;
    form.style.display = "none";
    return;
  }

  cartCount.style.display = "flex";
  cartCount.textContent = count;

  orderSummary.innerHTML = `
    <ul class="list-group mb-3">
      ${cart
        .map(
          (item) =>
            `<li class="list-group-item d-flex justify-content-between align-items-center">
              ${item.title} <span class="fw-bold">$${(item.price * item.quantity).toFixed(2)}</span>
            </li>`
        )
        .join("")}
      <li class="list-group-item d-flex justify-content-between fw-bold">
        Total <span>$${total.toFixed(2)}</span>
      </li>
    </ul>
  `;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("🎉 Order placed successfully!");
  localStorage.removeItem("cart");
  window.location.href = "index.html";
});

renderSummary();

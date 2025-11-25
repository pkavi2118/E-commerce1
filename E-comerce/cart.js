// 🛒 Load cart data from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartCount = document.getElementById("cart-count");
const cartItemsContainer = document.getElementById("cart-items");
const totalPriceElement = document.getElementById("total-price");

// Load and render cart on page load
renderCart();
updateCartCount();

// 🧾 Function to render all cart items
function renderCart() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
      <tr>
        <td colspan="6" class="text-center text-muted">Your cart is empty 🛍️</td>
      </tr>
    `;
        totalPriceElement.textContent = 0;
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
    <tr>
      <td><img src="${item.image}" alt="${item.name}" width="80" class="rounded"></td>
      <td>${item.name}</td>
      <td>₹${item.price}</td>
      <td>
        <input type="number" class="form-control quantity-input" data-id="${item.id}" value="${item.quantity}" min="1" style="width:80px; margin:auto;">
      </td>
      <td>₹${item.price * item.quantity}</td>
      <td>
        <button class="btn btn-outline-danger btn-sm remove-item" data-id="${item.id}">
          <i class="bi bi-trash"></i>
        </button>
      </td>
    </tr>
  `).join('');

    updateTotal();
}

// 🔢 Update total price
function updateTotal() {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    totalPriceElement.textContent = total.toFixed(2);
    localStorage.setItem("cart", JSON.stringify(cart));
}

// 🧮 Update cart count badge
function updateCartCount() {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

// 📦 Handle quantity changes
document.addEventListener("change", (e) => {
    if (e.target.classList.contains("quantity-input")) {
        const id = parseInt(e.target.getAttribute("data-id"));
        const newQty = parseInt(e.target.value);
        const item = cart.find(product => product.id === id);
        if (item && newQty > 0) {
            item.quantity = newQty;
            updateTotal();
            updateCartCount();
            renderCart();
        }
    }
});

// ❌ Remove item from cart
document.addEventListener("click", (e) => {
    if (e.target.closest(".remove-item")) {
        const id = parseInt(e.target.closest(".remove-item").getAttribute("data-id"));
        cart = cart.filter(item => item.id !== id);
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
        updateCartCount();
    }
});

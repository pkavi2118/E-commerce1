let allFoods = [];
let filteredFoods = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartCount = document.getElementById("cart-count");

// 🥘 Fetch food items from JSON
fetch("offers.json")
    .then(res => res.json())
    .then(data => {
        allFoods = data;
        filteredFoods = data;
        displayFoods(data);
        updateCartCount();
    })
    .catch(err => console.error("Error loading foods.json:", err));

// 🍔 Display all food items
function displayFoods(foods) {
    const container = document.getElementById("menu-container");
    container.innerHTML = foods.map(food => `
    <div class="col-md-3 mb-4">
      <div class="card shadow-sm h-100">
        <img src="${food.image}" class="card-img-top" alt="${food.name}">
        <div class="card-body text-center">
          <h5 class="card-title">${food.name}</h5>
          <p class="text-danger fw-bold">₹${food.price}</p>
          <button class="btn btn-danger add-to-cart" data-id="${food.id}">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');
}

// 🧃 Filter by category
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const category = btn.getAttribute("data-category");
        if (category === "all") filteredFoods = allFoods;
        else filteredFoods = allFoods.filter(food => food.category === category);
        displayFoods(filteredFoods);
    });
});

// 🛒 Add to Cart
document.addEventListener("click", (e) => {
    if (e.target.classList.contains("add-to-cart")) {
        const id = parseInt(e.target.getAttribute("data-id"));
        const selectedItem = allFoods.find(food => food.id === id);
        addToCart(selectedItem);
    }
});

function addToCart(item) {
    const existing = cart.find(food => food.id === item.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// 🔢 Update cart count in navbar
function updateCartCount() {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

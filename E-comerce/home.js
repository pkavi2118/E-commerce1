fetch("home.json")
  .then(res => res.json())
  .then(dishes => {
    const container = document.getElementById("featured-container");
    container.innerHTML = dishes.map(dish => `
      <div class="col-md-3">
        <div class="card shadow-sm border-0">
          <img src="${dish.image}" class="card-img-top" alt="${dish.name}">
          <div class="card-body text-center">
            <h5 class="card-title">${dish.name}</h5>
            <p class="text-danger fw-bold">₹${dish.price}</p>
            <button class="btn btn-danger Read more">Read more</button>
          </div>
        </div>
      </div>
    `).join('');
  })
  .catch(err => console.error("Error loading featured dishes:", err));

let cartCount = 0;
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-to-cart")) {
    cartCount++;
    document.getElementById("cart-count").textContent = cartCount;
  }
});

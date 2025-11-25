const orderList = document.getElementById("orderList");
const totalAmount = document.getElementById("totalAmount");
const form = document.getElementById("checkoutForm");
const msg = document.getElementById("msg");

// Fetch cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Load Summary
function loadOrderSummary() {
    orderList.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between";
        li.innerHTML = `
      <span>${item.title} (x${item.quantity})</span>
      <span>₹${item.price * item.quantity}</span>
    `;
        orderList.appendChild(li);

        total += item.price * item.quantity;
    });

    totalAmount.textContent = total;
}

loadOrderSummary();

// Submit Order
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const address = document.getElementById("address").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const payment = document.getElementById("payment").value;

    if (!name || !address || !phone || !payment) {
        msg.textContent = "⚠️ Please fill all fields!";
        msg.style.color = "red";
        return;
    }

    const order = {
        name,
        address,
        phone,
        payment,
        cart,
        total: totalAmount.innerText,
        orderId: Date.now()
    };

    localStorage.setItem("orderDetails", JSON.stringify(order));
    localStorage.removeItem("cart");

    msg.textContent = "✅ Order Placed Successfully! Redirecting...";
    msg.style.color = "green";

    setTimeout(() => {
        window.location.href = "order-status.html";
    }, 4500);
});

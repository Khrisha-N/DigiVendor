// Simple example cart (temporary data)
const cartItems = [
  { name: "Handcrafted Pot", vendor: "Local Vendor 1", price: 499, img: "https://via.placeholder.com/100" },
  { name: "Organic Honey", vendor: "Local Vendor 2", price: 299, img: "https://via.placeholder.com/100" }
];

function renderCart() {
  const cartContainer = document.getElementById("cart-items");
  const totalPriceEl = document.getElementById("total-price");

  if (cartItems.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is currently empty.</p>";
    totalPriceEl.textContent = "0";
    return;
  }

  let total = 0;
  cartContainer.innerHTML = cartItems.map(item => {
    total += item.price;
    return `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}">
        <div class="item-details">
          <h3>${item.name}</h3>
          <p>Vendor: ${item.vendor}</p>
          <p>Price: ₹${item.price}</p>
        </div>
        <button class="remove-btn">Remove</button>
      </div>
    `;
  }).join("");

  totalPriceEl.textContent = total;
}

document.addEventListener("DOMContentLoaded", renderCart);

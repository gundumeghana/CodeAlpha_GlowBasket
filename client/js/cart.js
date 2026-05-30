const cartItemsContainer = document.getElementById("cart-items");
const totalPriceElement = document.getElementById("total-price");
const API_URL = "http://localhost:5000";
const currentUser = JSON.parse(localStorage.getItem("user"));

if (!currentUser || !currentUser.token) {
  window.location.href = "login.html";
}

const fetchCart = async () => {
  try {
    const response = await fetch(`${API_URL}/api/cart`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${currentUser.token}`
      }
    });

    const cartItems = await response.json();
    cartItemsContainer.innerHTML = "";
    let total = 0;

    if (!cartItems.length) {
      cartItemsContainer.innerHTML = `<h2>Cart Is Empty</h2>`;
      totalPriceElement.innerText = "0";
      return;
    }

    cartItems.forEach((item) => {
      total += item.product.price * item.quantity;
      cartItemsContainer.innerHTML += `
        <div class="cart-item">
          <img src="../${item.product.image}" alt="${item.product.name}" />
          <div class="cart-info">
            <h3>${item.product.name}</h3>
            <p>₹${item.product.price}</p>
            <div class="quantity-box">
              <button class="qty-btn" onclick="changeQuantity('${item._id}', ${item.quantity - 1})">-</button>
              <span>${item.quantity}</span>
              <button class="qty-btn" onclick="changeQuantity('${item._id}', ${item.quantity + 1})">+</button>
            </div>
          </div>
          <button class="remove-btn" onclick="removeItem('${item._id}')">Remove</button>
        </div>
      `;
    });

    totalPriceElement.innerText = total;
  } catch (error) {
    console.log(error);
  }
};

fetchCart();

// UPDATE QUANTITY
const changeQuantity = async (id, quantity) => {
  if (quantity < 1) return;

  try {
    await fetch(`${API_URL}/api/cart/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${currentUser.token}`
      },
      body: JSON.stringify({ quantity })
    });
    fetchCart();
  } catch (error) {
    console.log(error);
  }
};

// REMOVE ITEM
const removeItem = async (id) => {
  try {
    await fetch(`${API_URL}/api/cart/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${currentUser.token}`
      }
    });
    fetchCart();
  } catch (error) {
    console.log(error);
  }
};

// CHECKOUT
const goToCheckout = () => {
  window.location.href = "checkout.html";
};
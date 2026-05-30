const container = document.getElementById("wishlist-products");
const wishlistUser = JSON.parse(localStorage.getItem("user"));
const API_URL = "http://localhost:5000";

if (!wishlistUser) {
  window.location.href = "login.html";
}

const fetchWishlist = async () => {
  try {
    const response = await fetch(`${API_URL}/api/wishlist`, {
      headers: {
        Authorization: `Bearer ${wishlistUser.token}`
      }
    });

    const items = await response.json();
    container.innerHTML = "";

    if (items.length === 0) {
      container.innerHTML = `
        <h2 style="text-align:center; width:100%;">No Wishlist Items ❤️</h2>
      `;
      return;
    }

    items.forEach((item) => {
      container.innerHTML += `
        <div class="product-card">
          <img src="../${item.product.image}" alt="${item.product.name}">
          <div class="product-info">
            <h3>${item.product.name}</h3>
            <p>${item.product.description}</p>
            <div class="price">₹${item.product.price}</div>
            <button class="btn" onclick="moveToCart('${item.product._id}')">Move To Cart</button>
            <br><br>
            <button class="remove-btn" onclick="removeWishlist('${item._id}')">Remove</button>
          </div>
        </div>
      `;
    });
  } catch (error) {
    console.log(error);
  }
};

fetchWishlist();

const removeWishlist = async (id) => {
  await fetch(`${API_URL}/api/wishlist/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${wishlistUser.token}`
    }
  });
  fetchWishlist();
};

const moveToCart = async (productId) => {
  await fetch(`${API_URL}/api/cart`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${wishlistUser.token}`
    },
    body: JSON.stringify({
      productId,
      quantity: 1
    })
  });
  alert("Added To Cart");
};
const API_URL = "http://localhost:5000";
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
const container = document.getElementById("product-details");

const fetchProduct = async () => {
  try {
    const response = await fetch(`${API_URL}/api/products`);
    const products = await response.json();
    const product = products.find((p) => p._id === productId);

    if (!product) {
      container.innerHTML = "<h2>Product Not Found</h2>";
      return;
    }

    container.innerHTML = `
      <div class="single-product">
        <div class="single-image">
          <img src="../${product.image}" alt="${product.name}">
        </div>
        <div class="single-info">
          <h1>${product.name}</h1>
          <h2>₹${product.price}</h2>
          <p>${product.description}</p>
          <p><b>Category:</b> ${product.category}</p>
          <p><b>Stock:</b> ${product.stock}</p>
          <button class="btn" onclick="addToCart('${product._id}')">Add To Cart</button>
          <br><br>
          <button class="wishlist-btn" onclick="addToWishlist('${product._id}')">❤️ Wishlist</button>
        </div>
      </div>
    `;
  } catch (error) {
    console.log(error);
  }
};

fetchProduct();

const addToCart = async (productId) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    window.location.href = "login.html";
    return;
  }

  await fetch(`${API_URL}/api/cart`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${user.token}`
    },
    body: JSON.stringify({
      productId,
      quantity: 1
    })
  });

  alert("Added To Cart");
};

const addToWishlist = async (productId) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    window.location.href = "login.html";
    return;
  }

  await fetch(`${API_URL}/api/wishlist`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${user.token}`
    },
    body: JSON.stringify({
      productId
    })
  });

  alert("Added To Wishlist ❤️");
};
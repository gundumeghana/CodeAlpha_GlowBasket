const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const API_URL = "http://localhost:5000";

let allProducts = [];

// FETCH PRODUCTS
const fetchProducts = async () => {
  try {
    const response = await fetch(`${API_URL}/api/products`);
    const products = await response.json();
    console.log(products);

    allProducts = products;

    // HOME PAGE
    if (window.location.pathname.includes("index.html")) {
      displayProducts(products.slice(0, 4));
    } 
    // PRODUCTS PAGE
    else {
      displayProducts(products);
    }
  } catch (error) {
    console.log(error);
  }
};

// DISPLAY PRODUCTS
const displayProducts = (products) => {
  if (!productsContainer) return;

  productsContainer.innerHTML = "";

  if (products.length === 0) {
    productsContainer.innerHTML = "<h2>No Products Found</h2>";
    return;
  }

  products.forEach((product) => {
    productsContainer.innerHTML += `
      <div class="product-card">
        <a href="product.html?id=${product._id}">
          <img src="../${product.image}" alt="${product.name}" />
        </a>
        <div class="product-info">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="price">₹${product.price}</div>
          <div class="product-actions">
            <button class="btn" onclick="addToCart('${product._id}')">Add To Cart</button>
            <button class="wishlist-btn" onclick="addToWishlist('${product._id}')">❤️ Wishlist</button>
          </div>
        </div>
      </div>
    `;
  });
};

// FILTER PRODUCTS
const filterProducts = () => {
  const searchValue = searchInput.value.toLowerCase();
  const categoryValue = categoryFilter.value;

  const filteredProducts = allProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchValue);
    const matchesCategory = categoryValue === "All" || product.category === categoryValue;

    return matchesSearch && matchesCategory;
  });

  displayProducts(filteredProducts);
};

// EVENTS ONLY FOR PRODUCTS PAGE
if (searchInput && categoryFilter) {
  searchInput.addEventListener("input", filterProducts);
  categoryFilter.addEventListener("change", filterProducts);
}

// ADD TO CART
const addToCart = async (productId) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || !user.token) {
    alert("Please Login First");
    window.location.href = "login.html";
    return;
  }

  try {
    const response = await fetch(`${API_URL}/api/cart`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
      body: JSON.stringify({
        productId,
        quantity: 1,
      }),
    });

    const data = await response.json();
    console.log(data);

    if (response.ok) {
      alert("Product Added To Cart");
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.log(error);
  }
};

// ADD TO WISHLIST
const addToWishlist = async (productId) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    window.location.href = "login.html";
    return;
  }

  try {
    const response = await fetch(`${API_URL}/api/wishlist`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
      body: JSON.stringify({
        productId,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      alert("Added To Wishlist ❤️");
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.log(error);
  }
};

fetchProducts();
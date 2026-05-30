const productsContainer = document.getElementById("products");
const API_URL = "http://localhost:5000";

const fetchProducts = async () => {
  try {
    const res = await fetch(`${API_URL}/api/products`);
    const products = await res.json();

    productsContainer.innerHTML = "";

    products.forEach((product) => {
      productsContainer.innerHTML += `
        <div class="product-card">
          <img src="${product.image}" alt="${product.name}" />
          <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="price">₹${product.price}</div>
            <button class="btn" onclick="addToCart('${product._id}')">Add To Cart</button>
          </div>
        </div>
      `;
    });
  } catch (error) {
    console.log(error);
  }
};

fetchProducts();

const addToCart = async (productId) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || !user.token) {
    alert("Please Login First");
    window.location.href = "login.html";
    return;
  }

  try {
    const res = await fetch(`${API_URL}/api/cart`, {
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

    const data = await res.json();
    console.log(data);

    if (res.ok) {
      alert("Product Added To Cart");
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.log(error);
    alert("Something went wrong");
  }
};
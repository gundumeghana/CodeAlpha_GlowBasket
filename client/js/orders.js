const orderUser = JSON.parse(localStorage.getItem("user"));
const API_URL = "http://localhost:5000";

if (!orderUser) {
  window.location.href = "login.html";
}

const container = document.getElementById("orders-container");

const fetchOrders = async () => {
  try {
    const response = await fetch(`${API_URL}/api/orders/myorders`, {
      headers: {
        Authorization: `Bearer ${orderUser.token}`
      }
    });

    const orders = await response.json();
    container.innerHTML = "";

    if (!orders.length) {
      container.innerHTML = `<h2>No Orders Yet</h2>`;
      return;
    }

    orders.forEach((order) => {
      container.innerHTML += `
        <div class="order-card">
          <h3>Order ID</h3>
          <p>${order._id}</p>
          <p><b>Total:</b> ₹${order.totalPrice}</p>
          <p><b>Date:</b> ${new Date(order.createdAt).toLocaleDateString()}</p>
        </div>
      `;
    });
  } catch (error) {
    console.log(error);
  }
};

fetchOrders();
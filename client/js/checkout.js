const checkoutForm = document.getElementById("checkout-form");
const checkoutUser = JSON.parse(localStorage.getItem("user"));

if (!checkoutUser) {
  window.location.href = "login.html";
}

checkoutForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:5000/api/orders", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${checkoutUser.token}`
      }
    });

    const data = await res.json();

    if (data._id) {
      alert("Order Placed Successfully");
      window.location.href = "order-success.html";
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.log(error);
  }
});
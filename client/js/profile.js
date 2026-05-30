const API_URL = "http://localhost:5000";
const currentUser = JSON.parse(localStorage.getItem("user"));

if (!currentUser || !currentUser.token) {
  window.location.href = "login.html";
}

const profileForm = document.getElementById("profile-form");

// FETCH PROFILE
const fetchProfile = async () => {
  try {
    const response = await fetch(`${API_URL}/api/users/profile`, {
      headers: {
        Authorization: `Bearer ${currentUser.token}`,
      },
    });

    const user = await response.json();

    document.getElementById("name").value = user.name || "";
    document.getElementById("email").value = user.email || "";
    document.getElementById("phone").value = user.phone || "";
    document.getElementById("dob").value = user.dob || "";
    document.getElementById("address").value = user.address || "";
    document.getElementById("city").value = user.city || "";
    document.getElementById("state").value = user.state || "";
    document.getElementById("pincode").value = user.pincode || "";
  } catch (error) {
    console.log(error);
  }
};

fetchProfile();

// UPDATE PROFILE
profileForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(`${API_URL}/api/users/profile`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${currentUser.token}`,
      },
      body: JSON.stringify({
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        dob: document.getElementById("dob").value,
        address: document.getElementById("address").value,
        city: document.getElementById("city").value,
        state: document.getElementById("state").value,
        pincode: document.getElementById("pincode").value,
      }),
    });

    const data = await response.json();

    localStorage.setItem(
      "user",
      JSON.stringify({
        ...currentUser,
        ...data,
      })
    );

    alert("Profile Updated Successfully");
  } catch (error) {
    console.log(error);
  }
});

// LOGOUT
const logout = () => {
  localStorage.removeItem("user");
  window.location.href = "login.html";
};

function closeProfile() {
  document.getElementById("profile-section").style.display = "none";
}

function showProfile() {
  document.getElementById("profile-section").style.display = "block";
  document.getElementById("orders-section").style.display = "none";
}

function showOrders() {
  document.getElementById("orders-section").style.display = "block";
  document.getElementById("profile-section").style.display = "none";
}

function closeOrders() {
  document.getElementById("orders-section").style.display = "none";
}
const navAuth = document.getElementById("nav-auth");
const user = JSON.parse(localStorage.getItem("user"));

if (user) {
  navAuth.innerHTML = `
    <a href="profile.html" class="nav-btn">Settings ⚙</a>
  `;
} else {
  navAuth.innerHTML = `
    <a href="login.html" class="nav-btn">Login</a>
  `;
}
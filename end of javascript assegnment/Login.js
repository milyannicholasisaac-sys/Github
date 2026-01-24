// Initial Setup: Create default user if not exists
document.addEventListener("DOMContentLoaded", () => {
  if (!localStorage.getItem("registeredUser")) {
    const defaultUser = {
      username: "kgl_admin",
      password: "groceries2026",
      role: "Manager"
    };
    localStorage.setItem("registeredUser", JSON.stringify(defaultUser));
  }
});

document.getElementById("loginBtn").addEventListener("click", () => {
  const usernameInput = document.getElementById("username").value.trim();
  const passwordInput = document.getElementById("password").value.trim();

  if (!usernameInput || !passwordInput) {
    showToast("Please enter both username and password.", "error");
    return;
  }

  const storedUser = JSON.parse(localStorage.getItem("registeredUser"));

  if (usernameInput !== storedUser.username) {
    showToast("Username does not exist.", "error");
    return;
  }

  if (passwordInput !== storedUser.password) {
    showToast("Incorrect password. Please try again.", "error");
    return;
  }

  // Successful Login
  const session = {
    username: storedUser.username,
    role: storedUser.role
  };

  localStorage.setItem("currentSession", JSON.stringify(session));
  showToast("Login successful!", "success");

  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 1000);
});

// Toast Function
function showToast(message, type) {
  const toastContainer = document.getElementById("toast-container");
  const toast = document.createElement("div");

  toast.classList.add("toast", type);
  toast.textContent = message;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

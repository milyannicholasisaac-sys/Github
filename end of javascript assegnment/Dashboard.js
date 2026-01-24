document.addEventListener("DOMContentLoaded", () => {
  const session = JSON.parse(localStorage.getItem("currentSession"));

  if (!session) {
    window.location.href = "login.html";
    return;
  }

  document.getElementById("loggedInUser").textContent =
    `Logged in as: ${session.username} (${session.role})`;
});

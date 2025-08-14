document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  // Simulated credentials (can be replaced with real database later)
  const paidUsers = {
    "KasoziHenry": "farm2025",
    "FarmerJane": "green123"
  };

  if (paidUsers[username] && paidUsers[username] === password) {
    window.location.href = "dashboard.html";
  } else {
    alert("Access denied. Please pay UGX 5,000 to 256709898420 before joining.");
  }
});
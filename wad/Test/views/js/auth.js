$(function () {
  // 1. UI Visibility Check [cite: 616, 619]
  if (sessionStorage.token) {
    $(".unauthenticatedSection").hide();
    $(".authenticatedSection").show();
  } else {
    $(".unauthenticatedSection").show();
    $(".authenticatedSection").hide();
  }

  // 2. Event Listeners [cite: 442, 495, 518]
  $("#loginForm").on("submit", login);
  $("#registerForm").on("submit", register);
  $("#logoutLink").on("click", logout);
});

async function login(e) {
  e.preventDefault();
  let formData = new FormData(e.target);
  let loginEntries = Object.fromEntries(formData.entries());

  let response = await fetch("/api/organizer/login", {
    method: "post",
    body: JSON.stringify(loginEntries),
    headers: { "Content-Type": "application/json" },
  });

  if (response.ok) {
    let data = await response.json();
    sessionStorage.token = data.token; // Save token for authorized routes [cite: 458]
    location.href = "/";
  } else {
    let err = await response.json();
    $("#statusMessage").text(err.message);
  }
}

async function register(e) {
  e.preventDefault();
  let data = Object.fromEntries(new FormData(e.target).entries());

  let response = await fetch("/api/organizer/register", {
    // Ensure this route exists in routes.js
    method: "post",
    body: JSON.stringify(data),
    headers: { "Content-Type": "application/json" },
  });

  if (response.ok) {
    let res = await response.json();
    $("#statusMessage").html(
      res.message + "<br>You may <a href='/login.html'>login</a> now.",
    );
  } else {
    let err = await response.json();
    $("#statusMessage").text(err.message);
  }
}

async function logout() {
  // Call the logout API with the token [cite: 524]
  let response = await fetch(
    "/api/organizer/logout?token=" + sessionStorage.token,
  );
  if (response.ok) {
    sessionStorage.removeItem("token");
    location.href = "/";
  }
}

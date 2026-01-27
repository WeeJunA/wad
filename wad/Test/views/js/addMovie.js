$(async function () {
  // 1. Populate Cinema Dropdown
  let res = await fetch("/api/cinemas");
  if (res.ok) {
    let cinemas = await res.json();
    cinemas.forEach((c) => {
      // Append name but use _id as the value [cite: 379]
      $("#cinemaSelect").append(`<option value="${c._id}">${c.name}</option>`);
    });
  }

  // 2. Handle Form Submission
  $("#addMovieForm").on("submit", async function (e) {
    e.preventDefault();
    let data = Object.fromEntries(new FormData(e.target).entries());

    // Pass token in query string [cite: 524]
    let response = await fetch("/api/movies?token=" + sessionStorage.token, {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" },
    });

    let result = await response.json();
    $("#statusMessage").text(result.message);
  });
});

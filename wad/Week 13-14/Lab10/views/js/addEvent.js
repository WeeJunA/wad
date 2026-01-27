$(function () {
  $("#addEventForm").on("submit", addEvent);
});

async function addEvent(e) {
  // 1. STOP the page from reloading
  e.preventDefault();

  // 2. Get the form data
  let data = new FormData(e.target);
  let eventEntries = Object.fromEntries(data.entries());

  // 3. Send POST request WITH THE TOKEN
  // WARNING: If you copied the register code, you likely missed the "?token=" part!
  let response = await fetch("/api/events?token=" + sessionStorage.token, {
    method: "post",
    body: JSON.stringify(eventEntries),
    headers: {
      "Content-Type": "application/json",
    },
  });

  // 4. Handle response
  if (response.ok) {
    let data = await response.json();
    // Show success message
    $("#statusMessage")
      .html(data.message + " <br> <a href='/'>Go to Home</a>")
      .css("color", "green");

    // Optional: Clear the form
    $("#addEventForm")[0].reset();
  } else {
    let err = await response.json();
    $("#statusMessage").text(err.message).css("color", "red");
  }
}

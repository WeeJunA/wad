let id;

$(async function () {
  const urlParms = new URLSearchParams(window.location.search);
  id = urlParms.get("id");

  let response = await fetch("/api/events/" + id);
  if (response.ok) {
    let data = await response.json();
    $("#name").val(data.name);
    $("#description").val(data.description);
    $("#startDate").val(data.start.date);
    $("#startTime").val(data.start.time);
    $("#endDate").val(data.end.date);
    $("#endTime").val(data.end.time);
  } else {
    let err = await response.json();
    alert(err.message);
    history.back();
  }

  $("#editEventForm").on("submit", editEvent);
  $("#deleteEventBtn").on("click", deleteEvent);
});

async function editEvent(e) {
  e.preventDefault();

  // 1. Get data from the form
  let data = new FormData(e.target);
  let eventEntries = Object.fromEntries(data.entries());

  // 2. Send PUT requests to update the event
  let response = await fetch(
    "/api/events/" + id + "?token=" + sessionStorage.token,
    {
      method: "put",
      body: JSON.stringify(eventEntries),
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  // 3. Handle response
  if (response.ok) {
    let data = await response.json();
    alert(data.message);
    location.href = "/";
  } else {
    let err = await response.json();
    $("#statusMessage").text(err.message).css("color", "red");
  }
}

async function deleteEvent() {
  // 1. Send DELETE request
  let response = await fetch(
    "/api/events/" + id + "?token=" + sessionStorage.token,
    {
      method: "delete",
    },
  );

  // 2. Handle response
  if (response.ok) {
    let data = await response.json();
    $("#statusMessage")
      .html(data.message + " <br> <a href='/'>Go to Home</a>")
      .css("color", "green");
    // location.href("/");
  } else {
    let err = await response.json();
    $("#statusMessage").text(err.message).css("color", "red");
  }
}

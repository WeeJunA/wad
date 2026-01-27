$(async function () {
  let response = await fetch("/api/movies");
  if (response.ok) {
    let data = await response.json();
    data.forEach(function (movie) {
      $(".movies").append(`
                <article>
                    <h2>${movie.title}</h2>
                    <div>
                        Duration: ${movie.duration} mins<br>
                        Cinema: ${movie.cinema.name} (${movie.cinema.location})<br> 
                    </div><br>
                    <a href="/editMovie.html?id=${movie._id}">Edit</a>
                </article>
            `);
    });
  }
});

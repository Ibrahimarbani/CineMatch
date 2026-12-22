var storageKey = "cinematchWatchlist";
var watchList = document.getElementById("watchList");
var watchCount = document.getElementById("watchCount");
var emptyMessage = document.getElementById("emptyMessage");

function getWatchlist() {
  var savedText = localStorage.getItem(storageKey);
  if (savedText === null) {
    return [];
  }
  return JSON.parse(savedText);
}

function saveWatchlist(idList) {
  localStorage.setItem(storageKey, JSON.stringify(idList));
}

function findMovieById(movieId) {
  for (var i = 0; i < movieList.length; i++) {
    if (movieList[i].id === movieId) {
      return movieList[i];
    }
  }
  return null;
}

function makeElement(tagName, className, text) {
  var element = document.createElement(tagName);
  if (className) {
    element.className = className;
  }
  if (text) {
    element.textContent = text;
  }
  return element;
}

function makePoster(movie) {
  var poster = makeElement("div", "poster");
  if (movie.poster !== "") {
    var image = document.createElement("img");
    image.src = movie.poster;
    image.alt = "Poster of " + movie.title;
    image.width = 440;
    image.height = 660;
    poster.appendChild(image);
  } else {
    poster.className = "poster fb-" + movie.fallback;
    poster.appendChild(makeElement("span", "poster-title", movie.title));
  }
  return poster;
}

function makeWatchItem(movie) {
  var item = makeElement("li", "result-item");
  var thumb = makeElement("div", "result-thumb");
  thumb.appendChild(makePoster(movie));

  var info = makeElement("div", "result-info");
  var title = makeElement("h2");
  var link = makeElement("a", "", movie.title);
  link.href = "details.html#" + movie.slug;
  title.appendChild(link);
  info.appendChild(title);
  info.appendChild(makeElement("p", "", movie.year + " · " + movie.genre.join(", ") + " · ★ " + movie.rating));
  info.appendChild(makeElement("p", "", "Directed by " + movie.director));

  var actions = makeElement("div", "result-actions");
  var removeButton = makeElement("button", "btn btn-danger btn-small", "Remove");
  removeButton.type = "button";
  removeButton.setAttribute("data-id", movie.id);
  actions.appendChild(removeButton);

  item.appendChild(thumb);
  item.appendChild(info);
  item.appendChild(actions);
  return item;
}

function showWatchlist() {
  watchList.innerHTML = "";
  var idList = getWatchlist();
  var shownCount = 0;
  for (var i = 0; i < idList.length; i++) {
    var movie = findMovieById(idList[i]);
    if (movie !== null) {
      watchList.appendChild(makeWatchItem(movie));
      shownCount = shownCount + 1;
    }
  }
  if (shownCount === 0) {
    emptyMessage.hidden = false;
    watchCount.textContent = "";
  } else {
    emptyMessage.hidden = true;
    var word = "movies";
    if (shownCount === 1) {
      word = "movie";
    }
    watchCount.textContent = shownCount + " saved " + word;
  }
}

function removeFromWatchlist(movieId) {
  var idList = getWatchlist();
  var newList = [];
  for (var i = 0; i < idList.length; i++) {
    if (idList[i] !== movieId) {
      newList.push(idList[i]);
    }
  }
  saveWatchlist(newList);
  showWatchlist();
}

watchList.addEventListener("click", function (event) {
  var button = event.target;
  if (button.tagName !== "BUTTON") {
    return;
  }
  var movieId = Number(button.getAttribute("data-id"));
  removeFromWatchlist(movieId);
});

showWatchlist();

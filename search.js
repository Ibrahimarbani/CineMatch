var storageKey = "cinematchWatchlist";
var searchInput = document.getElementById("searchInput");
var searchForm = document.getElementById("searchForm");
var resultsList = document.getElementById("resultsList");
var resultCount = document.getElementById("resultCount");
var noResults = document.getElementById("noResults");
var statusMessage = document.getElementById("statusMessage");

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

function isInWatchlist(movieId) {
  var idList = getWatchlist();
  return idList.indexOf(movieId) !== -1;
}

function movieMatches(movie, searchText) {
  var text = searchText.toLowerCase().trim();
  if (text === "") {
    return true;
  }
  if (movie.title.toLowerCase().indexOf(text) !== -1) {
    return true;
  }
  for (var i = 0; i < movie.keywords.length; i++) {
    if (movie.keywords[i].indexOf(text) !== -1) {
      return true;
    }
  }
  return false;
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

function makeResultItem(movie) {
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
  info.appendChild(makeElement("p", "", movie.story));

  var actions = makeElement("div", "result-actions");
  var button = makeElement("button", "btn btn-gold btn-small");
  button.type = "button";
  button.setAttribute("data-id", movie.id);
  if (isInWatchlist(movie.id)) {
    button.textContent = "In Watchlist";
    button.disabled = true;
  } else {
    button.textContent = "Add to Watchlist";
  }
  actions.appendChild(button);

  item.appendChild(thumb);
  item.appendChild(info);
  item.appendChild(actions);
  return item;
}

function showMovies(searchText) {
  resultsList.innerHTML = "";
  var matchCount = 0;
  for (var i = 0; i < movieList.length; i++) {
    var movie = movieList[i];
    if (movieMatches(movie, searchText)) {
      resultsList.appendChild(makeResultItem(movie));
      matchCount = matchCount + 1;
    }
  }
  if (matchCount === 0) {
    noResults.hidden = false;
    resultCount.textContent = "";
  } else {
    noResults.hidden = true;
    resultCount.textContent = matchCount + " of " + movieList.length + " movies shown";
  }
}

function findMovieById(movieId) {
  for (var i = 0; i < movieList.length; i++) {
    if (movieList[i].id === movieId) {
      return movieList[i];
    }
  }
  return null;
}

function addToWatchlist(movieId) {
  var idList = getWatchlist();
  var movie = findMovieById(movieId);
  if (idList.indexOf(movieId) !== -1) {
    statusMessage.textContent = movie.title + " is already in your watchlist.";
    return;
  }
  idList.push(movieId);
  saveWatchlist(idList);
  statusMessage.textContent = movie.title + " was added to your watchlist.";
}

searchInput.addEventListener("input", function () {
  statusMessage.textContent = "";
  showMovies(searchInput.value);
});

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  showMovies(searchInput.value);
});

resultsList.addEventListener("click", function (event) {
  var button = event.target;
  if (button.tagName !== "BUTTON") {
    return;
  }
  var movieId = Number(button.getAttribute("data-id"));
  addToWatchlist(movieId);
  button.textContent = "In Watchlist";
  button.disabled = true;
});

var params = new URLSearchParams(window.location.search);
var startingText = params.get("q");
if (startingText === null) {
  startingText = "";
}
searchInput.value = startingText;
showMovies(startingText);

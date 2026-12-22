var movieList = [
  {
    id: 1,
    slug: "the-shawshank-redemption",
    title: "The Shawshank Redemption",
    year: 1994,
    rating: 9.3,
    genre: [
      "Drama",
      "Crime"
    ],
    director: "Frank Darabont",
    cast: [
      "Tim Robbins",
      "Morgan Freeman",
      "Bob Gunton"
    ],
    story: "A quiet banker is sent to prison for a crime he says he did not commit. Inside Shawshank, he builds a lasting friendship and never stops planning his way out.",
    keywords: [
      "prison",
      "hope",
      "friendship",
      "escape",
      "frank darabont",
      "tim robbins",
      "morgan freeman",
      "drama",
      "crime"
    ],
    poster: "images/the-shawshank-redemption.jpg",
    fallback: 0
  },
  {
    id: 2,
    slug: "the-godfather",
    title: "The Godfather",
    year: 1972,
    rating: 9.2,
    genre: [
      "Crime",
      "Drama"
    ],
    director: "Francis Ford Coppola",
    cast: [
      "Marlon Brando",
      "Al Pacino",
      "James Caan"
    ],
    story: "The aging head of a New York crime family hands control to his reluctant youngest son, who is slowly pulled into the world he promised himself to avoid.",
    keywords: [
      "mafia",
      "family",
      "power",
      "loyalty",
      "francis ford coppola",
      "marlon brando",
      "al pacino",
      "crime",
      "drama"
    ],
    poster: "images/the-godfather.jpg",
    fallback: 0
  },
  {
    id: 3,
    slug: "the-dark-knight",
    title: "The Dark Knight",
    year: 2008,
    rating: 9.0,
    genre: [
      "Action",
      "Crime",
      "Thriller"
    ],
    director: "Christopher Nolan",
    cast: [
      "Christian Bale",
      "Heath Ledger",
      "Aaron Eckhart"
    ],
    story: "Batman faces the Joker, a criminal who loves chaos and pushes both Gotham and its hero to the edge of everything they believe in.",
    keywords: [
      "batman",
      "joker",
      "gotham",
      "superhero",
      "christopher nolan",
      "christian bale",
      "heath ledger",
      "action",
      "crime",
      "thriller"
    ],
    poster: "images/the-dark-knight.jpg",
    fallback: 0
  },
  {
    id: 4,
    slug: "the-return-of-the-king",
    title: "The Lord of the Rings: The Return of the King",
    year: 2003,
    rating: 9.0,
    genre: [
      "Fantasy",
      "Action"
    ],
    director: "Peter Jackson",
    cast: [
      "Elijah Wood",
      "Viggo Mortensen",
      "Ian McKellen"
    ],
    story: "While the armies of Gondor face Mordor at the gates, Frodo and Sam climb toward Mount Doom to destroy the Ring once and for all.",
    keywords: [
      "lord of the rings",
      "middle earth",
      "ring",
      "wizard",
      "war",
      "peter jackson",
      "elijah wood",
      "viggo mortensen",
      "fantasy",
      "action"
    ],
    poster: "images/the-return-of-the-king.jpg",
    fallback: 0
  },
  {
    id: 5,
    slug: "fight-club",
    title: "Fight Club",
    year: 1999,
    rating: 8.8,
    genre: [
      "Drama",
      "Thriller"
    ],
    director: "David Fincher",
    cast: [
      "Brad Pitt",
      "Edward Norton",
      "Helena Bonham Carter"
    ],
    story: "A tired office worker meets a charming soap salesman, and together they start an underground club that grows far beyond a few fistfights.",
    keywords: [
      "underground",
      "twist",
      "identity",
      "society",
      "david fincher",
      "brad pitt",
      "edward norton",
      "drama",
      "thriller"
    ],
    poster: "images/fight-club.jpg",
    fallback: 0
  },
  {
    id: 6,
    slug: "inception",
    title: "Inception",
    year: 2010,
    rating: 8.8,
    genre: [
      "Sci-Fi",
      "Action",
      "Thriller"
    ],
    director: "Christopher Nolan",
    cast: [
      "Leonardo DiCaprio",
      "Joseph Gordon-Levitt",
      "Elliot Page"
    ],
    story: "A skilled thief who steals secrets from inside dreams is offered one last job: plant an idea in a target's mind instead of taking one.",
    keywords: [
      "dreams",
      "heist",
      "mind",
      "subconscious",
      "christopher nolan",
      "leonardo dicaprio",
      "sci-fi",
      "action",
      "thriller"
    ],
    poster: "images/inception.jpg",
    fallback: 0
  },
  {
    id: 7,
    slug: "the-matrix",
    title: "The Matrix",
    year: 1999,
    rating: 8.7,
    genre: [
      "Sci-Fi",
      "Action"
    ],
    director: "The Wachowskis",
    cast: [
      "Keanu Reeves",
      "Laurence Fishburne",
      "Carrie-Anne Moss"
    ],
    story: "A computer hacker learns that everyday life is a simulation built by machines, and joins a small group of rebels fighting to free humanity.",
    keywords: [
      "simulation",
      "hacker",
      "machines",
      "reality",
      "wachowskis",
      "keanu reeves",
      "neo",
      "sci-fi",
      "action"
    ],
    poster: "images/the-matrix.jpg",
    fallback: 0
  },
  {
    id: 8,
    slug: "interstellar",
    title: "Interstellar",
    year: 2014,
    rating: 8.7,
    genre: [
      "Sci-Fi",
      "Drama"
    ],
    director: "Christopher Nolan",
    cast: [
      "Matthew McConaughey",
      "Anne Hathaway",
      "Jessica Chastain"
    ],
    story: "With Earth running out of food, a former pilot leads a crew through a wormhole in search of a new home, leaving his young daughter behind.",
    keywords: [
      "space",
      "wormhole",
      "time",
      "father",
      "daughter",
      "christopher nolan",
      "matthew mcconaughey",
      "sci-fi",
      "drama"
    ],
    poster: "images/interstellar.jpg",
    fallback: 0
  },
  {
    id: 9,
    slug: "whiplash",
    title: "Whiplash",
    year: 2014,
    rating: 8.5,
    genre: [
      "Drama"
    ],
    director: "Damien Chazelle",
    cast: [
      "Miles Teller",
      "J.K. Simmons",
      "Paul Reiser"
    ],
    story: "A young jazz drummer enrolls at a top music school and meets a teacher whose extreme methods push him toward greatness, or breaking point.",
    keywords: [
      "music",
      "jazz",
      "drummer",
      "teacher",
      "ambition",
      "damien chazelle",
      "miles teller",
      "drama"
    ],
    poster: "images/whiplash.jpg",
    fallback: 0
  },
  {
    id: 10,
    slug: "oppenheimer",
    title: "Oppenheimer",
    year: 2023,
    rating: 8.3,
    genre: [
      "Drama",
      "Thriller"
    ],
    director: "Christopher Nolan",
    cast: [
      "Cillian Murphy",
      "Emily Blunt",
      "Robert Downey Jr."
    ],
    story: "The story of J. Robert Oppenheimer, the physicist who led the wartime project to build the atomic bomb and then had to live with what it meant.",
    keywords: [
      "atomic bomb",
      "physicist",
      "history",
      "war",
      "science",
      "christopher nolan",
      "cillian murphy",
      "drama",
      "thriller"
    ],
    poster: "images/oppenheimer.jpg",
    fallback: 0
  },
  {
    id: 11,
    slug: "harry-potter-and-the-philosophers-stone",
    title: "Harry Potter and the Philosopher's Stone",
    year: 2001,
    rating: 7.6,
    genre: [
      "Fantasy",
      "Family"
    ],
    director: "Chris Columbus",
    cast: [
      "Daniel Radcliffe",
      "Emma Watson",
      "Rupert Grint"
    ],
    story: "An orphan boy learns on his eleventh birthday that he is a wizard, and starts a new life at Hogwarts, where friendship and danger are waiting.",
    keywords: [
      "wizard",
      "magic",
      "hogwarts",
      "school",
      "chris columbus",
      "daniel radcliffe",
      "fantasy",
      "family"
    ],
    poster: "images/harry-potter-and-the-philosophers-stone.jpg",
    fallback: 0
  },
  {
    id: 12,
    slug: "thunderbolts",
    title: "Thunderbolts*",
    year: 2025,
    rating: 7.5,
    genre: [
      "Action"
    ],
    director: "Jake Schreier",
    cast: [
      "Florence Pugh",
      "Sebastian Stan",
      "David Harbour"
    ],
    story: "A group of misfit antiheroes is locked in a vault and forced to work together on a mission that may be a trap meant for all of them.",
    keywords: [
      "marvel",
      "superhero",
      "antihero",
      "team",
      "jake schreier",
      "florence pugh",
      "sebastian stan",
      "action"
    ],
    poster: "images/thunderbolts.jpg",
    fallback: 0
  },
  {
    id: 13,
    slug: "street-fighter",
    title: "Street Fighter",
    year: 2026,
    rating: "New",
    genre: [
      "Action"
    ],
    director: "Kitao Sakurai",
    cast: [
      "Andrew Koji",
      "Noah Centineo",
      "Jason Momoa",
      "David Dastmalchian"
    ],
    story: "The world's greatest fighters are drawn into a global tournament where rivalry, honour and rage collide, based on the classic fighting game.",
    keywords: [
      "fighting",
      "video game",
      "tournament",
      "martial arts",
      "kitao sakurai",
      "andrew koji",
      "noah centineo",
      "action"
    ],
    poster: "images/street-fighter.jpg",
    fallback: 0
  },
  {
    id: 14,
    slug: "the-odyssey",
    title: "The Odyssey",
    year: 2026,
    rating: "New",
    genre: [
      "Fantasy",
      "Action"
    ],
    director: "Christopher Nolan",
    cast: [
      "Matt Damon",
      "Tom Holland",
      "Anne Hathaway",
      "Zendaya"
    ],
    story: "Christopher Nolan adapts Homer's ancient poem, following Odysseus on his long and dangerous voyage home after the Trojan War.",
    keywords: [
      "homer",
      "greek",
      "myth",
      "sea",
      "voyage",
      "epic",
      "christopher nolan",
      "matt damon",
      "fantasy",
      "action"
    ],
    poster: "images/the-odyssey.jpg",
    fallback: 0
  },
  {
    id: 15,
    slug: "spider-man-brand-new-day",
    title: "Spider-Man: Brand New Day",
    year: 2026,
    rating: "New",
    genre: [
      "Action",
      "Sci-Fi"
    ],
    director: "Destin Daniel Cretton",
    cast: [
      "Tom Holland",
      "Zendaya",
      "Jon Bernthal",
      "Sadie Sink"
    ],
    story: "Peter Parker returns to the streets of New York for a fresh start, protecting the city while rebuilding a life that few people remember.",
    keywords: [
      "spider-man",
      "marvel",
      "superhero",
      "new york",
      "destin daniel cretton",
      "tom holland",
      "zendaya",
      "action",
      "sci-fi"
    ],
    poster: "images/spider-man-brand-new-day.jpg",
    fallback: 0
  },
  {
    id: 16,
    slug: "avengers-doomsday",
    title: "Avengers: Doomsday",
    year: 2026,
    rating: "New",
    genre: [
      "Action",
      "Sci-Fi"
    ],
    director: "Anthony and Joe Russo",
    cast: [
      "Robert Downey Jr.",
      "Chris Hemsworth",
      "Anthony Mackie",
      "Sebastian Stan"
    ],
    story: "Earth's mightiest heroes unite against Victor von Doom, a ruler whose power threatens every world.",
    keywords: [
      "marvel",
      "avengers",
      "doctor doom",
      "superhero",
      "russo brothers",
      "robert downey jr",
      "chris hemsworth",
      "action",
      "sci-fi"
    ],
    poster: "images/avengers-doomsday.jpg",
    fallback: 0
  },
  {
    id: 17,
    slug: "the-grand-budapest-hotel",
    title: "The Grand Budapest Hotel",
    year: 2014,
    rating: 8.1,
    genre: [
      "Comedy",
      "Crime"
    ],
    director: "Wes Anderson",
    cast: [
      "Ralph Fiennes",
      "Tony Revolori",
      "F. Murray Abraham"
    ],
    story: "A legendary hotel concierge and his young lobby boy get tangled in the theft of a priceless painting and a family fight over a fortune.",
    keywords: [
      "hotel",
      "concierge",
      "painting",
      "funny",
      "wes anderson",
      "ralph fiennes",
      "comedy",
      "crime"
    ],
    poster: "images/the-grand-budapest-hotel.jpg",
    fallback: 0
  },
  {
    id: 18,
    slug: "get-out",
    title: "Get Out",
    year: 2017,
    rating: 7.8,
    genre: [
      "Horror",
      "Thriller"
    ],
    director: "Jordan Peele",
    cast: [
      "Daniel Kaluuya",
      "Allison Williams",
      "Catherine Keener"
    ],
    story: "A young photographer visits his girlfriend's family for a weekend in the countryside and slowly realises that something is deeply wrong.",
    keywords: [
      "scary",
      "family",
      "suspense",
      "weekend",
      "jordan peele",
      "daniel kaluuya",
      "horror",
      "thriller"
    ],
    poster: "images/get-out.jpg",
    fallback: 0
  },
  {
    id: 19,
    slug: "titanic",
    title: "Titanic",
    year: 1997,
    rating: 7.9,
    genre: [
      "Romance",
      "Drama"
    ],
    director: "James Cameron",
    cast: [
      "Leonardo DiCaprio",
      "Kate Winslet",
      "Billy Zane"
    ],
    story: "A young artist and a first-class passenger fall in love aboard the Titanic during its ill-fated first voyage across the Atlantic.",
    keywords: [
      "ship",
      "love",
      "ocean",
      "disaster",
      "james cameron",
      "leonardo dicaprio",
      "kate winslet",
      "romance",
      "drama"
    ],
    poster: "images/titanic.jpg",
    fallback: 0
  },
  {
    id: 20,
    slug: "spirited-away",
    title: "Spirited Away",
    year: 2001,
    rating: 8.6,
    genre: [
      "Animation",
      "Fantasy"
    ],
    director: "Hayao Miyazaki",
    cast: [
      "Rumi Hiiragi",
      "Miyu Irino",
      "Mari Natsuki"
    ],
    story: "A ten-year-old girl wanders into a world of spirits, where she must work in a bathhouse to save her parents and find her way home.",
    keywords: [
      "anime",
      "spirits",
      "magic",
      "studio ghibli",
      "hayao miyazaki",
      "japan",
      "animation",
      "fantasy"
    ],
    poster: "images/spirited-away.jpg",
    fallback: 0
  }
];

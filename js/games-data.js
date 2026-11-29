const GAMES = [
  {
    "id": "spell-jumper",
    "title": "Spell Jumper",
    "shortDescription": "Climb an enchanted library, cast spells, and beat your height record.",
    "playUrl": "",
    "cover": "assets/images/games/spell-jumper.png",
    "featuredCover": "assets/images/games/spell-jumper-banner.png",
    "theme": "purple",
    "pageUrl": "games/spell-jumper.html",
    "featured": true
  },
  {
    "id": "toy-car-sort",
    "title": "Toy Car Sort",
    "shortDescription": "Sort colorful toy cars, merge matching rides, and solve parking puzzles!",
    "playUrl": "https://play.google.com/store/apps/details?id=com.ILOSGames.ToyCarsSort",
    "cover": "assets/images/games/toy-car-sort.png",
    "featuredCover": "assets/images/games/toy-car-sort-banner.png",
    "theme": "peach",
    "pageUrl": "games/toy-car-sort.html",
    "featured": false
  },
  {
    "id": "simple-block-jam",
    "title": "Simple Block Jam",
    "shortDescription": "Slide colorful blocks to matching exits and clear the board. Every move counts!",
    "playUrl": "https://play.google.com/store/apps/details?id=com.ILOSGames.SimpleBlockJam",
    "cover": "assets/images/games/simple-block-jam.png",
    "featuredCover": "assets/images/games/simple-block-jam-banner.png",
    "theme": "blue",
    "pageUrl": "games/simple-block-jam.html",
    "featured": false
  }
];

function addGameCover(container, game, source, eager = false) {
  if (!source) return false;

  const image = document.createElement("img");
  image.loading = eager ? "eager" : "lazy";
  image.fetchPriority = eager ? "high" : "auto";
  image.src = document.body.dataset.root + source;
  image.alt = game.coverAlt;
  image.style.objectPosition = game.coverPosition || "center";
  container.append(image);
  return true;
}


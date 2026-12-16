const GAMES = [
  {
    "id": "spell-jumper",
    "title": "Spell Jumper",
    "shortDescription": "Climb an enchanted library, cast spells, and beat your height record.",
    "playUrl": "",
    "cover": "assets/images/games/spell-jumper.png",
    "screenshots": [
      "assets/images/games/spell-jumper-screenshot-1.jpg",
      "assets/images/games/spell-jumper-screenshot-2.jpg",
      "assets/images/games/spell-jumper-screenshot-3.jpg"
    ],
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
    "crazyGamesUrl": "https://www.crazygames.com/preview/517a1fea-3fe1-47b5-8994-ca3688330f42",
    "cover": "assets/images/games/toy-car-sort.png",
    "screenshots": [
      "assets/images/games/toy-car-sort-screenshot-1.jpg",
      "assets/images/games/toy-car-sort-screenshot-2.jpg",
      "assets/images/games/toy-car-sort-screenshot-3.jpg"
    ],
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
    "screenshots": [
      "assets/images/games/simple-block-jam-screenshot-1.jpg",
      "assets/images/games/simple-block-jam-screenshot-2.jpg",
      "assets/images/games/simple-block-jam-screenshot-3.jpg"
    ],
    "featuredCover": "assets/images/games/simple-block-jam-banner.png",
    "theme": "blue",
    "pageUrl": "games/simple-block-jam.html",
    "featured": false
  },
  {
    "id": "lumberborn",
    "title": "Lumberborn",
    "shortDescription": "Chop trees, earn coins, and upgrade your axe in a stylized low-poly forest.",
    "playUrl": "https://www.crazygames.com/preview/08cce07b-a804-4004-b6b9-bd4f7e193c4b",
    "playLabel": "CrazyGames",
    "cover": "assets/images/games/lumberborn.png",
    "screenshots": [
      "assets/images/games/lumberborn-screenshot-1.jpg",
      "assets/images/games/lumberborn-screenshot-2.jpg",
      "assets/images/games/lumberborn-screenshot-3.jpg"
    ],
    "coverAlt": "Lumberborn",
    "theme": "peach",
    "pageUrl": "games/lumberborn.html",
    "featured": false
  }
];

function addGameCover(container, game, source, eager = false) {
  if (!source) return false;

  const image = document.createElement("img");
  image.loading = eager ? "eager" : "lazy";
  image.fetchPriority = eager ? "high" : "auto";
  image.src = document.body.dataset.root + source;
  image.alt = game.coverAlt || game.title;
  image.style.objectPosition = game.coverPosition || "center";
  container.append(image);
  return true;
}


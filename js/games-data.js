// Изменяйте эти данные, чтобы обновить главную страницу и каталог.
const GAME_GENRES = {
  "simulation": {
    "label": "Симуляторы",
    "name": "Симулятор",
    "symbol": "✦",
    "color": "green"
  },
  "puzzle": {
    "label": "Головоломки",
    "name": "Головоломка",
    "symbol": "✿",
    "color": "purple"
  },
  "adventure": {
    "label": "Приключения",
    "name": "Приключение",
    "symbol": "★",
    "color": "gold"
  },
  "arcade": {
    "label": "Аркады",
    "name": "Аркада",
    "symbol": "◆",
    "color": "pink"
  }
};

const GAMES = [
  {
    "id": "island-of-stories",
    "title": "Остров историй",
    "shortDescription": "Исследуйте остров с котом-путешественником и соберите истории его жителей.",
    "description": "Кот-путешественник находит старую карту и отправляется на остров. За каждой тропинкой его ждёт новая история: от тайны старого маяка до знакомства с жителями маленькой бухты.",
    "genre": "adventure",
    "status": "Концепт",
    "coverAlt": "",
    "coverPosition": "center",
    "features": [
      "Исследование троп и бухт",
      "Поиск потерянных предметов",
      "Коллекция историй об острове"
    ],
    "layout": "large",
    "theme": "blue",
    "cover": "",
    "screenshots": [],
    "pageUrl": "games/island-of-stories.html",
    "platforms": [],
    "demo": true
  },
  {
    "id": "bloom-puzzle",
    "title": "Цветущий пазл",
    "shortDescription": "Собирайте ряды из ягод и цветов, чтобы оживить волшебный сад.",
    "description": "У маленького ростка есть мечта вырастить цветущий сад. Собирайте комбинации из ягод и цветов и постепенно открывайте новые уголки сада.",
    "genre": "puzzle",
    "status": "Концепт",
    "coverAlt": "",
    "coverPosition": "center",
    "features": [
      "Комбинации из трёх и более фишек",
      "Короткие задания",
      "Украшение сада"
    ],
    "theme": "pink",
    "cover": "",
    "screenshots": [],
    "pageUrl": "games/bloom-puzzle.html",
    "platforms": [],
    "demo": true
  },
  {
    "id": "kitten-town",
    "title": "Котики в городе",
    "shortDescription": "Найдите спрятавшихся котиков на улицах сказочного городка.",
    "description": "Котики разбежались по маленькому городу. Присматривайтесь к витринам, крышам и цветочным клумбам, чтобы найти их любимые укрытия.",
    "genre": "puzzle",
    "status": "Концепт",
    "coverAlt": "",
    "coverPosition": "center",
    "features": [
      "Поиск котиков среди деталей",
      "Небольшие городские локации",
      "Коллекция найденных персонажей"
    ],
    "theme": "peach",
    "cover": "",
    "screenshots": [],
    "pageUrl": "games/kitten-town.html",
    "platforms": [],
    "demo": true
  },
  {
    "id": "berry-farm",
    "title": "Ягодная ферма",
    "shortDescription": "Выращивайте ягоды, обустраивайте ферму и проводите время с лисёнком-садоводом.",
    "description": "Лисёнок обустраивает ферму на солнечном холме. Посадите первые ягоды, соберите урожай и превратите маленькую грядку в живописный сад.",
    "genre": "simulation",
    "status": "Концепт",
    "coverAlt": "",
    "coverPosition": "center",
    "features": [
      "Посадка и сбор ягод",
      "Украшение фермы",
      "Уход за садом в своём темпе"
    ],
    "featured": true,
    "layout": "tall",
    "theme": "green",
    "cover": "",
    "screenshots": [],
    "pageUrl": "games/berry-farm.html",
    "platforms": [],
    "demo": true,
    "featuredCover": ""
  },
  {
    "id": "butterfly-meadow",
    "layout": "tall",
    "title": "Прыг на лужайку",
    "shortDescription": "Перепрыгивайте кочки и собирайте цветы вместе с кроликом.",
    "description": "Кролик в лавандовом шарфе гонится за бабочкой. Перепрыгивайте с кочки на кочку, выбирайте маршрут и соберите букет по дороге.",
    "genre": "arcade",
    "status": "Концепт",
    "coverAlt": "",
    "coverPosition": "center",
    "features": [
      "Прыжки в одно касание",
      "Несколько маршрутов на лужайке",
      "Цветы для коллекции"
    ],
    "theme": "purple",
    "cover": "",
    "screenshots": [],
    "pageUrl": "games/butterfly-meadow.html",
    "platforms": [],
    "demo": true
  },
  {
    "id": "berry-cafe",
    "title": "Кафе «Земляничка»",
    "shortDescription": "Готовьте десерты и встречайте гостей в маленьком лесном кафе.",
    "description": "Выдра открывает лесное кафе. Запоминайте заказы, готовьте ягодные десерты и подавайте их гостям, пока на кухне пахнет свежей выпечкой.",
    "genre": "simulation",
    "status": "Концепт",
    "coverAlt": "",
    "coverPosition": "center",
    "features": [
      "Приготовление десертов",
      "Обслуживание лесных гостей",
      "Развитие меню кафе"
    ],
    "layout": "strip",
    "theme": "peach",
    "cover": "",
    "screenshots": [],
    "pageUrl": "games/berry-cafe.html",
    "platforms": [],
    "demo": true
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


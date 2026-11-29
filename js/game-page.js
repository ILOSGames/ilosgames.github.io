(() => {
  const root = document.body.dataset.root;
  const game = GAMES.find((entry) => entry.id === document.body.dataset.gameId);
  if (!game) return;

  document.title = `${game.title} — ILOSGames`;
  document.querySelector('meta[name="description"]').content = game.shortDescription;
  document.querySelector("[data-game-title]").textContent = game.title;
  document.querySelector("[data-game-summary]").textContent = game.shortDescription;
  document.querySelector("[data-game-description]").textContent = game.description;
  document.querySelector(".game-page__hero").dataset.theme = game.theme;

  const cover = document.querySelector("[data-game-cover]");
  addGameCover(cover, game, game.featuredCover || game.cover, true);

  const tags = document.querySelector("[data-game-tags]");
  tags.querySelector(".tag--genre").textContent = GAME_GENRES[game.genre].name;
  tags.querySelector(".tag--genre + .tag").textContent = game.status;
  const demoTag = tags.querySelector(".tag--demo");
  if (demoTag) demoTag.hidden = !game.demo;

  const featureList = document.querySelector("[data-game-features]");
  featureList.replaceChildren(...game.features.map((feature) => {
    const item = document.createElement("li");
    item.textContent = feature;
    return item;
  }));

  const gallery = document.querySelector("[data-gallery]");
  gallery.hidden = !game.screenshots.length;
  gallery.querySelector("[data-gallery-list]").replaceChildren(...game.screenshots.map(({ src, alt }) => {
    const link = document.createElement("a");
    const image = document.createElement("img");
    link.href = root + src;
    image.src = root + src;
    image.alt = alt;
    image.loading = "lazy";
    link.append(image);
    return link;
  }));

  const platforms = document.querySelector("[data-game-platforms]");
  for (const { name, url } of game.platforms) {
    const link = document.createElement("a");
    link.className = "button button--green";
    link.href = url;
    link.textContent = name;
    platforms.append(link);
  }
  platforms.hidden = !game.platforms.length;
})();

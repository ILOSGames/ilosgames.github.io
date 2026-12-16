(() => {
  const root = document.body.dataset.root;
  const grid = document.querySelector("[data-game-grid]");
  const cardTemplate = document.createElement("template");
  cardTemplate.innerHTML = `
    <article class="game-card">
      <div class="game-card__media"></div>
      <div class="game-card__body">
        <h3 class="game-card__title"></h3>
        <p lang="en"></p>
        <div class="game-card__actions">
          <a class="button button--cream card-link">Learn more</a>
        </div>
      </div>
    </article>`;

  function createPlayButton(game) {
    const button = document.createElement(game.playUrl ? "a" : "button");
    if (game.playUrl) {
      button.className = "button button--green";
      button.href = game.playUrl;
      button.textContent = game.playLabel || "Google Play";
    } else {
      button.className = "button button--cream";
      button.type = "button";
      button.disabled = true;
      button.textContent = "Soon";
    }
    return button;
  }

  function createCard(game) {
    const card = cardTemplate.content.firstElementChild.cloneNode(true);
    const link = card.querySelector(".card-link");

    card.dataset.theme = game.theme;
    const media = card.querySelector(".game-card__media");
    addGameCover(media, game, game.cover);
    addGameGallery(media, game);
    card.querySelector(".game-card__title").textContent = game.title;
    card.querySelector("p").textContent = game.shortDescription;
    link.before(createPlayButton(game));
    if (game.crazyGamesUrl) {
      const crazyGamesLink = document.createElement("a");
      crazyGamesLink.className = "button button--lavender";
      crazyGamesLink.href = game.crazyGamesUrl;
      crazyGamesLink.textContent = "CrazyGames";
      link.before(crazyGamesLink);
    }
    link.href = root + game.pageUrl;
    link.setAttribute("aria-label", `Learn more about ${game.title}`);
    card.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.target.closest("a, button")) return;

      location.assign(link.href);
    });
    return card;
  }

  if (grid) {
    grid.replaceChildren(...GAMES.map(createCard));
    document.querySelector("[data-empty]").hidden = GAMES.length > 0;
  }

  const featured = document.querySelector("[data-featured]");
  const game = GAMES.find((entry) => entry.featured);
  if (featured && game) {
    const play = featured.querySelector("[data-feature-play]");
    const media = featured.querySelector(".featured-card__media");
    if (addGameCover(media, game, game.featuredCover || game.cover, true)) {
      featured.classList.add("has-cover");
      addGameGallery(media, game);
    }
    featured.querySelector("h2").textContent = game.title;
    featured.querySelector("[data-feature-description]").textContent = game.shortDescription;
    featured.querySelector("[data-feature-details]").href = root + game.pageUrl;
    play.replaceWith(createPlayButton(game));
    featured.hidden = false;
  }
})();

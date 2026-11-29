(() => {
  const root = document.body.dataset.root;
  const grid = document.querySelector("[data-game-grid]");
  const cardTemplate = document.createElement("template");
  cardTemplate.innerHTML = `
    <article class="game-card">
      <div class="game-card__media"></div>
      <div class="game-card__body">
        <h3 class="game-card__title"></h3>
        <p></p>
        <div class="game-card__actions">
          <div class="tag-list">
            <span class="tag tag--status"></span>
            <span class="tag tag--demo">Демо</span>
          </div>
          <a class="button button--green card-link">Подробнее</a>
        </div>
      </div>
    </article>`;

  function createCard(game) {
    const card = cardTemplate.content.firstElementChild.cloneNode(true);
    const link = card.querySelector(".card-link");

    card.dataset.theme = game.theme;
    if (game.layout) card.classList.add(`game-card--${game.layout}`);
    addGameCover(card.querySelector(".game-card__media"), game, game.cover);
    card.querySelector(".game-card__title").textContent = game.title;
    card.querySelector("p").textContent = game.shortDescription;
    card.querySelector(".tag--status").textContent = game.status;
    card.querySelector(".tag--demo").hidden = !game.demo;
    link.href = root + game.pageUrl;
    link.setAttribute("aria-label", `Подробнее об игре «${game.title}»`);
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
    if (addGameCover(featured.querySelector(".featured-card__media"), game, game.featuredCover || game.cover, true)) {
      featured.classList.add("has-cover");
    }
    featured.querySelector("h2").textContent = game.title;
    featured.querySelector("[data-feature-description]").textContent = game.shortDescription;
    featured.querySelector("[data-feature-details]").href = root + game.pageUrl;
    if (game.playUrl) {
      play.href = game.playUrl;
      play.hidden = false;
    }
    featured.hidden = false;
  }
})();

function addGameGallery(media, game) {
  const cover = media.querySelector("img");
  if (!cover || !game?.screenshots?.length) return;

  const gallery = document.createElement("div");
  gallery.className = "game-gallery";
  gallery.setAttribute("role", "group");
  gallery.setAttribute("aria-label", `${game.title} images`);

  const controls = document.createElement("div");
  controls.className = "game-gallery__controls";
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", "Choose an image");

  const images = [cover, ...game.screenshots.map((source, index) => {
    const image = document.createElement("img");
    image.src = document.body.dataset.root + source;
    image.alt = `${game.title} gameplay screenshot ${index + 1}`;
    image.loading = "lazy";
    image.hidden = true;
    media.append(image);
    return image;
  })];

  let active = 0;
  const buttons = images.map((image, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", index === 0 ? "Show cover" : `Show screenshot ${index}`);
    button.setAttribute("aria-pressed", String(index === active));
    button.addEventListener("click", () => selectImage(index));
    controls.append(button);
    return button;
  });

  function selectImage(index) {
    if (index === active) return;

    images[active].hidden = true;
    buttons[active].setAttribute("aria-pressed", "false");
    active = index;
    images[active].hidden = false;
    buttons[active].setAttribute("aria-pressed", "true");
  }

  media.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;

    const bounds = media.getBoundingClientRect();
    const position = (event.clientX - bounds.left) / bounds.width;
    const index = Math.min(images.length - 1, Math.max(0, Math.floor(position * images.length)));
    selectImage(index);
  });

  media.before(gallery);
  gallery.append(media, controls);
}

for (const media of document.querySelectorAll("[data-game-gallery]")) {
  const game = GAMES.find((entry) => entry.id === media.dataset.gameGallery);
  addGameGallery(media, game);
}

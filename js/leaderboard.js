(() => {
  const trigger = document.querySelector("[data-leaderboard-open]");
  const dialog = document.querySelector("#leaderboard");
  const status = dialog.querySelector("[data-leaderboard-status]");
  const search = dialog.querySelector("[data-leaderboard-search]");
  const results = dialog.querySelector("[data-leaderboard-results]");
  const body = results.querySelector("tbody");
  const openedFromDisk = location.protocol === "file:";
  let request;

  function renderEntries({ entries }) {
    if (!Array.isArray(entries) || entries.some((entry) =>
      !entry || typeof entry.name !== "string" || !Number.isFinite(entry.height))) {
      throw new Error("Invalid leaderboard entries");
    }

    body.replaceChildren();
    const sorted = [...entries].sort((a, b) => b.height - a.height);
    sorted.forEach(({ name, height }, index) => {
      const row = body.insertRow();
      for (const value of [index + 1, name, `${height} м`]) {
        row.insertCell().textContent = value;
      }
    });
    results.hidden = search.hidden = sorted.length === 0;
    status.textContent = sorted.length ? "" : "Рекордов пока нет.";
  }

  trigger.addEventListener("click", async () => {
    search.reset();
    results.hidden = search.hidden = true;
    results.scrollTop = 0;
    dialog.showModal();
    if (openedFromDisk) {
      try {
        renderEntries(LOCAL_LEADERBOARD);
      } catch {
        status.textContent = "Не удалось загрузить локальную таблицу лидеров.";
      }
      return;
    }

    request?.abort();
    const controller = new AbortController();
    request = controller;
    status.textContent = "Загрузка результатов…";
    try {
      const response = await fetch(document.body.dataset.root + "Leaderboard.json", {
        cache: "no-cache",
        signal: controller.signal
      });
      if (response.status === 404) {
        if (!controller.signal.aborted) status.textContent = "Сервер не нашёл Leaderboard.json.";
        return;
      }
      if (!response.ok) throw new Error("Leaderboard request failed");
      const data = await response.json();
      if (!controller.signal.aborted) renderEntries(data);
    } catch {
      if (!controller.signal.aborted) status.textContent = "Не удалось загрузить таблицу лидеров.";
    }
  });

  search.addEventListener("submit", (event) => {
    event.preventDefault();
    const nickname = search.elements.nickname.value.trim().toLowerCase();
    const matches = [];
    for (const row of body.rows) {
      const match = nickname !== "" && row.cells[1].textContent.toLowerCase() === nickname;
      row.classList.toggle("leaderboard__match", match);
      if (match) matches.push(row);
    }
    status.textContent = "";
    if (!nickname) return;
    if (!matches.length) {
      status.textContent = "Игрок с таким никнеймом не найден.";
      return;
    }
    status.textContent = `Совпадений: ${matches.length}. Первое место среди совпадений: ${matches[0].cells[0].textContent}.`;
    matches[0].scrollIntoView({ block: "center", inline: "nearest" });
  });

  dialog.addEventListener("close", () => {
    if (!dialog.open) request?.abort();
  });
})();

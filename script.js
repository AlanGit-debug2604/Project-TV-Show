//You can edit ALL of the code here
function setup() {
  const allEpisodes = getAllEpisodes();
  makePageForEpisodes(allEpisodes);
}

function makePageForEpisodes(episodeList) {
  const rootElem = document.getElementById("root");
  rootElem.replaceChildren();

  const episodeContainer = document.createElement("main");
  episodeContainer.className = "episodes";

  for (const episode of episodeList) {
    const episodeCode =
      `S${String(episode.season).padStart(2, "0")}` +
      `E${String(episode.number).padStart(2, "0")}`;

    const card = document.createElement("article");
    card.className = "episode-card";

    const title = document.createElement("h2");
    title.className = "episode-title";
    title.textContent = `${episode.name} — ${episodeCode}`;

    const image = document.createElement("img");
    image.className = "episode-image";
    image.src = episode.image?.medium || "";
    image.alt = `${episode.name} episode image`;

    const summary = document.createElement("div");
    summary.className = "episode-summary";
    summary.innerHTML = episode.summary || "";

    const episodeLink = document.createElement("a");
    episodeLink.className = "episode-link";
    episodeLink.href = episode.url;
    episodeLink.textContent = "View episode on TVMaze";
    episodeLink.target = "_blank";
    episodeLink.rel = "noopener noreferrer";

    card.append(title, image, summary, episodeLink);
    episodeContainer.append(card);
  }

  const attribution = document.createElement("footer");
  attribution.className = "attribution";
  attribution.innerHTML =
    'Data originally from <a href="https://www.tvmaze.com/" target="_blank" rel="noopener noreferrer">TVMaze.com</a>';

  rootElem.append(episodeContainer, attribution);
}

window.onload = setup;

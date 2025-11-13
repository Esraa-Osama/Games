import { Games } from "../JS/games.js";
import { GamesDetails } from "../JS/details.js";

export class UI {
  constructor() {
    this.header = document.querySelector(".header");
    this.nav = document.querySelector("nav");
    this.games = document.querySelector(".games");
    this.game_details = document.querySelector(".game-details");
    this.closeBtn = document.querySelector(".clostBtn");
    this.loader = document.getElementById("loader");
    this.navBtns = document.querySelectorAll(".nav li button");
    this.alert1 = document.querySelector(".alert1");
    this.alert2 = document.querySelector(".alert2");
    this.display();
    this.clickNavTabs();
    this.clickClostBtn();
  }
  clickNavTabs() {
    const game = new Games();
    for (let i = 0; i < this.navBtns.length; i++) {
      let btnContent = this.navBtns[i].textContent.trim().toLowerCase();
      let parentDiv = this.navBtns[i].getAttribute("data-bs-target").slice(1);
      let row = document.querySelector(`#${parentDiv} .row`);
      let rowId = row.id;
      this.navBtns[i].addEventListener("click", async () => {
        this.showLoader();
        const data = await game.getGames(btnContent, rowId);
        if (data.gameData.length > 0) {
          this.displayGames(data.gameData, rowId);
          this.alert1.classList.replace("d-block", "d-none");
        } else {
          this.alert1.classList.replace("d-none", "d-block");
          this.alert1.innerHTML = data.error;
        }
        this.hideLoader();
      });
    }
  }
  clickClostBtn() {
    this.closeBtn.addEventListener("click", () => {
      this.game_details.classList.add("d-none");
      this.header.classList.remove("d-none");
      this.nav.classList.remove("d-none");
      this.games.classList.remove("d-none");
    });
  }
  async display() {
    const game = new Games();
    this.showLoader();
    const data = await game.getGames("mmorpg", "mmorpgGames");
    if (data.gameData.length > 0) {
      this.displayGames(data.gameData, "mmorpgGames");
      this.alert1.classList.replace("d-block", "d-none");
    } else {
      this.alert1.classList.replace("d-none", "d-block");
      this.alert1.innerHTML = data.error;
    }
    this.hideLoader();
  }
  displayGames(list, rowId) {
    let blackBox = "";
    for (let i = 0; i < list.length; i++) {
      let description = list[i].short_description
        .split(" ")
        .slice(0, 8)
        .join(" ");
      blackBox += `<div class="col-md-6 col-lg-4 col-xl-3">
                <article data-gameId = ${list[i].id} class="border border-1 border-dark p-4 rounded-3 h-100 d-flex flex-column">
                  <header>
                    <img
                      src="${list[i].thumbnail}"
                      class="w-100"
                      alt=""
                    />
                  </header>
                  <main class="pt-3 flex-grow-1">
                    <div class="d-flex justify-content-between">
                      <h1 class="h6">${list[i].title}</h1>
                      <span class="badge text-bg-primary py-2">Free</span>
                    </div>
                    <p class="text-center text-white text-opacity-50 fs-6">
                      ${description}
                    </p>
                  </main>
                  <footer class="d-flex justify-content-between">
                    <span class="badge">${list[i].genre}</span>
                    <span class="badge">${list[i].platform}</span>
                  </footer>
                </article>
              </div>`;
    }
    document.getElementById(rowId).innerHTML = blackBox;

    const cards = document.querySelectorAll(".games article");
    const details = new GamesDetails();
    for (let i = 0; i < cards.length; i++) {
      cards[i].addEventListener("click", async () => {
        this.game_details.classList.remove("d-none");
        this.header.classList.add("d-none");
        this.nav.classList.add("d-none");
        this.games.classList.add("d-none");
        this.showLoader();
        const Details = await details.getGameDetails(
          cards[i].getAttribute("data-gameId")
        );
        if (Details.gameDetailsData.length != {}) {
          this.displayGamesDetails(Details.gameDetailsData);
          this.alert2.classList.replace("d-block", "d-none");
        } else {
          this.alert2.classList.replace("d-none", "d-block");
          this.alert2.innerHTML = Details.error;
        }
        this.hideLoader();
      });
    }
  }
  displayGamesDetails(data) {
    const gameDetails = document.getElementById("gameDetails");
    gameDetails.innerHTML = `
          <div class="col-md-4">
            <img src="${data.thumbnail}" alt="" class="img-fluid"/>
          </div>
          <div class="col-md-8">
            <h2>Title: ${data.title}</h2>
            <div
              class="d-flex justify-content-start align-items-center column-gap-2"
            >
              <h3>Category:</h3>
              <span class="badge text-bg-info text-black">${data.genre}</span>
            </div>
            <div
              class="d-flex justify-content-start align-items-center column-gap-2"
            >
              <h3>Platform:</h3>
              <span class="badge text-bg-info text-black">${data.platform}</span>
            </div>
            <div
              class="d-flex justify-content-start align-items-center column-gap-2"
            >
              <h3>Status:</h3>
              <span class="badge text-bg-info text-black">${data.status}</span>
            </div>
            <p>
             ${data.description}
            </p>
            <button class="btn btn-outline-warning text-white">
              Show Game
            </button>
          </div>
        `;
  }
  showLoader() {
    this.loader.classList.replace("d-none", "d-flex");
  }
  hideLoader() {
    this.loader.classList.replace("d-flex", "d-none");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initBurgerMenu();
  initQuickView();
  initTabs();
  initAccordion();
});

function initBurgerMenu() {
  const burger = document.querySelector(".burger");
  const nav = document.querySelector("#main-nav");
  if (!burger || !nav) return;

  function setOpen(isOpen) {
    nav.classList.toggle("is-open", isOpen);
    burger.setAttribute("aria-expanded", String(isOpen));
    burger.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
  }

  burger.addEventListener("click", () => {
    setOpen(!nav.classList.contains("is-open"));
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

function initQuickView() {
  const modal = document.querySelector("#quick-view");
  const catalogs = document.querySelectorAll(".catalog");
  if (!modal || catalogs.length === 0) return;

  const image = modal.querySelector(".modal__image");
  const title = modal.querySelector(".modal__title");
  const price = modal.querySelector(".modal__price");
  const description = modal.querySelector(".modal__desc");
  const link = modal.querySelector(".modal__link");
  const closeButton = modal.querySelector(".modal__close");
  let lastFocused = null;

  function open(card) {
    const cardImage = card.querySelector("img");
    const cardLink = card.querySelector("h3 a");

    image.src = cardImage.getAttribute("src");
    image.alt = cardImage.alt;
    title.textContent = cardLink.textContent;
    price.textContent = card.querySelector(".card__price").textContent;
    description.textContent = card.dataset.description || "";
    link.href = cardLink.getAttribute("href");

    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    closeButton.focus();
  }

  function close() {
    modal.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocused) lastFocused.focus();
  }

  catalogs.forEach((catalog) => {
    catalog.addEventListener("click", (event) => {
      const button = event.target.closest(".card__quick");
      if (!button) return;
      open(button.closest(".card"));
    });
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal || event.target.closest(".modal__close")) {
      close();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) close();
  });
}

function initTabs() {
  const allTabs = document.querySelectorAll(".tabs");
  if (allTabs.length === 0) return;

  allTabs.forEach((tabs) => {
    tabs.querySelector(".tabs__nav").addEventListener("click", (event) => {
      const button = event.target.closest(".tabs__btn");
      if (!button) return;

      const targetId = button.dataset.tab;

      tabs.querySelectorAll(".tabs__btn").forEach((b) => {
        const isActive = b === button;
        b.classList.toggle("is-active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      tabs.querySelectorAll(".tabs__panel").forEach((panel) => {
        panel.hidden = panel.dataset.panel !== targetId;
      });
    });
  });
}
function initAccordion() {
  const allAccordions = document.querySelectorAll(".accordion");
  if (allAccordions.length === 0) return;

  allAccordions.forEach((accordion) => {
    accordion.addEventListener("click", (event) => {
      const button = event.target.closest(".accordion__btn");
      if (!button) return;

      const panel = document.getElementById(
        button.getAttribute("aria-controls"),
      );
      const willOpen = button.getAttribute("aria-expanded") !== "true";

      button.setAttribute("aria-expanded", String(willOpen));
      panel.hidden = !willOpen;
    });
  });
}

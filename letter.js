(() => {
  "use strict";
  const cover = document.querySelector(".cover");
  const opener = document.querySelector(".open");
  const reader = document.querySelector(".reader");
  const back = document.querySelector(".back");
  const snow = document.querySelector(".snow");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let openingTimer;
  let opening = false;

  function showPage(focus = true) {
    clearTimeout(openingTimer);
    opening = false;
    document.body.classList.remove("opening");
    const reading = ["#letter", "#transcript"].includes(location.hash);
    cover.hidden = reading;
    reader.classList.toggle("reading", reading);
    if (focus) {
      window.scrollTo(0, 0);
      (reading ? reader : opener).focus({preventScroll: true});
    }
  }
  function reveal() {
    history.pushState({fromCover: true}, "", "#letter");
    showPage();
  }
  function closeLetter() {
    if (history.state?.fromCover) history.back();
    else {
      history.replaceState(null, "", location.href.split("#")[0]);
      showPage();
    }
  }
  function regularClick(event) {
    return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  }
  opener.addEventListener("click", event => {
    if (!regularClick(event)) return;
    event.preventDefault();
    if (opening) return;
    if (reduced.matches) return reveal();
    opening = true;
    document.body.classList.add("opening");
    openingTimer = setTimeout(reveal, 1790);
  });
  back.addEventListener("click", event => {
    if (!regularClick(event)) return;
    event.preventDefault();
    closeLetter();
  });
  window.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    if (opening) showPage();
    else if (cover.hidden) closeLetter();
  });
  window.addEventListener("popstate", () => showPage());
  window.addEventListener("hashchange", () => showPage());
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  showPage(false);

  function snowfall() {
    snow.replaceChildren();
    if (reduced.matches) return;
    const count = Math.min(52, Math.round(innerWidth / 26) + 13);
    for (let i = 0; i < count; i++) {
      const flake = document.createElement("i");
      const size = 2 + Math.random() * 4;
      flake.style.width = flake.style.height = size + "px";
      flake.style.left = Math.random() * 100 + "%";
      flake.style.animationDuration = 25 - size * 2.45 + Math.random() * 3 + "s";
      flake.style.animationDelay = -Math.random() * 24 + "s";
      flake.style.setProperty("--wind", (Math.random() - .55) * 120 + "px");
      flake.style.setProperty("--opacity", .44 + Math.random() * .52);
      snow.append(flake);
    }
  }
  reduced.addEventListener?.("change", () => {
    if (opening && reduced.matches) reveal();
    snowfall();
  });
  snowfall();
})();

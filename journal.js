"use strict";
const $ = selector => document.querySelector(selector);
const start = Date.parse($("time").dateTime);
const digits = document.querySelectorAll(".timer b");
function tick() {
  const total = Math.max(0, Math.floor((Date.now() - start) / 1000));
  const values = [Math.floor(total / 86400), Math.floor(total / 3600) % 24,
    Math.floor(total / 60) % 60, total % 60];
  values.forEach((value, i) => {
    const next = String(value).padStart(2, "0");
    if (digits[i].textContent !== next) digits[i].textContent = next;
  });
}
tick();
setInterval(tick, 1000);
document.addEventListener("visibilitychange", tick);

const reduce = matchMedia("(prefers-reduced-motion: reduce)");
for (const friend of document.querySelectorAll(".friend")) {
  friend.onclick = () => {
    if (reduce.matches) return;
    friend.animate([{transform:"none"}, {transform:"translateY(-17%) rotate(6deg)"}, {transform:"none"}],
      {duration:520, easing:"ease-in-out"});
  };
}
[6, 16, 24, 36, 47, 58, 69, 78, 87, 95].forEach((left, i) => {
  const drop = document.createElement("i");
  const duration = 16 + i * 7 % 11;
  Object.assign(drop.style, {
    left: left + "%", width: (11 + i * 13 % 17) + "px",
    opacity: .42 + (i % 4) * .12, animationDuration: duration + "s",
    animationDelay: -(duration * ((i * 37 + 15) % 100) / 100) + "s"
  });
  $("#rain").append(drop);
});

const drawer = $("#drawer");
const tab = $("#tab");
const viewer = $("#viewer");
function openMenu() {
  if (drawer.open || viewer.open) return;
  drawer.showModal();
  tab.setAttribute("aria-expanded", "true");
}
tab.onclick = openMenu;
drawer.onclose = () => tab.setAttribute("aria-expanded", "false");
const edge = $("#edge");
document.addEventListener("pointermove", e => {
  if (e.pointerType === "mouse" && matchMedia("(hover: hover)").matches &&
      e.clientX >= innerWidth - 20) openMenu();
});
edge.onclick = openMenu;
let fromEdge = false;
document.addEventListener("touchstart", e => {
  fromEdge = !drawer.open && e.touches[0].clientX >= innerWidth - 30;
}, {passive:true});
document.addEventListener("touchmove", e => {
  if (e.touches.length !== 1) return;
  const x = e.touches[0].clientX;
  if (x >= innerWidth - 20 || (fromEdge && x < innerWidth - 36)) openMenu();
}, {passive:true});
let swipe;
drawer.ontouchstart = e => { swipe = e.touches[0].clientX; };
drawer.ontouchend = e => { if (e.changedTouches[0].clientX - swipe > 65) drawer.close(); };
for (const dialog of [drawer, viewer]) {
  dialog.querySelector(".close").onclick = () => dialog.close();
  dialog.onpointerdown = e => {
    if (e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right ||
        e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
  };
}

function photoInfo(item) {
  return typeof item === "string" ? {src:item} : item;
}
const stage = viewer.querySelector(".stage");
const preview = stage.querySelector("img");
const prev = viewer.querySelector(".prev");
const next = viewer.querySelector(".next");
let albumPhotos = [];
let position = 0;

function showPhoto(index) {
  const photo = albumPhotos[index];
  if (!photo) return;
  const direction = viewer.open ? Math.sign(index - position) : 0;
  position = index;
  preview.alt = photo.alt || "照片 " + (index + 1);
  preview.src = photo.src;
  prev.disabled = index === 0;
  next.disabled = index === albumPhotos.length - 1;
  viewer.querySelector("output").textContent = (index + 1) + " / " + albumPhotos.length;
  if (!viewer.open) viewer.showModal();
  if (!reduce.matches) {
    preview.animate([
      { opacity: .4, transform: "translateX(" + direction * 18 + "%)" },
      { opacity: 1, transform: "none" }
    ], { duration: 260, easing: "ease-out" });
  }
}
prev.onclick = () => showPhoto(position - 1);
next.onclick = () => showPhoto(position + 1);
viewer.onkeydown = e => {
  if (e.key === "ArrowLeft") prev.click();
  if (e.key === "ArrowRight") next.click();
};
let touchStart;
stage.ontouchstart = e => {
  touchStart = e.touches.length === 1 ? e.touches[0] : null;
};
stage.ontouchend = e => {
  if (!touchStart || window.visualViewport?.scale > 1) return;
  const dx = e.changedTouches[0].clientX - touchStart.clientX;
  const dy = e.changedTouches[0].clientY - touchStart.clientY;
  touchStart = null;
  if (Math.abs(dx) > Math.max(40, Math.abs(dy) * 1.4)) {
    showPhoto(position + (dx < 0 ? 1 : -1));
  }
};

const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add("shown");
    observer.unobserve(entry.target);
  }
});
function buildAlbum(items) {
  observer.disconnect();
  albumPhotos = items.map(photoInfo).filter(photo => photo?.src);
  const sheets = $("#sheets");
  sheets.replaceChildren();
  const pages = Math.max(1, Math.ceil(albumPhotos.length / 4));
  for (let page = 0; page < pages; page++) {
    const sheet = document.createElement("section");
    sheet.className = "sheet";
    sheet.setAttribute("aria-label", "第 " + (page + 1) + " 页");
    if (pages > 1) {
      const marker = document.createElement("div");
      marker.className = "page-number";
      marker.textContent = (page + 1) + " / " + pages;
      sheet.append(marker);
    }
    for (let i = 0; i < 4; i++) {
      const index = page * 4 + i;
      const photo = albumPhotos[index];
      if (!photo && albumPhotos.length) break;
      const tile = document.createElement(photo?.src ? "button" : "div");
      tile.className = "photo";
      tile.style.setProperty("--delay", (i % 2) * 90 + "ms");
      if (photo?.src) {
        const image = new Image();
        image.alt = photo.alt || "照片 " + (index + 1);
        image.loading = page === 0 ? "eager" : "lazy";
        image.decoding = "async";
        image.src = photo.thumb || photo.src;
        tile.append(image);
        tile.onclick = () => showPhoto(index);
      } else tile.setAttribute("aria-hidden", "true");
      sheet.append(tile);
      observer.observe(tile);
    }
    sheets.append(sheet);
  }
  const end = document.createElement("div");
  end.className = "lasting";
  end.innerHTML = "<span>+</span>lasting...";
  if (albumPhotos.length % 4) sheets.lastElementChild.append(end);
  else sheets.append(end);
}
const links = Array.from(document.querySelectorAll("nav a"));
for (const link of links) link.onclick = () => drawer.close();
const title = document.title;
function route() {
  drawer.close();
  viewer.close();
  const current = links.find(link => link.hash === location.hash);
  for (const link of links) {
    if (link === current) link.setAttribute("aria-current","page");
    else link.removeAttribute("aria-current");
  }
  document.body.classList.toggle("album", !!current);
  $('meta[name="theme-color"]').content = current ? "#efe7fc" : "#ffebef";
  $("#cover").hidden = !!current;
  $("#album").hidden = !current;
  document.title = current ? current.textContent + " · " + title : title;
  if (current) {
    $("#category").textContent = current.textContent;
    buildAlbum(photos[current.hash.slice(1)]);
    $("#category").focus({preventScroll:true});
  }
  window.scrollTo(0,0);
}
addEventListener("hashchange", route);
route();

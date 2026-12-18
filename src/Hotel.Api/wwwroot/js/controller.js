createSampleRooms();
createSampleBookings();

function setView(selectedPage) {
   if (selectedPage && selectedPage !== model.app.currentPage) {
      model.app.currentPage = selectedPage;
      model.app.menuOpen = false;
      model.app.sentForm = "";
      location.hash = selectedPage;
      window.scrollTo(0, 0);
   }
   const currentView = router[model.app.currentPage];
   updateView(currentView);
}

function toggleMenu() {
   model.app.menuOpen = !model.app.menuOpen;
   setView();
}

function sendForm(name) {
   model.app.sentForm = name;
   setView();
}

function getRoom(id) {
   return model.data.rooms.find((room) => room.id === id);
}

function getIcon(name, className = "icon") {
   return /*html*/ `<svg class="${className}" aria-hidden="true"><use href="assets/icons/icons.svg#${name}"></use></svg>`;
}

function getPlaceholder(text, className = "") {
   return /*html*/ `
      <div class="placeholder ${className}" role="img" aria-label="${text}">
         ${getIcon("image")}
         <span>${text}</span>
      </div>
   `;
}

function getImage(image, className = "") {
   if (image.url) return /*html*/ `<img src="${image.url}" alt="${image.alt}" class="${className}" />`;
   return getPlaceholder(image.alt, className);
}

function getStatusBadge(status) {
   const text = status === "Confirmed" ? "Bekreftet" : "Avbestilt";
   return /*html*/ `<span class="badge badge-${status.toLowerCase()}">${text}</span>`;
}

function getFormThanks() {
   return /*html*/ `<p class="form-thanks">${getIcon("check")} Takk! Dette skjemaet er bare et design foreløpig.</p>`;
}

function formatPrice(amount) {
   return amount.toLocaleString("nb-NO") + " €";
}

function formatDate(dateString) {
   const date = new Date(dateString + "T00:00");
   return date.toLocaleDateString("nb-NO", { day: "numeric", month: "short", year: "numeric" });
}

function toDateString(date) {
   const month = String(date.getMonth() + 1).padStart(2, "0");
   const day = String(date.getDate()).padStart(2, "0");
   return `${date.getFullYear()}-${month}-${day}`;
}

function getToday() {
   return toDateString(new Date());
}

function daysFromToday(days) {
   const date = new Date();
   date.setDate(date.getDate() + days);
   return toDateString(date);
}

function countNights(checkIn, checkOut) {
   const milliseconds = new Date(checkOut + "T00:00") - new Date(checkIn + "T00:00");
   return Math.round(milliseconds / (24 * 60 * 60 * 1000));
}

function setViewFromHash() {
   let page = location.hash.slice(1);
   if (!router[page]) page = "home";
   if (page === "room" && !model.viewState.room.roomId) page = "rooms";
   setView(page);
}

window.onhashchange = setViewFromHash;
setViewFromHash();

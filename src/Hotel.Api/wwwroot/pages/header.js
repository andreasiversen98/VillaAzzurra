function headerComponent() {
   return /*html*/ `
      <header class="site-header ${model.app.menuOpen ? "menu-open" : ""}">
         <button class="menu-button" aria-label="Meny" onclick="toggleMenu()">${getIcon(model.app.menuOpen ? "close" : "menu")}</button>
         <nav class="site-nav site-nav-left">
            ${getNavLink("roomsPage", "Rom og suiter")}
            ${getNavLink("restaurantPage", "Restaurant")}
            ${getNavLink("spaPage", "Spa")}
            ${getNavLink("aboutPage", "Om oss")}
         </nav>
         <a class="site-logo" onclick="setView('homePage')">
            <img src="assets/images/logo/wordmark.svg" alt="Villa Azzurra" />
         </a>
         <div class="site-nav site-nav-right">
            ${getNavLink("contactPage", "Kontakt")}
            ${getNavLink("myBookingPage", "Min booking")}
            <a class="button" onclick="startBooking()">Bestill</a>
         </div>
         <nav class="mobile-nav">
            ${getNavLink("roomsPage", "Rom og suiter")}
            ${getNavLink("restaurantPage", "Restaurant")}
            ${getNavLink("spaPage", "Spa")}
            ${getNavLink("aboutPage", "Om oss")}
            ${getNavLink("contactPage", "Kontakt")}
            ${getNavLink("myBookingPage", "Min booking")}
         </nav>
      </header>
   `;
}

function getNavLink(page, text) {
   const active = model.app.currentPage === page ? "active" : "";
   return /*html*/ `<a class="${active}" onclick="setView('${page}')">${text}</a>`;
}

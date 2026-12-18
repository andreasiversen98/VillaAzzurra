function headerComponent() {
   return /*html*/ `
      <header class="site-header ${model.app.menuOpen ? "menu-open" : ""}">
         <button class="menu-button" aria-label="Meny" onclick="toggleMenu()">${getIcon(model.app.menuOpen ? "close" : "menu")}</button>
         <nav class="site-nav site-nav-left">
            ${getNavLink("rooms", "Rom og suiter")}
            ${getNavLink("restaurant", "Restaurant")}
            ${getNavLink("spa", "Spa")}
            ${getNavLink("about", "Om oss")}
         </nav>
         <a class="site-logo" onclick="setView('home')">
            <img src="assets/images/logo/wordmark.svg" alt="Villa Azzurra" />
         </a>
         <div class="site-nav site-nav-right">
            ${getNavLink("contact", "Kontakt")}
            ${getNavLink("myBooking", "Min booking")}
            <a class="button" onclick="setView('booking')">Bestill</a>
         </div>
         <nav class="mobile-nav">
            ${getNavLink("rooms", "Rom og suiter")}
            ${getNavLink("restaurant", "Restaurant")}
            ${getNavLink("spa", "Spa")}
            ${getNavLink("about", "Om oss")}
            ${getNavLink("contact", "Kontakt")}
            ${getNavLink("myBooking", "Min booking")}
         </nav>
      </header>
   `;
}

function getNavLink(page, text) {
   const active = model.app.currentPage === page ? "active" : "";
   return /*html*/ `<a class="${active}" onclick="setView('${page}')">${text}</a>`;
}

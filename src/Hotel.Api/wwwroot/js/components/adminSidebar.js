function adminSidebarComponent() {
   return /*html*/ `
      <aside class="admin-sidebar">
         <a class="admin-logo" onclick="setView('adminDashboard')">
            <img src="assets/images/logo/wordmark-white.svg" alt="Villa Azzurra" />
            <span>Admin</span>
         </a>
         <nav class="admin-nav">
            ${getAdminNavLink("adminDashboard", "dashboard", "Oversikt")}
            ${getAdminNavLink("adminBookings", "list", "Bookinger")}
            ${getAdminNavLink("adminRooms", "door", "Rom")}
         </nav>
         <a class="admin-back" onclick="setView('home')">${getIcon("arrow-left")} Til nettsiden</a>
      </aside>
   `;
}

function getAdminNavLink(page, icon, text) {
   const active = model.app.currentPage === page ? "active" : "";
   return /*html*/ `<a class="${active}" onclick="setView('${page}')">${getIcon(icon)} ${text}</a>`;
}

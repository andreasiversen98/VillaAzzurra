function adminDashboardView() {
   const today = getToday();
   const checkIns = model.data.bookings.filter((booking) => booking.checkIn === today);
   const checkOuts = model.data.bookings.filter((booking) => booking.checkOut === today);
   return /*html*/ `
      <div class="admin">
         ${adminSidebarComponent()}
         <main class="admin-main">
            <header class="admin-header">
               <div>
                  <p class="eyebrow">${formatDate(getToday())}</p>
                  <h1>Oversikt</h1>
               </div>
            </header>

            <section class="stat-grid">
               ${getStatCard("log-in", "Innsjekk i dag", checkIns.length)}
               ${getStatCard("log-out", "Utsjekk i dag", checkOuts.length)}
               ${getStatCard("bed", "Belegg i natt", "67 %", "4 av 6 rom")}
               ${getStatCard("calendar", "Kommende bookinger", 4)}
            </section>

            <div class="admin-columns">
               <section class="panel">
                  <h2>Innsjekk i dag</h2>
                  ${getGuestList(checkIns)}
               </section>
               <section class="panel">
                  <h2>Utsjekk i dag</h2>
                  ${getGuestList(checkOuts)}
               </section>
            </div>
         </main>
      </div>
   `;
}

function getStatCard(icon, label, value, detail = "") {
   return /*html*/ `
      <article class="stat-card">
         ${getIcon(icon)}
         <p class="stat-label">${label}</p>
         <p class="stat-value">${value}</p>
         ${detail ? /*html*/ `<p class="stat-detail">${detail}</p>` : ""}
      </article>
   `;
}

function getGuestList(bookings) {
   if (bookings.length === 0) return /*html*/ `<p class="muted">Ingen i dag.</p>`;
   let html = "";
   for (const booking of bookings) {
      html += /*html*/ `
         <li>
            <div>
               <strong>${booking.guest.name}</strong>
               <span>${booking.bookingNumber} · ${booking.guests} gjester</span>
            </div>
            <span class="room-tag">Rom ${booking.room.number}</span>
         </li>
      `;
   }
   return /*html*/ `<ul class="guest-list">${html}</ul>`;
}

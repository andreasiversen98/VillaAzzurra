function adminDashboardView() {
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
               ${getStatCard("log-in", "Innsjekk i dag", getTodaysCheckIns().length)}
               ${getStatCard("log-out", "Utsjekk i dag", getTodaysCheckOuts().length)}
               ${getStatCard("bed", "Belegg i natt", getOccupancy() + " %", `${getOccupiedRoomCount()} av ${model.data.rooms.length} rom`)}
               ${getStatCard("calendar", "Kommende bookinger", getUpcomingBookingCount())}
            </section>

            <div class="admin-columns">
               <section class="panel">
                  <h2>Innsjekk i dag</h2>
                  ${getGuestList(getTodaysCheckIns())}
               </section>
               <section class="panel">
                  <h2>Utsjekk i dag</h2>
                  ${getGuestList(getTodaysCheckOuts())}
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

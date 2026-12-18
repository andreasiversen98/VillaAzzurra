function adminBookingsView() {
   const vs = model.viewState.adminBookings;
   const bookings = getFilteredBookings();
   return /*html*/ `
      <div class="admin">
         ${adminSidebarComponent()}
         <main class="admin-main">
            <header class="admin-header">
               <div>
                  <p class="eyebrow">${bookings.length} bookinger</p>
                  <h1>Bookinger</h1>
               </div>
            </header>

            <section class="panel">
               <div class="filter-bar">
                  <label class="filter-search">${getIcon("search")}
                     <input id="admin-booking-search" type="search" placeholder="Søk på navn eller bookingnummer"
                        value="${vs.search}" oninput="setAdminBookingSearch(this)" />
                  </label>
                  <select aria-label="Status" onchange="setAdminBookingStatus(this.value)">
                     <option value="">Alle statuser</option>
                     <option value="Confirmed" ${vs.status === "Confirmed" ? "selected" : ""}>Bekreftet</option>
                     <option value="Cancelled" ${vs.status === "Cancelled" ? "selected" : ""}>Avbestilt</option>
                  </select>
                  <select aria-label="Rom" onchange="setAdminBookingRoom(this.value)">
                     <option value="0">Alle rom</option>
                     ${getRoomOptions(vs.roomId)}
                  </select>
               </div>
               <div class="table-wrapper">
                  <table class="table">
                     <thead>
                        <tr>
                           <th>Bookingnr.</th>
                           <th>Gjest</th>
                           <th>Rom</th>
                           <th>Innsjekk</th>
                           <th>Utsjekk</th>
                           <th>Netter</th>
                           <th>Pris</th>
                           <th>Status</th>
                        </tr>
                     </thead>
                     <tbody>${getBookingRows(bookings)}</tbody>
                  </table>
               </div>
            </section>
         </main>
      </div>
   `;
}

function getRoomOptions(selectedRoomId) {
   let html = "";
   for (const room of model.data.rooms) {
      const selected = room.id === selectedRoomId ? "selected" : "";
      html += /*html*/ `<option value="${room.id}" ${selected}>${room.number} – ${room.name}</option>`;
   }
   return html;
}

function getBookingRows(bookings) {
   if (bookings.length === 0) return /*html*/ `<tr><td colspan="8" class="muted">Ingen bookinger passer filteret.</td></tr>`;
   let html = "";
   for (const booking of bookings) {
      html += /*html*/ `
         <tr>
            <td><strong>${booking.bookingNumber}</strong></td>
            <td>${booking.guest.name}<br /><span class="muted">${booking.guest.email}</span></td>
            <td>${booking.room.number} – ${booking.room.name}</td>
            <td>${formatDate(booking.checkIn)}</td>
            <td>${formatDate(booking.checkOut)}</td>
            <td>${countNights(booking.checkIn, booking.checkOut)}</td>
            <td>${formatPrice(booking.totalPrice)}</td>
            <td>${getStatusBadge(booking.status)}</td>
         </tr>
      `;
   }
   return html;
}

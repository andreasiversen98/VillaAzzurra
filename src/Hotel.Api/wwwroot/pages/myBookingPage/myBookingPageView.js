function myBookingPage() {
   const vs = model.viewState.myBookingPage;
   return /*html*/ `
      ${headerComponent()}
      <main>
         <section class="page-hero">
            <p class="eyebrow">Min booking</p>
            <h1>Se eller avbestill bookingen din</h1>
            <p>Skriv inn bookingnummeret du fikk da du bestilte.</p>
         </section>

         <section class="section narrow">
            <div class="lookup-form">
               <label>Bookingnummer
                  <input type="text" placeholder="f.eks. VA-1001" value="${vs.search}"
                     oninput="setMyBookingSearch(this.value)"
                     onkeydown="if (event.key === 'Enter') findMyBooking()" />
               </label>
               <button class="button" onclick="findMyBooking()">${getIcon("search")} Finn booking</button>
            </div>
            <div>${getMyBookingResult()}</div>
         </section>
      </main>
      ${footerComponent()}
   `;
}

function getMyBookingResult() {
   const vs = model.viewState.myBookingPage;
   if (vs.notFound) return /*html*/ `
      <p class="message message-error">${getIcon("search")} Vi fant ingen booking med det nummeret. Sjekk at det er skrevet riktig, f.eks. VA-1001.</p>
   `;
   if (!vs.bookingNumber) return "";

   const booking = getBookingByNumber(vs.bookingNumber);
   return /*html*/ `
      <article class="booking-summary">
         <header>
            <div>
               <p class="eyebrow">Bookingnummer</p>
               <h2>${booking.bookingNumber}</h2>
            </div>
            ${getStatusBadge(booking.status)}
         </header>
         <dl class="summary-list">
            <div><dt>Rom</dt><dd>${booking.room.name} (rom ${booking.room.number})</dd></div>
            <div><dt>Gjest</dt><dd>${booking.guest.name}</dd></div>
            <div><dt>Innsjekk</dt><dd>${formatDate(booking.checkIn)}, fra kl. 15</dd></div>
            <div><dt>Utsjekk</dt><dd>${formatDate(booking.checkOut)}, innen kl. 11</dd></div>
            <div><dt>Netter</dt><dd>${countNights(booking.checkIn, booking.checkOut)}</dd></div>
            <div><dt>Gjester</dt><dd>${booking.guests}</dd></div>
            <div class="summary-total"><dt>Totalpris</dt><dd>${formatPrice(booking.totalPrice)}</dd></div>
         </dl>
         <footer>${booking.status === "Confirmed" ? getCancelArea() : ""}</footer>
      </article>
   `;
}

function getCancelArea() {
   if (!model.viewState.myBookingPage.showCancelConfirm) return /*html*/ `
      <button class="button button-outline" onclick="askToCancel()">Avbestill bookingen</button>
   `;
   return /*html*/ `
      <p>Er du sikker på at du vil avbestille? Dette kan ikke angres.</p>
      <div class="button-row">
         <button class="button button-danger" onclick="cancelBooking()">Ja, avbestill</button>
         <button class="button button-outline" onclick="keepBooking()">Nei, behold</button>
      </div>
   `;
}

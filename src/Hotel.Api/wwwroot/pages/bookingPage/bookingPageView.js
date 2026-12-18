function bookingPage() {
   const vs = model.viewState.bookingPage;
   return /*html*/ `
      ${headerComponent()}
      <main>
         <section class="page-hero">
            <p class="eyebrow">Bestill opphold</p>
            <h1>Bestill ditt rom</h1>
            <p>Fire enkle steg, og du er klar for Amalfikysten.</p>
         </section>

         <section class="section">
            <ol class="steps">${getSteps(vs.step)}</ol>
            <div class="booking-layout">
               <div class="booking-step">${getBookingStep(vs.step)}</div>
               ${vs.step < 4 ? getBookingSummary() : ""}
            </div>
         </section>
      </main>
      ${footerComponent()}
   `;
}

function getSteps(currentStep) {
   const names = ["Datoer og gjester", "Velg rom", "Dine opplysninger", "Bekreftelse"];
   let html = "";
   for (let index = 0; index < names.length; index++) {
      const step = index + 1;
      let state = "";
      if (step < currentStep) state = "done";
      if (step === currentStep) state = "current";
      html += /*html*/ `
         <li class="step ${state}">
            <span class="step-number">${step < currentStep ? getIcon("check") : step}</span>
            <span class="step-name">${names[index]}</span>
         </li>
      `;
   }
   return html;
}

function getBookingStep(step) {
   if (step === 1) return getDatesStep();
   if (step === 2) return getRoomStep();
   if (step === 3) return getGuestStep();
   return getConfirmation();
}

function getBookingError() {
   const error = model.viewState.bookingPage.error;
   if (!error) return "";
   return /*html*/ `<p class="message message-error">${error}</p>`;
}

function getGuestOptions(selected) {
   let html = "";
   for (let guests = 1; guests <= 4; guests++) {
      html += /*html*/ `<option value="${guests}" ${guests === selected ? "selected" : ""}>${guests} ${guests === 1 ? "gjest" : "gjester"}</option>`;
   }
   return html;
}

function getDatesStep() {
   const vs = model.viewState.bookingPage;
   return /*html*/ `
      <h2>Når vil du komme?</h2>
      <div class="form">
         <div class="form-row">
            <label>Innsjekk
               <input type="date" min="${getToday()}" value="${vs.checkIn}" oninput="setBookingCheckIn(this.value)" />
            </label>
            <label>Utsjekk
               <input type="date" min="${getToday()}" value="${vs.checkOut}" oninput="setBookingCheckOut(this.value)" />
            </label>
            <label>Gjester
               <select onchange="setBookingGuests(this.value)">${getGuestOptions(vs.guests)}</select>
            </label>
         </div>
         ${getBookingError()}
         <div class="button-row">
            <button class="button" onclick="goToRoomStep()">Se ledige rom ${getIcon("arrow-right")}</button>
         </div>
      </div>
   `;
}

function getRoomStep() {
   const rooms = getAvailableRooms();
   let html = "";
   for (const room of rooms) {
      const selected = room.id === model.viewState.bookingPage.roomId ? "selected" : "";
      html += /*html*/ `
         <article class="room-option ${selected}">
            ${getImage(room.images[0], "room-option-image")}
            <div class="room-option-body">
               <p class="eyebrow">${room.type}</p>
               <h3>${room.name}</h3>
               <p class="muted">${room.beds} gjester · ${room.size} m² · ${room.view}</p>
            </div>
            <div class="room-option-price">
               <p class="price">${formatPrice(room.pricePerNight)} <small>/ natt</small></p>
               <button class="button" onclick="selectRoom(${room.id})">Velg</button>
            </div>
         </article>
      `;
   }
   return /*html*/ `
      <h2>Velg rom</h2>
      ${rooms.length === 0 ? /*html*/ `<p class="message">Ingen rom passer for så mange gjester. Prøv færre gjester, eller kontakt oss.</p>` : ""}
      <div class="room-options">${html}</div>
      <div class="button-row">
         <button class="button button-outline" onclick="goBack()">${getIcon("arrow-left")} Tilbake</button>
      </div>
   `;
}

function getGuestStep() {
   const vs = model.viewState.bookingPage;
   return /*html*/ `
      <h2>Dine opplysninger</h2>
      <div class="form">
         <label>Fullt navn
            <input type="text" value="${vs.name}" oninput="setBookingName(this.value)" />
         </label>
         <label>E-post
            <input type="email" value="${vs.email}" oninput="setBookingEmail(this.value)" />
         </label>
         <label>Ønsker eller spørsmål (valgfritt)
            <textarea rows="3"></textarea>
         </label>
         ${getBookingError()}
         <div class="button-row">
            <button class="button button-outline" onclick="goBack()">${getIcon("arrow-left")} Tilbake</button>
            <button class="button" onclick="confirmBooking()">Bekreft booking</button>
         </div>
      </div>
   `;
}

function getConfirmation() {
   const vs = model.viewState.bookingPage;
   return /*html*/ `
      <div class="confirmation">
         <span class="confirmation-icon">${getIcon("check")}</span>
         <h2>Takk, ${vs.name}!</h2>
         <p>Bookingen din er bekreftet. Vi har sendt en bekreftelse til ${vs.email}.</p>
         <p class="eyebrow">Bookingnummer</p>
         <p class="booking-number">${vs.bookingNumber}</p>
         <p class="muted">Ta vare på bookingnummeret. Du trenger det for å se eller avbestille bookingen.</p>
         <div class="button-row button-row-center">
            <a class="button button-outline" onclick="setView('myBookingPage')">Min booking</a>
            <a class="button" onclick="setView('homePage')">Til forsiden</a>
         </div>
      </div>
   `;
}

function getBookingSummary() {
   const vs = model.viewState.bookingPage;
   const room = getRoom(vs.roomId);
   const nights = getNights();
   const showPrice = room && nights > 0;
   return /*html*/ `
      <aside class="booking-card">
         <h3>Din reise</h3>
         <dl class="summary-list">
            <div><dt>Innsjekk</dt><dd>${vs.checkIn ? formatDate(vs.checkIn) : "–"}</dd></div>
            <div><dt>Utsjekk</dt><dd>${vs.checkOut ? formatDate(vs.checkOut) : "–"}</dd></div>
            <div><dt>Gjester</dt><dd>${vs.guests}</dd></div>
            <div><dt>Rom</dt><dd>${room ? room.name : "–"}</dd></div>
            ${showPrice ? /*html*/ `<div><dt>${nights} × ${formatPrice(room.pricePerNight)}</dt><dd>${formatPrice(getTotalPrice())}</dd></div>` : ""}
            <div class="summary-total"><dt>Totalt</dt><dd>${showPrice ? formatPrice(getTotalPrice()) : "–"}</dd></div>
         </dl>
         <p class="muted">${getIcon("calendar")} Gratis avbestilling inntil 7 dager før ankomst.</p>
      </aside>
   `;
}

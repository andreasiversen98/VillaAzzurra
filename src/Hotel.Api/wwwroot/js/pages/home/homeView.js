function homeView() {
   const vs = model.viewState.booking;
   return /*html*/ `
      ${headerComponent()}
      <main>
         <section class="hero">
            <div class="hero-content">
               <p class="eyebrow">Costiera Amalfitana</p>
               <h1>Et lite hotell over Middelhavet</h1>
               <p>Terrasser i skråningen, sitrontrær og utsikt over havet fra hvert eneste rom.</p>
            </div>
            <div class="search-form">
               <label>Innsjekk
                  <input type="date" min="${getToday()}" value="${vs.checkIn}" oninput="setBookingCheckIn(this.value)" />
               </label>
               <label>Utsjekk
                  <input type="date" min="${getToday()}" value="${vs.checkOut}" oninput="setBookingCheckOut(this.value)" />
               </label>
               <label>Gjester
                  <select onchange="setBookingGuests(this.value)">
                     ${getGuestOptions(vs.guests)}
                  </select>
               </label>
               <button class="button" onclick="searchRooms()">${getIcon("search")} Se ledige rom</button>
            </div>
         </section>

         <section class="section intro">
            <img src="assets/images/decor/lemon-branch.svg" alt="" class="intro-decor" />
            <p class="eyebrow">Benvenuti</p>
            <h2>Velkommen hjem til Amalfikysten</h2>
            <p class="lead">Villa Azzurra er et familiedrevet hotell med seks rom og suiter, bygget i terrasser nedover skråningen. Her våkner du til havet, spiser frokost under sitrontrærne og avslutter dagen med solnedgang fra terrassen.</p>
            <ul class="intro-stats">
               <li><strong>6</strong><span>rom og suiter</span></li>
               <li><strong>2 km</strong><span>til Amalfi sentrum</span></li>
               <li><strong>1</strong><span>restaurant med havutsikt</span></li>
            </ul>
         </section>

         <section class="section section-tinted">
            <div class="section-header">
               <p class="eyebrow">Rom og suiter</p>
               <h2>Utvalgte rom</h2>
            </div>
            <div class="room-grid">${getRoomCards(getFeaturedRooms())}</div>
            <div class="section-footer">
               <a onclick="setView('rooms')" class="button button-outline">Se alle rom og suiter</a>
            </div>
         </section>

         <section class="section">
            <div class="section-header">
               <p class="eyebrow">Fasiliteter</p>
               <h2>Alt du trenger for en rolig ferie</h2>
            </div>
            <ul class="amenity-grid">
               <li>${getIcon("pool")}<span>Basseng med havutsikt</span></li>
               <li>${getIcon("wifi")}<span>Gratis wifi</span></li>
               <li>${getIcon("parking")}<span>Privat parkering</span></li>
               <li>${getIcon("plane")}<span>Flyplasstransport</span></li>
               <li>${getIcon("paw")}<span>Dyr tillatt</span></li>
               <li>${getIcon("coffee")}<span>Frokost på terrassen</span></li>
               <li>${getIcon("spa")}<span>Spa og massasje</span></li>
               <li>${getIcon("boat")}<span>Båttur til Capri</span></li>
            </ul>
         </section>

         <section class="split">
            ${getImage({ url: "https://images.unsplash.com/photo-1793820667358-b032236ac814?w=1200&q=80&auto=format&fit=crop", alt: "Restauranten på terrassen" }, "split-image")}
            <div class="split-text">
               <p class="eyebrow">Ristorante Limonaia</p>
               <h2>Middag under sitrontrærne</h2>
               <p>Fersk fisk fra Amalfi, pasta laget for hånd og råvarer fra vår egen hage. Restauranten er åpen for alle, også gjester som ikke bor hos oss.</p>
               <a onclick="setView('restaurant')" class="link-arrow">Se menyen ${getIcon("arrow-right")}</a>
            </div>
         </section>

         <section class="split split-reverse">
            ${getImage({ url: "https://images.unsplash.com/photo-1797328046902-74a56b7eee6b?w=1200&q=80&auto=format&fit=crop", alt: "Spa med utsikt over havet" }, "split-image")}
            <div class="split-text">
               <p class="eyebrow">Spa Azzurra</p>
               <h2>Ro, sitron og sjøluft</h2>
               <p>Massasje med sitronolje, ansiktsbehandlinger og et lite badstueanlegg med utsikt over Middelhavet.</p>
               <a onclick="setView('spa')" class="link-arrow">Se behandlinger ${getIcon("arrow-right")}</a>
            </div>
         </section>

         <section class="section section-tinted">
            <div class="section-header">
               <p class="eyebrow">Gjestene sier</p>
               <h2>Omtaler</h2>
               <p class="muted">Eksempler på omtaler. Villa Azzurra er et fiktivt hotell.</p>
            </div>
            <div class="review-grid">
               <figure class="review">
                  <div class="stars">${getIcon("star")}${getIcon("star")}${getIcon("star")}${getIcon("star")}${getIcon("star")}</div>
                  <blockquote>«Utsikten fra terrassen var helt magisk. Vi spiste frokost ute hver eneste morgen.»</blockquote>
                  <figcaption>Kari og Ola · Eksempel</figcaption>
               </figure>
               <figure class="review">
                  <div class="stars">${getIcon("star")}${getIcon("star")}${getIcon("star")}${getIcon("star")}${getIcon("star")}</div>
                  <blockquote>«Lite og personlig hotell. Personalet ga oss de beste tipsene om båtturer og restauranter.»</blockquote>
                  <figcaption>Sofia · Eksempel</figcaption>
               </figure>
               <figure class="review">
                  <div class="stars">${getIcon("star")}${getIcon("star")}${getIcon("star")}${getIcon("star")}<span class="star-empty">${getIcon("star")}</span></div>
                  <blockquote>«Mange trapper opp til rommet, men det var verdt det for utsikten. Fantastisk restaurant.»</blockquote>
                  <figcaption>Henrik · Eksempel</figcaption>
               </figure>
            </div>
         </section>

         <section class="cta">
            <h2>Klar for Amalfikysten?</h2>
            <p>Bestill direkte hos oss og få gratis frokost første morgen.</p>
            <a onclick="startBooking()" class="button button-lemon">Bestill opphold</a>
         </section>
      </main>
      ${footerComponent()}
   `;
}

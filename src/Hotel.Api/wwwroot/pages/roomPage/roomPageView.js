function roomPage() {
   const vs = model.viewState.roomPage;
   const room = getRoom(vs.roomId);
   return /*html*/ `
      ${headerComponent()}
      <main>
         <section class="section room-page">
            <div>
               <a class="link-back" onclick="setView('roomsPage')">${getIcon("arrow-left")} Alle rom og suiter</a>
               <div class="gallery">
                  <div class="gallery-main">${getImage(room.images[vs.selectedImage])}</div>
                  <div class="gallery-thumbs">
                     ${getGalleryThumbs(room, vs.selectedImage)}
                  </div>
               </div>
               <div class="room-layout">
                  <div class="room-info">
                     <p class="eyebrow">${room.type} · Rom ${room.number}</p>
                     <h1>${room.name}</h1>
                     <ul class="room-facts room-facts-large">
                        <li>${getIcon("users")} Opptil ${room.beds} gjester</li>
                        <li>${getIcon("size")} ${room.size} m²</li>
                        <li>${getIcon("sea-view")} ${room.view}</li>
                     </ul>
                     <p class="lead">${room.description}</p>
                     <h2>Fasiliteter</h2>
                     <ul class="amenity-list">
                        ${getAmenityList(room.amenities)}
                     </ul>
                     <h2>Godt å vite</h2>
                     <ul class="amenity-list">
                        <li>${getIcon("clock")} Innsjekk fra kl. 15, utsjekk innen kl. 11</li>
                        <li>${getIcon("coffee")} Frokost på terrassen kan legges til</li>
                        <li>${getIcon("calendar")} Gratis avbestilling inntil 7 dager før ankomst</li>
                     </ul>
                  </div>
                  <aside class="booking-card">
                     <p class="price"><small>fra</small> ${formatPrice(room.pricePerNight)} <small>/ natt</small></p>
                     <p>Prisen gjelder for hele rommet, inkludert skatter.</p>
                     <a class="button button-block" onclick="startBooking(${room.id})">Bestill dette rommet</a>
                     <a class="link-arrow" onclick="setView('contactPage')">Spørsmål? Kontakt oss ${getIcon("arrow-right")}</a>
                  </aside>
               </div>
            </div>
         </section>
      </main>
      ${footerComponent()}
   `;
}

function getGalleryThumbs(room, selectedImage) {
   let html = "";
   for (let index = 0; index < room.images.length; index++) {
      const active = index === selectedImage ? "active" : "";
      html += /*html*/ `
         <button class="gallery-thumb ${active}" onclick="selectImage(${index})">
            ${getImage(room.images[index])}
         </button>
      `;
   }
   return html;
}

function getAmenityList(amenities) {
   let html = "";
   for (const amenity of amenities) {
      html += /*html*/ `<li>${getIcon("check")} ${amenity}</li>`;
   }
   return html;
}

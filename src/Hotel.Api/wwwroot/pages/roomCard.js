function getRoomCards(rooms) {
   let html = "";
   for (const room of rooms) {
      html += /*html*/ `
         <article class="room-card">
            <a class="room-card-image" onclick="openRoom(${room.id})">
               ${getImage(room.images[0] || { url: "", alt: room.name })}
            </a>
            <div class="room-card-body">
               <p class="eyebrow">${room.type}</p>
               <h3><a onclick="openRoom(${room.id})">${room.name}</a></h3>
               <ul class="room-facts">
                  <li>${getIcon("users")} ${room.beds} gjester</li>
                  <li>${getIcon("size")} ${room.size} m²</li>
                  <li>${getIcon("sea-view")} ${room.view}</li>
               </ul>
               <div class="room-card-footer">
                  <p class="price"><small>fra</small> ${formatPrice(room.pricePerNight)} <small>/ natt</small></p>
                  <a class="link-arrow" onclick="openRoom(${room.id})">Se rommet ${getIcon("arrow-right")}</a>
               </div>
            </div>
         </article>
      `;
   }
   return html;
}

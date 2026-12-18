function adminRoomsView() {
   const vs = model.viewState.adminRooms;
   return /*html*/ `
      <div class="admin">
         ${adminSidebarComponent()}
         <main class="admin-main">
            <header class="admin-header">
               <div>
                  <p class="eyebrow">Administrer</p>
                  <h1>Rom</h1>
               </div>
            </header>

            <div class="admin-columns admin-columns-wide">
               <section class="panel">
                  <h2>Alle rom</h2>
                  <div class="table-wrapper">
                     <table class="table">
                        <thead>
                           <tr>
                              <th>Nr.</th>
                              <th>Navn</th>
                              <th>Gjester</th>
                              <th>Størrelse</th>
                              <th>Pris / natt</th>
                              <th>Bilder</th>
                              <th></th>
                           </tr>
                        </thead>
                        <tbody>${getRoomRows()}</tbody>
                     </table>
                  </div>
               </section>

               <section class="panel">
                  <h2>${vs.editingRoomId ? "Endre rom " + vs.number : "Legg til rom"}</h2>
                  <div class="form">
                     <div class="form-row">
                        <label>Romnummer<input type="number" min="1" value="${vs.number}" /></label>
                        <label>Gjester (senger)<input type="number" min="1" value="${vs.beds}" /></label>
                     </div>
                     <label>Navn<input type="text" value="${vs.name}" /></label>
                     <label>Type<input type="text" placeholder="f.eks. Dobbeltrom" value="${vs.type}" /></label>
                     <div class="form-row">
                        <label>Pris per natt (€)<input type="number" min="1" value="${vs.pricePerNight}" /></label>
                        <label>Størrelse (m²)<input type="number" min="1" value="${vs.size}" /></label>
                     </div>
                     <label>Beskrivelse<textarea rows="4">${vs.description}</textarea></label>
                     <label class="upload">
                        ${getIcon("upload", "icon icon-large")}
                        <span>Velg bilder å laste opp</span>
                        <input type="file" accept="image/*" multiple />
                     </label>
                     <ul class="file-list">${getFileList(vs.fileNames)}</ul>
                     ${vs.error ? /*html*/ `<p class="message message-error">${vs.error}</p>` : ""}
                     <div class="button-row">
                        <button class="button button-outline">Avbryt</button>
                        <button class="button">Lagre rom</button>
                     </div>
                  </div>
               </section>
            </div>
         </main>
      </div>
   `;
}

function getRoomRows() {
   let html = "";
   for (const room of model.data.rooms) {
      html += /*html*/ `
         <tr>
            <td><strong>${room.number}</strong></td>
            <td>${room.name}<br /><span class="muted">${room.type}</span></td>
            <td>${room.beds}</td>
            <td>${room.size} m²</td>
            <td>${formatPrice(room.pricePerNight)}</td>
            <td>${room.images.length}</td>
            <td><button class="icon-button" aria-label="Endre ${room.name}">${getIcon("edit")}</button></td>
         </tr>
      `;
   }
   return html;
}

function getFileList(fileNames) {
   let html = "";
   for (const fileName of fileNames) {
      html += /*html*/ `<li>${getIcon("image")} ${fileName}</li>`;
   }
   return html;
}

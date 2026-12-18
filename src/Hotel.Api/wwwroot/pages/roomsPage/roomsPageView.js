function roomsPage() {
   return /*html*/ `
      ${headerComponent()}
      <main>
         <section class="page-hero">
            <p class="eyebrow">Rom og suiter</p>
            <h1>Seks rom, ett hav</h1>
            <p>Alle rommene har utsikt mot sitronhagen eller Middelhavet. Velg mellom koselige dobbeltrom, familierom og suiter med egen terrasse.</p>
         </section>

         <section class="section">
            <div class="room-grid">${getRoomCards(model.data.rooms)}</div>
         </section>
      </main>
      ${footerComponent()}
   `;
}

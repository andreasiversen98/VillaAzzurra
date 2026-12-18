function spaView() {
   return /*html*/ `
      ${headerComponent()}
      <main>
         <section class="page-hero">
            <p class="eyebrow">Spa Azzurra</p>
            <h1>Spa</h1>
            <p>Behandlinger med sitron, havsalt og olivenolje, og en badstue med utsikt over Middelhavet.</p>
         </section>

         <section class="split">
            ${getImage({ url: "https://images.unsplash.com/photo-1797398061493-88d9ef46e760?w=1200&q=80&auto=format&fit=crop", alt: "Behandlingsrom med utsikt" }, "split-image")}
            <div class="split-text">
               <p class="eyebrow">Ro og velvære</p>
               <h2>Et lite spa i skråningen</h2>
               <p>Spaet ligger i hotellets nederste terrasse, med to behandlingsrom, badstue og et basseng med utsikt over havet.</p>
               <ul class="info-list">
                  <li>${getIcon("clock")} <span><strong>Åpent</strong> hver dag 10.00–20.00</span></li>
                  <li>${getIcon("pool")} <span><strong>Basseng og badstue</strong> gratis for hotellgjester</span></li>
               </ul>
            </div>
         </section>

         <section class="section section-tinted">
            <div class="section-header">
               <p class="eyebrow">Trattamenti</p>
               <h2>Behandlinger</h2>
            </div>
            <div class="treatment-grid">
            <article class="treatment">
               <h3>Massasje med sitronolje</h3>
               <p>Avslappende helkroppsmassasje med olje fra våre egne sitroner.</p>
               <p class="treatment-meta">${getIcon("clock")} 60 min<span class="price">95 €</span></p>
            </article>
            <article class="treatment">
               <h3>Ansiktsbehandling Mediterranea</h3>
               <p>Rens, peeling og maske med havsalt og olivenolje.</p>
               <p class="treatment-meta">${getIcon("clock")} 50 min<span class="price">85 €</span></p>
            </article>
            <article class="treatment">
               <h3>Varme steiner</h3>
               <p>Dyp avspenning med varme lavasteiner fra Vesuv.</p>
               <p class="treatment-meta">${getIcon("clock")} 75 min<span class="price">110 €</span></p>
            </article>
            <article class="treatment">
               <h3>Massasje for to</h3>
               <p>Side om side i parrommet med utsikt over havet.</p>
               <p class="treatment-meta">${getIcon("clock")} 60 min<span class="price">180 €</span></p>
            </article>
            <article class="treatment">
               <h3>Fotbehandling</h3>
               <p>Perfekt etter en dag på Sentiero degli Dei.</p>
               <p class="treatment-meta">${getIcon("clock")} 45 min<span class="price">60 €</span></p>
            </article>
            <article class="treatment">
               <h3>Spa-dag</h3>
               <p>Massasje, ansiktsbehandling, badstue og lunsj på terrassen.</p>
               <p class="treatment-meta">${getIcon("clock")} 3 timer<span class="price">210 €</span></p>
            </article>
            </div>
         </section>

         <section class="section narrow">
            <div class="section-header">
               <p class="eyebrow">Prenota</p>
               <h2>Bestill time</h2>
            </div>
            ${model.app.sentForm === "spa" ? getFormThanks() : /*html*/ `
               <div class="form form-card">
                  <div class="form-row">
                     <label>Behandling
                        <select>
                           <option>Massasje med sitronolje</option>
                           <option>Ansiktsbehandling Mediterranea</option>
                           <option>Varme steiner</option>
                           <option>Massasje for to</option>
                           <option>Fotbehandling</option>
                           <option>Spa-dag</option>
                        </select>
                     </label>
                     <label>Dato<input type="date" required /></label>
                  </div>
                  <div class="form-row">
                     <label>Navn<input type="text" required /></label>
                     <label>E-post<input type="email" required /></label>
                  </div>
                  <button class="button" onclick="sendForm('spa')">Send forespørsel</button>
               </div>
            `}
         </section>
      </main>
      ${footerComponent()}
   `;
}

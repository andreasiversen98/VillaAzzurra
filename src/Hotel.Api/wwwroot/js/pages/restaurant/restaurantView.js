function restaurantView() {
   return /*html*/ `
      ${headerComponent()}
      <main>
         <section class="page-hero">
            <p class="eyebrow">Ristorante Limonaia</p>
            <h1>Restaurant</h1>
            <p>Smaken av Amalfikysten, servert på terrassen under sitrontrærne.</p>
         </section>

         <section class="split">
            ${getImage({ url: "https://images.unsplash.com/photo-1641924672016-a77e3999a87b?w=1200&q=80&auto=format&fit=crop", alt: "Terrassen ved solnedgang" }, "split-image")}
            <div class="split-text">
               <p class="eyebrow">Om restauranten</p>
               <h2>Fra havet og hagen</h2>
               <p>Kjøkkensjefen handler fisk fra fiskerne i Amalfi hver morgen, og sitronene, tomatene og urtene kommer fra vår egen hage i skråningen.</p>
               <ul class="info-list">
                  <li>${getIcon("coffee")} <span><strong>Frokost</strong> 07.30–10.30</span></li>
                  <li>${getIcon("sun")} <span><strong>Lunsj</strong> 12.30–15.00</span></li>
                  <li>${getIcon("restaurant")} <span><strong>Middag</strong> 19.00–22.30</span></li>
               </ul>
            </div>
         </section>

         <section class="section section-tinted">
            <div class="section-header">
               <p class="eyebrow">Menu</p>
               <h2>Meny</h2>
            </div>
            <div class="menu">
            <div class="menu-group">
               <h3>Antipasti</h3>
               <ul class="menu-list">
                  <li>
                     <div><strong>Insalata caprese</strong><span>Bøffelmozzarella, tomater fra hagen og basilikum</span></div>
                     <span class="menu-price">14 €</span>
                  </li>
                  <li>
                     <div><strong>Alici marinate</strong><span>Marinerte ansjos med sitron og persille</span></div>
                     <span class="menu-price">13 €</span>
                  </li>
                  <li>
                     <div><strong>Frittura di paranza</strong><span>Sprøstekt småfisk fra dagens fangst</span></div>
                     <span class="menu-price">16 €</span>
                  </li>
               </ul>
            </div>
            <div class="menu-group">
               <h3>Primi</h3>
               <ul class="menu-list">
                  <li>
                     <div><strong>Scialatielli ai frutti di mare</strong><span>Hjemmelaget pasta med skalldyr</span></div>
                     <span class="menu-price">24 €</span>
                  </li>
                  <li>
                     <div><strong>Spaghetti al limone</strong><span>Amalfisitron, parmesan og smør</span></div>
                     <span class="menu-price">18 €</span>
                  </li>
                  <li>
                     <div><strong>Ravioli capresi</strong><span>Fylt med caciotta og merian, tomatsaus</span></div>
                     <span class="menu-price">19 €</span>
                  </li>
               </ul>
            </div>
            <div class="menu-group">
               <h3>Secondi</h3>
               <ul class="menu-list">
                  <li>
                     <div><strong>Pesce all'acqua pazza</strong><span>Dagens fisk i lett tomatkraft</span></div>
                     <span class="menu-price">29 €</span>
                  </li>
                  <li>
                     <div><strong>Pollo al limone</strong><span>Kylling med sitron, rosmarin og poteter</span></div>
                     <span class="menu-price">23 €</span>
                  </li>
               </ul>
            </div>
            <div class="menu-group">
               <h3>Dolci</h3>
               <ul class="menu-list">
                  <li>
                     <div><strong>Delizia al limone</strong><span>Sitronkake med limoncello-krem</span></div>
                     <span class="menu-price">9 €</span>
                  </li>
                  <li>
                     <div><strong>Torta caprese</strong><span>Mandel- og sjokoladekake</span></div>
                     <span class="menu-price">9 €</span>
                  </li>
               </ul>
            </div>
            </div>
         </section>

         <section class="section narrow">
            <div class="section-header">
               <p class="eyebrow">Prenota</p>
               <h2>Bestill bord</h2>
            </div>
            ${model.app.sentForm === "restaurant" ? getFormThanks() : /*html*/ `
               <div class="form form-card">
                  <div class="form-row">
                     <label>Dato<input type="date" required /></label>
                     <label>Tid
                        <select>
                           <option>19.00</option>
                           <option>19.30</option>
                           <option>20.00</option>
                           <option>20.30</option>
                           <option>21.00</option>
                        </select>
                     </label>
                     <label>Personer<input type="number" min="1" max="10" value="2" /></label>
                  </div>
                  <div class="form-row">
                     <label>Navn<input type="text" required /></label>
                     <label>E-post<input type="email" required /></label>
                  </div>
                  <button class="button" onclick="sendForm('restaurant')">Send forespørsel</button>
               </div>
            `}
         </section>
      </main>
      ${footerComponent()}
   `;
}

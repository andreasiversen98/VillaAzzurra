function footerComponent() {
   return /*html*/ `
      <footer class="site-footer">
         <div class="footer-waves"></div>
         <div class="footer-grid">
            <div class="footer-brand">
               <img src="assets/images/logo/logo-white.svg" alt="Villa Azzurra" class="footer-logo" />
            </div>
            <div>
               <h4>Besøk oss</h4>
               <ul class="footer-list">
                  <li>${getIcon("map-pin")} Via dei Limoni 12, 84011 Amalfi, Italia</li>
                  <li>${getIcon("phone")} +39 089 123 456</li>
                  <li>${getIcon("mail")} ciao@villaazzurra.example</li>
               </ul>
            </div>
            <div>
               <h4>Utforsk</h4>
               <ul class="footer-list">
                  <li><a onclick="setView('roomsPage')">Rom og suiter</a></li>
                  <li><a onclick="setView('restaurantPage')">Restaurant</a></li>
                  <li><a onclick="setView('spaPage')">Spa</a></li>
                  <li><a onclick="setView('aboutPage')">Om oss</a></li>
                  <li><a onclick="setView('contactPage')">Kontakt og ofte stilte spørsmål</a></li>
               </ul>
            </div>
            <div>
               <h4>Nyhetsbrev</h4>
               <p>Få tilbud og nyheter fra Amalfikysten et par ganger i året.</p>
               ${model.app.sentForm === "newsletter" ? getFormThanks() : /*html*/ `
                  <div class="newsletter-form">
                     <input type="email" placeholder="Din e-postadresse" aria-label="E-post" />
                     <button class="button button-lemon" onclick="sendForm('newsletter')">Meld på</button>
                  </div>
               `}
            </div>
         </div>
         <div class="footer-bottom">
            <p>© 2026 Villa Azzurra · Et fiktivt hotell laget som skoleprosjekt</p>
            <a onclick="setView('adminDashboard')">Admin</a>
         </div>
      </footer>
   `;
}

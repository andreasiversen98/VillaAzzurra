function contactView() {
   return /*html*/ `
      ${headerComponent()}
      <main>
         <section class="page-hero">
            <p class="eyebrow">Contatti</p>
            <h1>Kontakt og beliggenhet</h1>
            <p>Vi svarer gjerne på spørsmål før reisen. Skriv til oss eller ring resepsjonen.</p>
         </section>

         <section class="section">
            <div class="contact-grid">
               <article class="contact-card">${getIcon("map-pin", "icon icon-large")}<h3>Adresse</h3><p>Via dei Limoni 12<br />84011 Amalfi (SA), Italia</p></article>
               <article class="contact-card">${getIcon("phone", "icon icon-large")}<h3>Telefon</h3><p>+39 089 123 456<br />Resepsjonen er åpen 07–23</p></article>
               <article class="contact-card">${getIcon("mail", "icon icon-large")}<h3>E-post</h3><p>ciao@villaazzurra.example<br />Vi svarer innen ett døgn</p></article>
            </div>
         </section>

         <section class="split">
            ${getImage({ url: "https://images.unsplash.com/photo-1614591184338-bd97fac10e22?w=1200&q=80&auto=format&fit=crop", alt: "Positano sett fra lufta" }, "split-image")}
            <div class="split-text">
               <p class="eyebrow">Beliggenhet</p>
               <h2>Mellom Positano og Amalfi</h2>
               <ul class="distance-list">
                  <li><span>${getIcon("sea-view")} Stranden i Amalfi</span><strong>2 km</strong></li>
                  <li><span>${getIcon("map-pin")} Positano</span><strong>14 km</strong></li>
                  <li><span>${getIcon("map-pin")} Ravello</span><strong>7 km</strong></li>
                  <li><span>${getIcon("boat")} Båt til Capri fra Amalfi havn</span><strong>2 km</strong></li>
                  <li><span>${getIcon("plane")} Napoli lufthavn</span><strong>65 km</strong></li>
               </ul>
            </div>
         </section>

         <section class="section section-tinted">
            <div class="contact-layout">
               <div>
                  <p class="eyebrow">Domande frequenti</p>
                  <h2>Ofte stilte spørsmål</h2>
                  <div class="faq">
                     <details>
                        <summary>Når er innsjekk og utsjekk?</summary>
                        <p>Innsjekk er fra kl. 15.00, og utsjekk er innen kl. 11.00. Gi oss beskjed hvis du kommer sent, så holder vi resepsjonen åpen.</p>
                     </details>
                     <details>
                        <summary>Kan jeg avbestille?</summary>
                        <p>Ja. Avbestilling er gratis inntil 7 dager før ankomst. Du kan avbestille selv under Min booking.</p>
                     </details>
                     <details>
                        <summary>Er frokost inkludert?</summary>
                        <p>Frokost kan legges til bookingen. Bestiller du direkte hos oss, er frokosten gratis første morgen.</p>
                     </details>
                     <details>
                        <summary>Er barn velkomne?</summary>
                        <p>Ja! Familierommet har plass til fire, og vi har barneseng på forespørsel.</p>
                     </details>
                     <details>
                        <summary>Kan jeg ta med hund?</summary>
                        <p>Ja, dyr er tillatt i rommene i første etasje mot et lite tillegg.</p>
                     </details>
                     <details>
                        <summary>Hvordan kommer jeg meg til hotellet?</summary>
                        <p>Vi tilbyr flyplasstransport fra Napoli. Med bil er det privat parkering ved hotellet.</p>
                     </details>
                  </div>
               </div>
               ${model.app.sentForm === "contact" ? getFormThanks() : /*html*/ `
                  <div class="form form-card">
                     <h3>Send oss en melding</h3>
                     <label>Navn<input type="text" required /></label>
                     <label>E-post<input type="email" required /></label>
                     <label>Melding<textarea rows="5" required></textarea></label>
                     <button class="button" onclick="sendForm('contact')">Send melding</button>
                  </div>
               `}
            </div>
         </section>
      </main>
      ${footerComponent()}
   `;
}

function aboutPage() {
   return /*html*/ `
      ${headerComponent()}
      <main>
         <section class="page-hero">
            <p class="eyebrow">Chi siamo</p>
            <h1>Om oss</h1>
            <p>Et familiedrevet hotell i skråningen over Amalfi, siden 1962.</p>
         </section>

         <section class="section intro">
            <img src="assets/images/decor/lemon-branch.svg" alt="" class="intro-decor" />
            <p class="eyebrow">Vår historie</p>
            <h2>Fra sitronlund til hotell</h2>
            <p class="lead">Villa Azzurra startet som en sitronlund med et lite hus på toppen. I 1962 åpnet familien Esposito tre rom for reisende, og i dag driver tredje generasjon hotellet med seks rom og suiter, en restaurant og et lite spa.</p>
            <p class="muted">Historien er oppdiktet. Villa Azzurra er et fiktivt hotell.</p>
         </section>

         <section class="section section-tinted">
            <div class="value-grid">
               <article class="value">
                  ${getIcon("lemon", "icon icon-large")}
                  <h3>Fra egen hage</h3>
                  <p>Sitroner, urter og tomater fra terrassene våre havner på tallerkenen og i spaet.</p>
               </article>
               <article class="value">
                  ${getIcon("users", "icon icon-large")}
                  <h3>Lite og personlig</h3>
                  <p>Bare seks rom betyr at vi kjenner alle gjestene våre ved navn.</p>
               </article>
               <article class="value">
                  ${getIcon("sea-view", "icon icon-large")}
                  <h3>Havet i sentrum</h3>
                  <p>Alle rommene har utsikt mot hagen eller Middelhavet.</p>
               </article>
            </div>
         </section>

         <section class="section">
            <div class="section-header">
               <p class="eyebrow">Galleri</p>
               <h2>Glimt fra Villa Azzurra</h2>
            </div>
            <div class="photo-grid">
            <figure class="gallery-item wide">
               ${getPlaceholder("Utsikt fra terrassen")}
            </figure>
            <figure class="gallery-item">
               ${getPlaceholder("Suite Azzurra")}
            </figure>
            <figure class="gallery-item">
               ${getPlaceholder("Frokost under sitrontrærne")}
            </figure>
            <figure class="gallery-item">
               ${getPlaceholder("Bassenget")}
            </figure>
            <figure class="gallery-item wide">
               ${getPlaceholder("Restauranten om kvelden")}
            </figure>
            <figure class="gallery-item">
               ${getPlaceholder("Spa")}
            </figure>
            <figure class="gallery-item">
               ${getPlaceholder("Amalfi fra båt")}
            </figure>
            </div>
         </section>
      </main>
      ${footerComponent()}
   `;
}

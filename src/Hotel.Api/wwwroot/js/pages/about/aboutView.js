function aboutView() {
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
               ${getImage({ url: "https://images.unsplash.com/photo-1569314516237-411aa03c2a44?w=800&q=80&auto=format&fit=crop", alt: "Utsikt over kysten" })}
            </figure>
            <figure class="gallery-item">
               ${getImage({ url: "https://images.unsplash.com/photo-1776876648949-63ccabf63b10?w=800&q=80&auto=format&fit=crop", alt: "Junior Suite Limone" })}
            </figure>
            <figure class="gallery-item">
               ${getImage({ url: "https://images.unsplash.com/photo-1744731057799-be86ef10be54?w=800&q=80&auto=format&fit=crop", alt: "Frokost på terrassen" })}
            </figure>
            <figure class="gallery-item">
               ${getImage({ url: "https://images.unsplash.com/photo-1782113274194-1a102c318890?w=800&q=80&auto=format&fit=crop", alt: "Bassenget" })}
            </figure>
            <figure class="gallery-item wide">
               ${getImage({ url: "https://images.unsplash.com/photo-1695882812995-3f8166b0b5ad?w=800&q=80&auto=format&fit=crop", alt: "Restauranten ved vannet" })}
            </figure>
            <figure class="gallery-item">
               ${getImage({ url: "https://images.unsplash.com/photo-1797398061493-88d9ef46e760?w=800&q=80&auto=format&fit=crop", alt: "Spa" })}
            </figure>
            <figure class="gallery-item">
               ${getImage({ url: "https://images.unsplash.com/photo-1595971785000-610dc20aa6a3?w=800&q=80&auto=format&fit=crop", alt: "Amalfi fra båt" })}
            </figure>
            </div>
         </section>
      </main>
      ${footerComponent()}
   `;
}

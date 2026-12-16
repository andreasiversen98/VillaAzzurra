import { createApp } from "https://unpkg.com/vue@3/dist/vue.esm-browser.js";

createApp({
   data() {
      return {
         step: 1,
      };
   },
   template: /*html*/ `
      <h2>Booking</h2>
      <p>Steg {{ step }} av 4</p>
      <button @click="step--" :disabled="step === 1">Tilbake</button>
      <button @click="step++" :disabled="step === 4">Neste</button>
   `,
}).mount("#booking");

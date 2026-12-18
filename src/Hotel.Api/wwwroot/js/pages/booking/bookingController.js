function startBooking(roomId = null) {
   // Start bookingen på steg 1, eventuelt med et rom som allerede er valgt
}

function setBookingCheckIn(value) {
   // Lagre innsjekkdatoen i model.viewState.booking
}

function setBookingCheckOut(value) {
   // Lagre utsjekkdatoen i model.viewState.booking
}

function setBookingGuests(value) {
   // Lagre antall gjester (som tall)
}

function setBookingName(value) {
   // Lagre gjestens navn
}

function setBookingEmail(value) {
   // Lagre gjestens e-post
}

function goToRoomStep() {
   // Sjekk at datoene er fylt ut og at utsjekk er etter innsjekk, og gå til steg 2 eller vis en feilmelding
}

function selectRoom(roomId) {
   // Lagre valgt rom og gå til steg 3
}

function goBack() {
   // Gå ett steg tilbake og fjern feilmeldingen
}

function confirmBooking() {
   // Sjekk navn og e-post, lag bookingen med et bookingnummer og gå til steg 4
}

function getAvailableRooms() {
   // Returner rommene som har plass til antall gjester (og er ledige i perioden)
}

function getNights() {
   // Returner antall netter mellom innsjekk og utsjekk
}

function getTotalPrice() {
   // Returner antall netter ganger prisen for valgt rom
}

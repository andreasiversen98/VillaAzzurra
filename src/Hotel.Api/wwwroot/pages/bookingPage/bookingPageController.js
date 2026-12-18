function startBooking(roomId = null) {
   const vs = model.viewState.bookingPage;
   vs.step = 1;
   vs.roomId = roomId;
   vs.error = "";
   setView("bookingPage");
}

function setBookingCheckIn(value) {
   model.viewState.bookingPage.checkIn = value;
}

function setBookingCheckOut(value) {
   model.viewState.bookingPage.checkOut = value;
}

function setBookingGuests(value) {
   model.viewState.bookingPage.guests = Number(value);
}

function setBookingName(value) {
   model.viewState.bookingPage.name = value;
}

function setBookingEmail(value) {
   model.viewState.bookingPage.email = value;
}

function goToRoomStep() {
   const vs = model.viewState.bookingPage;
   if (vs.checkIn === "" || vs.checkOut === "") {
      vs.error = "Velg dato for innsjekk og utsjekk.";
   } else if (vs.checkOut <= vs.checkIn) {
      vs.error = "Utsjekk må være etter innsjekk.";
   } else {
      vs.error = "";
      vs.step = 2;
   }
   setView();
}

function selectRoom(roomId) {
   model.viewState.bookingPage.roomId = roomId;
   model.viewState.bookingPage.step = 3;
   setView();
}

function goBack() {
   model.viewState.bookingPage.error = "";
   model.viewState.bookingPage.step--;
   setView();
}

function confirmBooking() {
   const vs = model.viewState.bookingPage;
   if (vs.name === "" || !vs.email.includes("@")) {
      vs.error = "Skriv inn navn og en gyldig e-postadresse.";
      setView();
      return;
   }
   const room = getRoom(vs.roomId);
   const booking = {
      bookingNumber: `VA-${1001 + model.data.bookings.length}`,
      room: { id: room.id, number: room.number, name: room.name },
      guest: { name: vs.name, email: vs.email },
      checkIn: vs.checkIn,
      checkOut: vs.checkOut,
      guests: vs.guests,
      totalPrice: getTotalPrice(),
      status: "Confirmed",
   };
   model.data.bookings.push(booking);
   vs.bookingNumber = booking.bookingNumber;
   vs.error = "";
   vs.step = 4;
   setView();
}

function getAvailableRooms() {
   return model.data.rooms.filter((room) => room.beds >= model.viewState.bookingPage.guests);
}

function getNights() {
   const vs = model.viewState.bookingPage;
   if (vs.checkIn === "" || vs.checkOut === "") return 0;
   return countNights(vs.checkIn, vs.checkOut);
}

function getTotalPrice() {
   const room = getRoom(model.viewState.bookingPage.roomId);
   if (!room) return 0;
   return getNights() * room.pricePerNight;
}

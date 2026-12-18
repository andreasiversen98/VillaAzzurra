function setMyBookingSearch(value) {
   model.viewState.myBooking.search = value;
}

function findMyBooking() {
   const vs = model.viewState.myBooking;
   const booking = getBookingByNumber(vs.search);
   vs.bookingNumber = booking ? booking.bookingNumber : "";
   vs.notFound = !booking;
   vs.showCancelConfirm = false;
   setView();
}

function getBookingByNumber(bookingNumber) {
   const search = bookingNumber.trim().toUpperCase();
   return model.data.bookings.find((booking) => booking.bookingNumber === search);
}

function askToCancel() {
   model.viewState.myBooking.showCancelConfirm = true;
   setView();
}

function keepBooking() {
   model.viewState.myBooking.showCancelConfirm = false;
   setView();
}

function cancelBooking() {
   const vs = model.viewState.myBooking;
   getBookingByNumber(vs.bookingNumber).status = "Cancelled";
   vs.showCancelConfirm = false;
   setView();
}

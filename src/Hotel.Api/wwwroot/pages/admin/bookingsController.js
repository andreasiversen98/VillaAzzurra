function setAdminBookingSearch(searchInput) {
   const caretPosition = searchInput.selectionStart;
   model.viewState.adminBookings.search = searchInput.value;
   setView();
   const newSearchInput = document.getElementById("admin-booking-search");
   newSearchInput.focus();
   newSearchInput.setSelectionRange(caretPosition, caretPosition);
}

function setAdminBookingStatus(status) {
   model.viewState.adminBookings.status = status;
   setView();
}

function setAdminBookingRoom(roomId) {
   model.viewState.adminBookings.roomId = Number(roomId);
   setView();
}

function getFilteredBookings() {
   const vs = model.viewState.adminBookings;
   const search = vs.search.toLowerCase();
   const bookings = model.data.bookings.filter((booking) => {
      if (vs.status && booking.status !== vs.status) return false;
      if (vs.roomId && booking.room.id !== vs.roomId) return false;
      return booking.bookingNumber.toLowerCase().includes(search) || booking.guest.name.toLowerCase().includes(search);
   });
   return bookings.sort((a, b) => a.checkIn.localeCompare(b.checkIn));
}

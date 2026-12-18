function getConfirmedBookings() {
   return model.data.bookings.filter((booking) => booking.status === "Confirmed");
}

function getTodaysCheckIns() {
   return getConfirmedBookings().filter((booking) => booking.checkIn === getToday());
}

function getTodaysCheckOuts() {
   return getConfirmedBookings().filter((booking) => booking.checkOut === getToday());
}

function getOccupiedRoomCount() {
   const today = getToday();
   return getConfirmedBookings().filter((booking) => booking.checkIn <= today && booking.checkOut > today).length;
}

function getUpcomingBookingCount() {
   return getConfirmedBookings().filter((booking) => booking.checkIn > getToday()).length;
}

function getOccupancy() {
   return Math.round((getOccupiedRoomCount() / model.data.rooms.length) * 100);
}

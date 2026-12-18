function getFeaturedRooms() {
   return model.data.rooms.filter((room) => room.featured);
}

function searchRooms() {
   model.viewState.booking.roomId = null;
   setView("booking");
   goToRoomStep();
}

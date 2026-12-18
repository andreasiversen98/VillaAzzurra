function getFeaturedRooms() {
   return model.data.rooms.filter((room) => room.featured);
}

function searchRooms() {
   model.viewState.bookingPage.roomId = null;
   setView("bookingPage");
   goToRoomStep();
}

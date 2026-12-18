function openRoom(roomId) {
   model.viewState.room.roomId = roomId;
   model.viewState.room.selectedImage = 0;
   setView("room");
}

function selectImage(index) {
   model.viewState.room.selectedImage = index;
   setView();
}

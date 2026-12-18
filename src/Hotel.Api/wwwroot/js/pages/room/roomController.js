function openRoom(roomId) {
   model.viewState.room.roomId = roomId;
   model.viewState.room.selectedImage = 0;
   setView("room");
}

function selectImage(index) {
   // Lagre hvilket bilde som er valgt i galleriet, og tegn på nytt
}

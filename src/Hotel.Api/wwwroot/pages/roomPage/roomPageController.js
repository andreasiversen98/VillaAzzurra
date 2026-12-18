function openRoom(roomId) {
   model.viewState.roomPage.roomId = roomId;
   model.viewState.roomPage.selectedImage = 0;
   setView("roomPage");
}

function selectImage(index) {
   model.viewState.roomPage.selectedImage = index;
   setView();
}

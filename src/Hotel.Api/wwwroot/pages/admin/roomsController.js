function editRoom(roomId) {
   const room = getRoom(roomId);
   const vs = model.viewState.adminRooms;
   vs.editingRoomId = roomId;
   vs.number = room.number;
   vs.name = room.name;
   vs.type = room.type;
   vs.beds = room.beds;
   vs.pricePerNight = room.pricePerNight;
   vs.size = room.size;
   vs.description = room.description;
   vs.fileNames = [];
   vs.error = "";
   setView();
}

function setRoomField(field, value) {
   model.viewState.adminRooms[field] = value;
}

function setRoomFiles(files) {
   model.viewState.adminRooms.fileNames = [...files].map((file) => file.name);
   setView();
}

function cancelRoomEdit() {
   const vs = model.viewState.adminRooms;
   vs.editingRoomId = null;
   vs.number = "";
   vs.name = "";
   vs.type = "";
   vs.beds = "";
   vs.pricePerNight = "";
   vs.size = "";
   vs.description = "";
   vs.fileNames = [];
   vs.error = "";
   setView();
}

function saveRoom() {
   const vs = model.viewState.adminRooms;
   if (vs.number === "" || vs.name === "" || vs.type === "" || vs.beds === "" || vs.pricePerNight === "") {
      vs.error = "Fyll ut romnummer, navn, type, gjester og pris.";
      setView();
      return;
   }
   const changes = {
      number: Number(vs.number),
      name: vs.name,
      type: vs.type,
      beds: Number(vs.beds),
      pricePerNight: Number(vs.pricePerNight),
      size: Number(vs.size),
      description: vs.description,
   };
   if (vs.editingRoomId) {
      Object.assign(getRoom(vs.editingRoomId), changes);
   } else {
      const id = Math.max(...model.data.rooms.map((room) => room.id)) + 1;
      model.data.rooms.push({ ...changes, id, view: "", featured: false, amenities: [], images: [] });
   }
   cancelRoomEdit();
}

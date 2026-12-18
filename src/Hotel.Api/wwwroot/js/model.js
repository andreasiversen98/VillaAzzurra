let model = {
   app: {
      currentPage: "home",
      menuOpen: false,
      sentForm: "",
   },

   viewState: {
      room: {
         roomId: null,
         selectedImage: 0,
      },

      booking: {
         step: 1,
         checkIn: "",
         checkOut: "",
         guests: 2,
         roomId: null,
         name: "",
         email: "",
         error: "",
         bookingNumber: "",
      },

      myBooking: {
         search: "",
         bookingNumber: "",
         notFound: false,
         showCancelConfirm: false,
      },

      adminBookings: {
         search: "",
         status: "",
         roomId: 0,
      },

      adminRooms: {
         editingRoomId: null,
         number: "",
         name: "",
         type: "",
         beds: "",
         pricePerNight: "",
         size: "",
         description: "",
         fileNames: [],
         error: "",
      },
   },

   data: {
      rooms: [],
      bookings: [],
   },
};

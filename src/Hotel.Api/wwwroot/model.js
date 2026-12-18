let model = {
   app: {
      currentPage: "homePage",
      menuOpen: false,
      sentForm: "",
   },

   viewState: {
      roomPage: {
         roomId: null,
         selectedImage: 0,
      },

      bookingPage: {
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

      myBookingPage: {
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

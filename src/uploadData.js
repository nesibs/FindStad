// import { addDoc, collection } from "firebase/firestore";
// import { db } from "./firebase/config";

// const stadiums = [
//   {
//     name: "Camp Nou",
//     city: "Barcelona",
//     sportType: "football",
//     pricePerHour: 50,
//     image:
//       "https://images.unsplash.com/photo-1574629810360-7efbbe195018",
//   },

//   {
//     name: "Old Trafford",
//     city: "Manchester",
//     sportType: "football",
//     pricePerHour: 40,
//     image:
//       "https://images.unsplash.com/photo-1508098682722-e99c643e7485",
//   },

//   {
//     name: "Elite Tennis Club",
//     city: "Baku",
//     sportType: "tennis",
//     pricePerHour: 30,
//     image:
//       "https://images.unsplash.com/photo-1622279457486-28f0ec7a3c0b",
//   },
// ];

// const uploadData = async () => {

//   try {

//     for (const stadium of stadiums) {

//       await addDoc(
//         collection(db, "stadiums"),
//         stadium
//       );

//       console.log("Added:", stadium.name);
//     }

//     console.log("ALL ADDED");

//   } catch (error) {

//     console.log(error);

//   }

// };

// // uploadData();
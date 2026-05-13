**Project title:** Saffron Marketplace

**Description:** Saffron Marketplace is a React Native mobile app built with Expo and Firebase that lets users sign up, log in, browse items for sale, view item details, and manage their own listings. Users can create, edit, and delete only their own items; however, everyone is able to browse all marketplace listings.

**Technologies used:** I used React Native, React Navigation, Expo, Firebase Authentication, and Firebase Firestore.

**How to install dependencies:** Clone this repo, npm install, use your Firebase environment variables, then npm start.

**How to run the app:** I recommend using Expo Go for this app.

**Firebase services used:** I used Firebase Authentication and Firestore for this project.

**Firebase collection structure:** After adding an item, a collection named “items” will be created. The fields for this collection are “category,” “condition,” “createdAt,” “description,” “imageUrl,” “itemName,” “location,” “price,” “sellerEmail,” and “sellerId.”

**Any known issues:**

Users can only use valid external links for image types as URLS (i.e. no scrapping out of an HTML link).

The app could be polished more and include more details on some screens.

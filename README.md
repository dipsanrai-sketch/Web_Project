Project: Lost Phone Locator
Project Description
Lost Phone Locator is a simple, responsive web application developed using HTML, CSS, and JavaScript. It allows users to register and save their mobile phone details and share the location of their current device with permission. Users can view their device's location on an interactive map, check latitude and longitude, and see the last location update.

The main purpose of this project is to demonstrate how web technologies and browser-based geolocation can help users share and view their device locations. It is designed to work on Android phones, iPhones, tablets, and desktop computers through a supported web browser.
Features
- Phone registration: Users can enter their name, email address, phone number, phone name, phone model, and phone type (Android or iPhone).
- Save phone details: Saves the entered phone information using JavaScript localStorage.
- Display saved information: Displays previously saved phone details when the website is reopened in the same browser.
- Delete saved details: Allows users to delete their saved phone information.
- Location sharing: Requests permission to access the current device's location through the browser Geolocation API.
- Live location updates: Uses the watchPosition() function to update the device's location while sharing is active.
- Location information: Displays latitude, longitude, location accuracy, and the last update time.
- Interactive map: Shows the current device location using a map marker and an accuracy circle.
- Start and stop tracking: Allows users to start or stop location sharing whenever they want.
- Responsive design: Works on mobile phones, tablets, and desktop computers.
- User privacy: Location access requires the user's permission.
Technologies Used
Technology	Purpose
HTML5	Website structure, forms, and content
CSS3	Website design, layout, styling, and responsiveness
JavaScript (ES6)	Form handling, data saving, and location functionality
Browser Geolocation API	Accesses the current device's location with permission
LocalStorage	Saves phone details in the browser
Leaflet.js	Displays the device location on an interactive map
OpenStreetMap	Provides map data and map tiles

Project Structure
lost-phone-locator/
│
├── index.html       # Website structure and registration form
├── style.css        # Website design and styling
├── script.js        # JavaScript functionality and location tracking
└── README.md        # Project documentation


How to Run the Project
1. Download or create the project folder named lost-phone-locator.
2. Keep all three main files (index.html, style.css, and script.js) in the same folder.
3. Open the project folder in Visual Studio Code.
4. Install the Live Server extension in VS Code.
5. Right-click on index.html and select Open with Live Server.
6. The website will open in your default web browser.
7. Allow location permission when the browser requests it.
8. Make sure you have an internet connection to load the interactive map.
How to Use
1. Open the Lost Phone Locator website.
2. Enter your personal and mobile phone details in the registration form.
3. Click Save Phone Details to save the information.
4. View your saved information in the Saved Phone Information section.
5. Click Start Location Sharing to request your device's location.
6. Allow location permission in your browser.
7. View your current location on the interactive map.
8. Check the latitude, longitude, accuracy, and last update time.
9. Click Stop Location Sharing to stop location updates.
10. Click Delete Saved Details if you want to remove your saved information.
Data Sources and Limitations
- Location services: The project uses the browser Geolocation API to access the current device's location.
- Map services: Leaflet.js and OpenStreetMap are used to display the interactive map.
- Local data storage: Phone information is stored in the browser using localStorage.
- No backend: The current version does not use a server or cloud database.
- No cross-device synchronization: Saved phone details are available only in the same browser on the same device.
- No phone-number tracking: The website cannot locate a phone simply by entering its phone number.
- Location permission: Users must allow location access before the website can obtain their current location.
- Background tracking limitation: Location updates may stop when the browser is closed or suspended by the mobile operating system.
- Internet requirement: An internet connection is required to load the external map resources.
To support remote phone recovery, future versions could include Firebase authentication, cloud database storage, and secure location sharing between registered devices. For an already-lost phone, users should also use official services such as Google Find Hub or Apple Find My.
Author
- Name: Dipsan Rai
- Student ID / Roll No.: 2622345
- Course: Bsc.Se
- University: Bedfordshire
License
This project was developed for educational purposes as a university course project. It demonstrates the practical use of HTML, CSS, JavaScript, browser geolocation, and interactive maps.


// ==================================
// SAVE PHONE DETAILS
// ==================================

const phoneForm = document.getElementById("phoneForm");

phoneForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const phoneDetails = {
        owner: document.getElementById("owner").value,
        email: document.getElementById("email").value,
        phoneNumber: document.getElementById("phoneNumber").value,
        phoneName: document.getElementById("phoneName").value,
        phoneModel: document.getElementById("phoneModel").value,
        phoneType: document.getElementById("phoneType").value
    };

    localStorage.setItem(
        "phoneDetails",
        JSON.stringify(phoneDetails)
    );

    displayDetails();

    alert("Phone details saved successfully!");
});


// ==================================
// DISPLAY SAVED DETAILS
// ==================================

function displayDetails() {

    const saved = localStorage.getItem("phoneDetails");

    if (!saved) {
        document.getElementById("savedDetails").innerText =
            "No phone details saved yet.";
        return;
    }

    const data = JSON.parse(saved);

    document.getElementById("savedDetails").innerHTML = `
        <p><b>Owner:</b> ${escapeHTML(data.owner)}</p>
        <p><b>Email:</b> ${escapeHTML(data.email)}</p>
        <p><b>Phone Number:</b> ${escapeHTML(data.phoneNumber)}</p>
        <p><b>Phone Name:</b> ${escapeHTML(data.phoneName)}</p>
        <p><b>Phone Model:</b> ${escapeHTML(data.phoneModel)}</p>
        <p><b>Phone Type:</b> ${escapeHTML(data.phoneType)}</p>
    `;

    document.getElementById("owner").value = data.owner;
    document.getElementById("email").value = data.email;
    document.getElementById("phoneNumber").value = data.phoneNumber;
    document.getElementById("phoneName").value = data.phoneName;
    document.getElementById("phoneModel").value = data.phoneModel;
    document.getElementById("phoneType").value = data.phoneType;
}


// ==================================
// HTML SECURITY
// ==================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(char) {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];

    });
}


// ==================================
// DELETE SAVED DETAILS
// ==================================

function deleteDetails() {

    if (confirm("Are you sure you want to delete saved details?")) {

        localStorage.removeItem("phoneDetails");

        phoneForm.reset();

        displayDetails();

        alert("Saved details deleted.");
    }
}


// ==================================
// MAP SETUP
// ==================================

const map = L.map("map").setView([20, 0], 2);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {

    attribution: "&copy; OpenStreetMap contributors"

}).addTo(map);


let marker = null;
let circle = null;
let watchId = null;


// ==================================
// START LOCATION SHARING
// ==================================

function startTracking() {

    if (!navigator.geolocation) {

        alert("Your browser does not support GPS location.");
        return;
    }

    if (watchId !== null) return;

    document.getElementById("status").innerText =
        "Requesting Permission...";

    watchId = navigator.geolocation.watchPosition(

        function(position) {

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            const accuracy = position.coords.accuracy;

            document.getElementById("latitude").innerText =
                lat.toFixed(6);

            document.getElementById("longitude").innerText =
                lon.toFixed(6);

            document.getElementById("accuracy").innerText =
                Math.round(accuracy) + " meters";

            document.getElementById("updated").innerText =
                new Date().toLocaleString();

            document.getElementById("status").innerText =
                "Sharing Location";

            const location = [lat, lon];

            map.setView(location, 16);

            if (marker) {

                marker.setLatLng(location);
                circle.setLatLng(location);
                circle.setRadius(accuracy);

            } else {

                marker = L.marker(location)
                    .addTo(map)
                    .bindPopup("Current Device Location")
                    .openPopup();

                circle = L.circle(location, {

                    radius: accuracy,
                    color: "#0284c7"

                }).addTo(map);

            }

        },

        function(error) {

            const messages = {
                1: "Location permission denied.",
                2: "Location unavailable.",
                3: "Location request timed out."
            };

            document.getElementById("status").innerText =
                "Location Error";

            alert(messages[error.code] || "Unable to get location.");

            if (watchId !== null) {

                navigator.geolocation.clearWatch(watchId);
                watchId = null;

            }

        },

        {
            enableHighAccuracy: true,
            maximumAge: 0,
            timeout: 15000
        }

    );
}


// ==================================
// STOP LOCATION SHARING
// ==================================

function stopTracking() {

    if (watchId !== null) {

        navigator.geolocation.clearWatch(watchId);
        watchId = null;

    }

    document.getElementById("status").innerText =
        "Not Sharing";
}


// ==================================
// LOAD SAVED DETAILS
// ==================================

displayDetails();

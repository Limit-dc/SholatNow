/* ==========================================
   SHALATNOW
   Location Service
========================================== */

let userLatitude = null;
let userLongitude = null;
let userCity = "-";

/* ==========================================
   Ambil Lokasi Pengguna
========================================== */

function getUserLocation() {

    if (!navigator.geolocation) {

        alert("Browser tidak mendukung Geolocation.");

        return;
    }

    navigator.geolocation.getCurrentPosition(

        successLocation,

        errorLocation,

        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }

    );

}

/* ==========================================
   Jika Berhasil
========================================== */

async function successLocation(position) {

    userLatitude = position.coords.latitude;
    userLongitude = position.coords.longitude;

    const coordinate = document.getElementById("coordinate");

    if (coordinate) {

        coordinate.textContent =
            `${userLatitude.toFixed(5)}, ${userLongitude.toFixed(5)}`;

    }

    await getCityName();

    loadPrayerSchedule();

}

/* ==========================================
   Jika Gagal
========================================== */

function errorLocation(error) {

    console.error(error);

    alert("Lokasi tidak dapat diakses.");

}
/* ==========================================
   Reverse Geocoding
========================================== */

async function getCityName() {

    try {

        const url =
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${userLatitude}&lon=${userLongitude}`;

        const response = await fetch(url);

        const data = await response.json();

        userCity =
            data.address.city ||
            data.address.town ||
            data.address.county ||
            data.address.state ||
            "Lokasi Tidak Diketahui";

        const city = document.getElementById("city");

        if(city){

            city.textContent = userCity;

        }

    }

    catch(error){

        console.error(error);

    }

}
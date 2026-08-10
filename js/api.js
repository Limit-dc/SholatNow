/* ==========================================
   SHALATNOW
   API SERVICE
========================================== */

let prayerSchedule = null;

/* ==========================================
   Ambil Jadwal Salat
========================================== */

async function loadPrayerSchedule() {

    try {

        const url =
            `https://api.aladhan.com/v1/timings?latitude=${userLatitude}&longitude=${userLongitude}&method=11`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Gagal mengambil data dari API.");
        }

        const result = await response.json();

        prayerSchedule = result.data.timings;

        updatePrayerTime(prayerSchedule);

        updateDate(result.data.date);

        updateNextPrayer();

    }

    catch (error) {

        console.error(error);

        alert("Gagal mengambil jadwal salat.");

    }

}
/* ==========================================
   Update Jadwal Salat
========================================== */

function updatePrayerTime(schedule){

    document.getElementById("fajr").textContent =
        schedule.Fajr;

    document.getElementById("sunrise").textContent =
        schedule.Sunrise;

    document.getElementById("dhuhr").textContent =
        schedule.Dhuhr;

    document.getElementById("asr").textContent =
        schedule.Asr;

    document.getElementById("maghrib").textContent =
        schedule.Maghrib;

    document.getElementById("isha").textContent =
        schedule.Isha;

}
/* ==========================================
   Update Tanggal
========================================== */

function updateDate(date){

    document.getElementById("gregorian").textContent =
        `${date.gregorian.day} ${date.gregorian.month.en} ${date.gregorian.year}`;

    document.getElementById("hijri").textContent =
        `${date.hijri.day} ${date.hijri.month.en} ${date.hijri.year} H`;

    document.getElementById("today").textContent =
        date.gregorian.weekday.en;

}
/* ==========================================
   Update Salat Berikutnya
========================================== */

let countdownInterval = null;

function updateNextPrayer(){

    if(!prayerSchedule) return;

    const nextPrayer =
        getNextPrayer(prayerSchedule);

    document.getElementById("nextPrayer").textContent =
        nextPrayer.name;

    if(countdownInterval){

        clearInterval(countdownInterval);

    }

    function refresh(){

        document.getElementById("countdown").textContent =
            getCountdown(nextPrayer.time);

    }

    refresh();

    countdownInterval =
        setInterval(refresh,1000);

}
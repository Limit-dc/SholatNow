/* ==========================================
   SHALATNOW
   UI CONTROLLER
========================================== */

/* ==========================================
   Jam Digital
========================================== */

function startClock() {

    function updateClock() {

        const time = getCurrentTime();

        document.getElementById("clock").textContent =
            `${time.hour}:${time.minute}:${time.second}`;

    }

    updateClock();

    setInterval(updateClock, 1000);

}

/* ==========================================
   Highlight Waktu Salat Aktif
========================================== */

function updateActivePrayer() {

    if (!prayerSchedule) return;

    const cards = [

        "card-fajr",
        "card-sunrise",
        "card-dhuhr",
        "card-asr",
        "card-maghrib",
        "card-isha"

    ];

    cards.forEach(card => {

        document
            .getElementById(card)
            .classList.remove("active-prayer");

    });

    const now = new Date();

    const current =
        now.getHours() * 60 + now.getMinutes();

    const schedule = [

        {
            id: "card-fajr",
            time: prayerSchedule.Fajr
        },

        {
            id: "card-sunrise",
            time: prayerSchedule.Sunrise
        },

        {
            id: "card-dhuhr",
            time: prayerSchedule.Dhuhr
        },

        {
            id: "card-asr",
            time: prayerSchedule.Asr
        },

        {
            id: "card-maghrib",
            time: prayerSchedule.Maghrib
        },

        {
            id: "card-isha",
            time: prayerSchedule.Isha
        }

    ];

    for (let i = 0; i < schedule.length; i++) {

        const start =
            timeToMinutes(schedule[i].time);

        const end =
            i < schedule.length - 1
                ? timeToMinutes(schedule[i + 1].time)
                : 24 * 60;

        if (current >= start && current < end) {

            document
                .getElementById(schedule[i].id)
                .classList.add("active-prayer");

            break;

        }

    }

}
/* ==========================================
   Refresh UI
========================================== */

function startUIRefresh() {

    updateActivePrayer();

    setInterval(() => {

        updateActivePrayer();

    }, 60000);

}
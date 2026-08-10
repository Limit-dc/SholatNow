/* ==========================================
   SHALATNOW
   Utility Functions
========================================== */

function pad(number) {
    return number.toString().padStart(2, "0");
}

/* ===============================
   Jam Digital
================================ */

function getCurrentTime() {

    const now = new Date();

    return {

        hour: pad(now.getHours()),

        minute: pad(now.getMinutes()),

        second: pad(now.getSeconds())

    };

}

/* ===============================
   Format HH:MM ke Menit
================================ */

function timeToMinutes(time) {

    const [hour, minute] = time.split(":").map(Number);

    return (hour * 60) + minute;

}

/* ===============================
   Menit ke HH:MM
================================ */

function minutesToTime(minutes){

    const hour = Math.floor(minutes / 60);

    const minute = minutes % 60;

    return `${pad(hour)}:${pad(minute)}`;

}
/* ===============================
   Countdown
================================ */

function getCountdown(target){

    const now = new Date();

    const targetDate = new Date();

    const [h,m] = target.split(":").map(Number);

    targetDate.setHours(h);

    targetDate.setMinutes(m);

    targetDate.setSeconds(0);

    if(targetDate < now){

        targetDate.setDate(targetDate.getDate()+1);

    }

    const diff = targetDate - now;

    const hour = Math.floor(diff / 1000 / 60 / 60);

    const minute = Math.floor((diff / 1000 / 60) % 60);

    const second = Math.floor((diff / 1000) % 60);

    return `${pad(hour)}:${pad(minute)}:${pad(second)}`;

}/* ===============================
   Prayer Selanjutnya
================================ */

function getNextPrayer(schedule){

    const now = new Date();

    const currentMinutes =
        (now.getHours()*60)+now.getMinutes();

    const prayers=[

        {
            name:"Subuh",
            time:schedule.Fajr
        },

        {
            name:"Dzuhur",
            time:schedule.Dhuhr
        },

        {
            name:"Ashar",
            time:schedule.Asr
        },

        {
            name:"Maghrib",
            time:schedule.Maghrib
        },

        {
            name:"Isya",
            time:schedule.Isha
        }

    ];

    for(const prayer of prayers){

        if(timeToMinutes(prayer.time) > currentMinutes){

            return prayer;

        }

    }

    return prayers[0];

}
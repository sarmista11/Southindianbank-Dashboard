
const ctx = document.getElementById("weeklyChart").getContext("2d");

const gradient = ctx.createLinearGradient(0, 0, 0, 220);

gradient.addColorStop(0, "rgba(124, 58, 237, 0.8)");

gradient.addColorStop(1, "rgba(124, 58, 237, 0.1)");

new Chart(ctx, {

    data: {

        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],

        datasets: [

            {

                type: "bar",

                label: "Applications",

                data: [50, 40, 60, 100, 45, 50, 42],

                backgroundColor: gradient,

                borderRadius: 10,

            },

            {

                type: "line",

                label: "Trend",

                data: [0, 40, 60, 100, 45, 50, 42],

                borderColor: "#e11d48", // Red

                borderWidth: 2,

                tension: 0.4,

                pointBackgroundColor: "#fff",

                pointBorderColor: "#e11d48",

                pointRadius: 4,

                fill: false,

            },

        ],

    },

    options: {

        plugins: { legend: { display: false } },

        scales: {

            y: { beginAtZero: true },

            x: { grid: { display: false } },

        },

    },

});



// Credit Score Chart

const creditCtx = document.getElementById("creditChart").getContext("2d");

new Chart(creditCtx, {

    type: "bar",

    data: {

        labels: ["<600", "600-650", "651-700", ">700"],

        datasets: [

            {

                label: "Credit Score",

                data: [20, 35, 40, 70],

                backgroundColor: ["#e74c3c", "#f39c12", "#f1c40f", "#2ecc71"],

            },

        ],

    },

    options: {

        plugins: { legend: { display: false } },

        scales: { y: { beginAtZero: true } },

    },

});
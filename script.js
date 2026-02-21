// ================== CALCUL AQI ==================

document.getElementById("calculateBtn").addEventListener("click", calculateAQI);

function calculateAQI() {
    const concentration = parseFloat(document.getElementById("pm25").value);

    if (isNaN(concentration)) {
        alert("Veuillez entrer une valeur valide.");
        return;
    }

    let aqi = 0;
    let category = "";
    let advice = "";

    if (concentration <= 12) {
        aqi = (50 / 12) * concentration;
        category = "good";
        advice = "Qualité de l'air bonne.";
    } else if (concentration <= 35.4) {
        aqi = ((100 - 51) / (35.4 - 12.1)) * (concentration - 12.1) + 51;
        category = "moderate";
        advice = "Qualité modérée. Personnes sensibles : prudence.";
    } else {
        aqi = ((150 - 101) / (55.4 - 35.5)) * (concentration - 35.5) + 101;
        category = "unhealthy";
        advice = "Mauvaise qualité. Évitez les activités extérieures.";
    }

    const result = document.getElementById("aqiResult");
    result.innerText = "AQI : " + Math.round(aqi);
    result.className = "aqi-display " + category;

    document.getElementById("healthAdvice").innerText = advice;
}

// ================== GRAPHIQUE ==================

const ctx = document.getElementById('pollutionChart').getContext('2d');

new Chart(ctx, {
    type: 'line',
    data: {
        labels: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],
        datasets: [{
            label: "PM2.5 (µg/m³)",
            data: [12, 19, 8, 15, 22, 30, 18],
            borderColor: "#1e88e5",
            fill: false,
            tension: 0.3
        }]
    },
    options: {
        responsive: true
    }
});

// ================== CARTE ==================

const map = L.map('map').setView([48.8566, 2.3522], 6);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

function addCity(lat, lon, city, aqi) {
    let color = aqi <= 50 ? "green" : aqi <= 100 ? "orange" : "red";

    const marker = L.circleMarker([lat, lon], {
        color: color,
        radius: 10
    }).addTo(map);

    marker.bindPopup("<b>" + city + "</b><br>AQI: " + aqi);
}

addCity(48.8566, 2.3522, "Paris", 70);
addCity(45.7640, 4.8357, "Lyon", 45);
addCity(43.2965, 5.3698, "Marseille", 110);
const info = document.getElementById('info');
const arrow = document.getElementById('arrow');

// Координаты Мекки (широта, долгота)
const meccaLat = 21.4225;
const meccaLon = 39.8262;

// Функция вычисления азимута от (lat1, lon1) до (lat2, lon2)
function calculateBearing(lat1, lon1, lat2, lon2) {
  const toRad = deg => deg * Math.PI / 180;
  const toDeg = rad => rad * 180 / Math.PI;

  const φ1 = toRad(lat1);
  const φ2 = toRad(lat2);
  const Δλ = toRad(lon2 - lon1);

  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x = Math.cos(φ1)*Math.sin(φ2) -
            Math.sin(φ1)*Math.cos(φ2)*Math.cos(Δλ);
  let θ = Math.atan2(y, x);
  θ = toDeg(θ);
  return (θ + 360) % 360; // Нормализуем в 0-360
}

// Запрос геолокации по IP через ip-api.com
function getLocationByIP() {
  fetch('https://ip-api.com/json/')
    .then(response => response.json())
    .then(data => {
      if(data.status === 'success') {
        const userLat = data.lat;
        const userLon = data.lon;

        info.textContent = `Ваше местоположение: ${userLat.toFixed(4)}, ${userLon.toFixed(4)}`;

        const bearing = calculateBearing(userLat, userLon, meccaLat, meccaLon);
        arrow.style.transform = `translateX(-50%) rotate(${bearing}deg)`;
      } else {
        info.textContent = 'Не удалось определить местоположение по IP';
      }
    })
    .catch(() => {
      info.textContent = 'Ошибка при запросе местоположения';
    });
}

getLocationByIP();

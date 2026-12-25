// ==========================================
// NH-44 JOURNEY EXPLORER - REFACTORED
// ==========================================

const nh44Data = [
  { state: "Jammu and Kashmir (UT)", photo: "Photo: Kashmir valley, Jammu & Kashmir", capital: "Srinagar (summer) / Jammu (winter)", routeCity: "Srinagar → Jammu", image: "images/JammuandKashmir.jpg", specialties: "Handicrafts, Saffron, Apples", description: "Northern start of NH-44 at Srinagar, through the Kashmir valley and Jammu." },
  { state: "Himachal Pradesh", photo: "Photo: Snow in the Himalayas, Himachal Pradesh", capital: "Shimla", routeCity: "— (only ~11 km, near Chakki River)", image: "images/HimachalPradesh.jpg", specialties: "Hill Stations, Hydropower", description: "NH-44 only clips Himachal Pradesh for about 11 km near Pathankot; no major city on this stretch." },
  { state: "Punjab", photo: "Photo: Golden Temple, Amritsar (state landmark; NH-44 passes via Ludhiana)", capital: "Chandigarh (shared with Haryana)", routeCity: "Pathankot → Jalandhar → Ludhiana", image: "images/Punjab.jpg", specialties: "Agriculture, Golden Temple", description: "Granary of India; NH-44 crosses Punjab through Pathankot, Jalandhar and Ludhiana." },
  { state: "Haryana", photo: "Photo: Morni Hills, Haryana, near Ambala (Wikimedia Commons, Manojkhurana, CC BY-SA 3.0)", capital: "Chandigarh (shared with Punjab)", routeCity: "Ambala → Karnal → Panipat", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Morni_Hills_and_Tikkar_Taal%2C_Haryana%2C_India_-_4.jpeg/1280px-Morni_Hills_and_Tikkar_Taal%2C_Haryana%2C_India_-_4.jpeg", specialties: "Manufacturing, Automobiles", description: "Industrial state; NH-44 passes Ambala, Karnal and Panipat, and again Faridabad–Palwal south of Delhi." },
  { state: "Delhi (NCT)", photo: "Photo: Red Fort, Delhi", capital: "New Delhi", routeCity: "Delhi", image: "images/NewDelhi.jpg", specialties: "Administration, History", description: "Capital of India; NH-44 crosses Delhi for about 15 km." },
  { state: "Uttar Pradesh", photo: "Photo: Taj Mahal, Agra — on NH-44", capital: "Lucknow", routeCity: "Mathura → Agra, and Jhansi → Lalitpur", image: "images/Uttarpradesh.jpg", specialties: "Taj Mahal, Temples", description: "NH-44 enters UP at Mathura–Agra, and again at Jhansi–Lalitpur further south." },
  { state: "Rajasthan", photo: "Photo: Neemrana Fort Palace, Rajasthan (state landmark; NH-44 crosses at Dholpur)", capital: "Jaipur", routeCity: "Dholpur (only ~28 km)", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/The_Neemrana_Fort_Palace%2CRajasthan.jpg/1280px-The_Neemrana_Fort_Palace%2CRajasthan.jpg", specialties: "Forts, Palaces, Tourism", description: "NH-44 crosses Rajasthan only briefly, through Dholpur between Agra and Gwalior." },
  { state: "Madhya Pradesh", photo: "Photo: Upper Lake, Bhopal (state landmark; NH-44 passes via Gwalior–Sagar)", capital: "Bhopal", routeCity: "Gwalior → Sagar → Seoni", image: "images/MadhyaPradesh.jpg", specialties: "Wildlife, Minerals", description: "Long central stretch through Gwalior, Sagar, Narsinghpur, Lakhnadon and Seoni." },
  { state: "Maharashtra", photo: "Photo: Gateway of India, Mumbai (state landmark; NH-44 passes via Nagpur)", capital: "Mumbai", routeCity: "Nagpur", image: "images/Maharastra.jpg", specialties: "Finance, Bollywood", description: "NH-44 passes through Nagpur in eastern Maharashtra (Mumbai is not on NH-44)." },
  { state: "Telangana", photo: "Photo: Charminar, Hyderabad — on NH-44", capital: "Hyderabad", routeCity: "Adilabad → Nizamabad → Hyderabad", image: "images/Telangana.jpg", specialties: "IT, Pharma", description: "Major tech ecosystem; NH-44 runs Adilabad–Nizamabad–Hyderabad and south towards Kurnool." },
  { state: "Andhra Pradesh", photo: "Photo: Konda Reddy Buruju, Kurnool — on NH-44", capital: "Amaravati", routeCity: "Kurnool → Anantapur", image: "images/AndhraPradesh.jpg", specialties: "Temples, Agriculture", description: "NH-44 crosses Andhra Pradesh through Kurnool and Anantapur in the Rayalaseema region." },
  { state: "Karnataka", photo: "Photo: Vidhana Soudha, Bengaluru — on NH-44", capital: "Bengaluru", routeCity: "Bengaluru", image: "images/Karnataka.jpg", specialties: "IT, Aerospace", description: "India's Silicon Valley; NH-44 passes through Bengaluru towards Hosur." },
  { state: "Tamil Nadu", photo: "Photo: Vivekananda Rock & Thiruvalluvar Statue, Kanyakumari — NH-44 endpoint", capital: "Chennai", routeCity: "Hosur → Salem → Madurai → Kanyakumari", image: "images/Tamilnadu.jpg", specialties: "Automobiles, Temples", description: "Final stretch: Hosur, Krishnagiri, Dharmapuri, Salem, Karur, Dindigul, Madurai and Tirunelveli, ending at Kanyakumari." }
];

const timelineStops = [
  "Srinagar", "Jammu", "Delhi", "Agra", "Gwalior",
  "Nagpur", "Hyderabad", "Bengaluru", "Madurai", "Kanyakumari"
];

document.addEventListener("DOMContentLoaded", () => {
  populateTable();
  setupSearch();
  setupScroll();
  buildTimeline();
  buildRestStops();
  initMap();
});

// ---------------- TABLE ----------------
function populateTable() {
  const tbody = document.querySelector("#statesTable tbody");
  tbody.innerHTML = "";

  nh44Data.forEach((s, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td><strong>${s.state}</strong></td>
      <td>${s.capital}</td>
      <td>${s.routeCity}</td>
      <td>${s.specialties}</td>
      <td>${s.description}</td>
    `;
    row.addEventListener("click", () => openModal(s));
    tbody.appendChild(row);
  });
}

// ---------------- MODAL ----------------
function openModal(state) {
  document.getElementById("modalTitle").innerText = state.state;
  document.getElementById("modalBody").innerHTML = `
    <img src="${state.image}" class="state-image" alt="${state.state}" />
    <p class="photo-caption">📸 ${state.photo}</p>
    <p><strong>Capital:</strong> ${state.capital}</p>
    <p><strong>On NH-44:</strong> ${state.routeCity}</p>
    <p><strong>Specialties:</strong> ${state.specialties}</p>
    <p>${state.description}</p>
  `;
  document.getElementById("stateModal").style.display = "block";
}

document.querySelector(".close").onclick = () =>
  (document.getElementById("stateModal").style.display = "none");

// ---------------- SEARCH ----------------
function setupSearch() {
  document.getElementById("searchInput").addEventListener("keyup", e => {
    const val = e.target.value.toLowerCase();
    document.querySelectorAll("#statesTable tbody tr").forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(val) ? "" : "none";
    });
  });
}

// ---------------- SCROLL ----------------
function setupScroll() {
  const btn = document.getElementById("scrollToTop");
  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 300);
  });
  btn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------------- TIMELINE ----------------
function buildTimeline() {
  const container = document.getElementById("timelineContainer");
  container.innerHTML = timelineStops.map(stop => `
    <div class="timeline-item">
      <div class="timeline-marker"></div>
      <div class="timeline-content"><strong>${stop}</strong></div>
    </div>
  `).join("");
}

// ---------------- REST STOPS ----------------
function buildRestStops() {
  const container = document.getElementById("restStopsContainer");
  container.className = "rest-stops-grid";
  container.innerHTML = timelineStops.map(city => `
    <div class="rest-stop-card">
      <h4>${city}</h4>
      <p>Fuel • Food • Lodging</p>
    </div>
  `).join("");
}

// ---------------- MAP ----------------
// Major waypoints along NH-44, north to south. `major` stops get a
// labelled pin; the rest are small dots so the route hugs the real
// corridor instead of cutting straight lines across the map.
const routeStops = [
  { city: "Srinagar",    lat: 34.0837, lng: 74.7973, major: true,  icon: "🏔️", note: "Northern start of NH-44" },
  { city: "Jammu",       lat: 32.7266, lng: 74.8570 },
  { city: "Pathankot",   lat: 32.2643, lng: 75.6421 },
  { city: "Jalandhar",   lat: 31.3260, lng: 75.5762 },
  { city: "Ludhiana",    lat: 30.9010, lng: 75.8573 },
  { city: "Ambala",      lat: 30.3782, lng: 76.7767 },
  { city: "Karnal",      lat: 29.6857, lng: 76.9905 },
  { city: "Panipat",     lat: 29.3909, lng: 76.9635 },
  { city: "Delhi",       lat: 28.6139, lng: 77.2090, major: true,  icon: "🏛️", note: "Capital of India" },
  { city: "Mathura",     lat: 27.4924, lng: 77.6737 },
  { city: "Agra",        lat: 27.1767, lng: 78.0081, major: true,  icon: "🕌", note: "Home of the Taj Mahal" },
  { city: "Dholpur",     lat: 26.7025, lng: 77.8936 },
  { city: "Gwalior",     lat: 26.2183, lng: 78.1828 },
  { city: "Jhansi",      lat: 25.4484, lng: 78.5685 },
  { city: "Sagar",       lat: 23.8388, lng: 78.7378 },
  { city: "Seoni",       lat: 22.0924, lng: 79.5450 },
  { city: "Nagpur",      lat: 21.1458, lng: 79.0882, major: true,  icon: "🍊", note: "Orange City, centre of India" },
  { city: "Adilabad",    lat: 19.6641, lng: 78.5320 },
  { city: "Nizamabad",   lat: 18.6725, lng: 78.0941 },
  { city: "Hyderabad",   lat: 17.3850, lng: 78.4867, major: true,  icon: "💻", note: "Tech hub of Telangana" },
  { city: "Kurnool",     lat: 15.8281, lng: 78.0373 },
  { city: "Anantapur",   lat: 14.6819, lng: 77.6006 },
  { city: "Bengaluru",   lat: 12.9716, lng: 77.5946, major: true,  icon: "🚀", note: "India's Silicon Valley" },
  { city: "Hosur",       lat: 12.7409, lng: 77.8253 },
  { city: "Krishnagiri", lat: 12.5186, lng: 78.2137 },
  { city: "Dharmapuri",  lat: 12.1277, lng: 78.1579 },
  { city: "Salem",       lat: 11.6643, lng: 78.1460 },
  { city: "Madurai",     lat: 9.9252,  lng: 78.1198, major: true,  icon: "🛕", note: "Temple city of Tamil Nadu" },
  { city: "Tirunelveli", lat: 8.7139,  lng: 77.7567 },
  { city: "Kanyakumari", lat: 8.0883,  lng: 77.5385, major: true,  icon: "🌊", note: "Southern tip of India" }
];

function initMap() {
  const route = routeStops.map(s => [s.lat, s.lng]);

  const map = L.map("map", {
    zoomControl: false,
    scrollWheelZoom: false,
    doubleClickZoom: true,
    maxBounds: [[5, 66], [38, 100]],
    maxBoundsViscosity: 0.9
  });
  map.fitBounds(route, { padding: [30, 30] });
  L.control.zoom({ position: "topright" }).addTo(map);
  L.control.scale({ imperial: false, position: "bottomright" }).addTo(map);

  // ---- Basemaps: streets / satellite / terrain / dark ----
  const streets = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors", maxZoom: 18
  });
  const satellite = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    { attribution: "Tiles © Esri — Source: Esri, Maxar, Earthstar Geographics", maxZoom: 18 }
  );
  const terrain = L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors, SRTM | © OpenTopoMap (CC-BY-SA)", maxZoom: 15
  });
  const dark = L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
    attribution: "© OpenStreetMap contributors © CARTO", maxZoom: 18
  });
  streets.addTo(map);
  L.control.layers(
    { "🛣️ Streets": streets, "🛰️ Satellite": satellite, "⛰️ Terrain": terrain, "🌙 Dark": dark },
    null,
    { position: "topright", collapsed: true }
  ).addTo(map);

  // ---- Glowing animated route: halo + solid line + moving dashes ----
  L.polyline(route, { color: "#ff7a18", weight: 13, opacity: 0.25, lineCap: "round" }).addTo(map);
  L.polyline(route, { color: "#e8590c", weight: 5, opacity: 0.95, lineCap: "round" }).addTo(map);
  L.polyline(route, {
    color: "#ffffff", weight: 2, opacity: 0.9,
    dashArray: "2 14", lineCap: "round", className: "route-flow"
  }).addTo(map);

  // ---- Stop markers ----
  routeStops.forEach(stop => {
    if (stop.major) {
      const pin = L.divIcon({
        className: "city-pin-wrap",
        html: `<div class="city-pin"><span>${stop.icon}</span></div><div class="city-pin-label">${stop.city}</div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17]
      });
      L.marker([stop.lat, stop.lng], { icon: pin })
        .addTo(map)
        .bindPopup(`<div class="map-popup"><strong>${stop.icon} ${stop.city}</strong><br>${stop.note}</div>`);
    } else {
      L.circleMarker([stop.lat, stop.lng], {
        radius: 4.5, color: "#fff", weight: 2, fillColor: "#e8590c", fillOpacity: 1
      })
        .addTo(map)
        .bindTooltip(stop.city, { direction: "top", offset: [0, -6], className: "stop-tooltip" });
    }
  });

  // ---- Legend ----
  const legend = L.control({ position: "bottomleft" });
  legend.onAdd = () => {
    const div = L.DomUtil.create("div", "map-legend");
    div.innerHTML =
      "<strong>NH-44</strong> · 4,112 km<br>" +
      "🏔️ Srinagar → 🌊 Kanyakumari<br>" +
      "<span class='legend-line'></span> Highway route<br>" +
      "● Major stop &nbsp;·&nbsp; ○ Passing city";
    return div;
  };
  legend.addTo(map);

  // ---- Click-to-activate overlay ----
  const overlay = document.getElementById("mapOverlay");
  const activate = () => {
    overlay.classList.add("hidden");
    map.scrollWheelZoom.enable();
    map.dragging.enable();
    map.touchZoom.enable();
  };
  overlay.addEventListener("click", activate);
  map.on("mouseout", () => {
    if (journey.playing) return;
    map.scrollWheelZoom.disable();
    overlay.classList.remove("hidden");
  });

  // ---- Animated journey: a car drives the whole route ----
  const journey = { playing: false, marker: null, frame: null };
  const playBtn = document.getElementById("playJourney");
  const progressBox = document.getElementById("journeyProgress");
  const progressFill = document.getElementById("journeyProgressFill");
  const progressText = document.getElementById("journeyProgressText");

  // Pre-compute segment lengths so the car moves at constant speed.
  const points = route.map(([lat, lng]) => L.latLng(lat, lng));
  const segments = [];
  let totalLength = 0;
  for (let i = 1; i < points.length; i++) {
    const len = points[i - 1].distanceTo(points[i]);
    segments.push({ from: points[i - 1], to: points[i], start: totalLength, len });
    totalLength += len;
  }
  const positionAt = fraction => {
    const target = fraction * totalLength;
    const seg = segments.find(s => target <= s.start + s.len) || segments[segments.length - 1];
    const t = seg.len === 0 ? 0 : (target - seg.start) / seg.len;
    return L.latLng(
      seg.from.lat + (seg.to.lat - seg.from.lat) * t,
      seg.from.lng + (seg.to.lng - seg.from.lng) * t
    );
  };
  const nearestStop = latlng =>
    routeStops.reduce((best, s) =>
      latlng.distanceTo([s.lat, s.lng]) < latlng.distanceTo([best.lat, best.lng]) ? s : best
    );

  function stopJourney(finished) {
    journey.playing = false;
    if (journey.frame) cancelAnimationFrame(journey.frame);
    playBtn.textContent = finished ? "↻ Replay the journey" : "▶ Play the journey";
    if (!finished) progressBox.hidden = true;
  }

  playBtn.addEventListener("click", () => {
    if (journey.playing) { stopJourney(false); return; }
    activate();
    journey.playing = true;
    playBtn.textContent = "⏸ Stop";
    progressBox.hidden = false;

    if (!journey.marker) {
      journey.marker = L.marker(points[0], {
        icon: L.divIcon({ className: "car-wrap", html: "<div class='car-marker'>🚗</div>", iconSize: [40, 40], iconAnchor: [20, 20] }),
        zIndexOffset: 1000
      }).addTo(map);
    }

    const duration = 16000; // 16 seconds for the full 4,112 km
    const started = performance.now();
    const step = now => {
      if (!journey.playing) return;
      const fraction = Math.min((now - started) / duration, 1);
      const pos = positionAt(fraction);
      journey.marker.setLatLng(pos);
      map.panTo(pos, { animate: true, duration: 0.25 });
      const km = Math.round(fraction * 4112);
      progressFill.style.width = `${fraction * 100}%`;
      progressText.textContent = `${km.toLocaleString("en-IN")} / 4,112 km · near ${nearestStop(pos).city}`;
      if (fraction < 1) {
        journey.frame = requestAnimationFrame(step);
      } else {
        progressText.textContent = "🏁 4,112 km · Kanyakumari — journey complete!";
        map.fitBounds(route, { padding: [30, 30] });
        stopJourney(true);
      }
    };
    journey.frame = requestAnimationFrame(step);
  });

  // ---- Fullscreen ----
  document.getElementById("fullscreenMap").addEventListener("click", () => {
    const wrapper = document.getElementById("mapWrapper");
    if (document.fullscreenElement) document.exitFullscreen();
    else if (wrapper.requestFullscreen) wrapper.requestFullscreen();
    setTimeout(() => map.invalidateSize(), 350);
  });
  document.addEventListener("fullscreenchange", () => setTimeout(() => map.invalidateSize(), 200));

  return map;
}
// ==========================================

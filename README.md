# NH-44 Journey Explorer

An interactive web experience tracing **National Highway 44** — India's
longest national highway and the backbone of the North–South Corridor —
from **Srinagar to Kanyakumari**: roughly **4,112 km**, 12 states, and
about 60 hours of driving.

![Telangana, one of the states along NH-44](images/Telangana.jpg)

## Features

- **Interactive route map** (Leaflet.js + OpenStreetMap) with the NH-44
  corridor drawn from Srinagar to Kanyakumari, click-to-activate so it
  never hijacks page scrolling
- **States & capitals table** covering all 12 states/UTs on the route,
  each with its specialties and a short description
- **Live search** to filter states instantly
- **State detail modal** — click any row for a photo and highlights
- **Journey timeline** of major milestones: Srinagar → Chandigarh →
  Delhi → Gwalior → Nagpur → Hyderabad → Bengaluru → Kanyakumari
- **Toll & travel cost estimate** for the full corridor
  (approximately ₹3,000–₹4,000 for a car)
- **Major rest stops & cities** along the way

## The route

Jammu & Kashmir · Himachal Pradesh · Punjab · Haryana · Delhi ·
Uttar Pradesh · Madhya Pradesh · Maharashtra · Telangana ·
Andhra Pradesh · Karnataka · Tamil Nadu

## Tech stack

- HTML5, CSS3, vanilla JavaScript (no build step, no framework)
- [Leaflet.js](https://leafletjs.com/) for the map,
  [OpenStreetMap](https://www.openstreetmap.org/) tiles
- Deployable as-is on GitHub Pages

## Run it locally

```bash
git clone https://github.com/mdabdulbasheed/NH44.git
cd NH44
python -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly in a browser also works; a local server
is only recommended so the map tiles and images load consistently.

## Project structure

```
NH44/
├── index.html    # page structure and content sections
├── style.css     # styling and responsive layout
├── script.js     # state data, search, modal, timeline, Leaflet map
└── images/       # one photo per state along the route
```

## Notes

Distances, timings and toll figures are approximate and meant for
exploration and planning, not navigation. Please check current road
and toll conditions before travelling.

## Author

**Md Abdul Basheed** — MCA student, Hyderabad, India.
More projects: [github.com/mdabdulbasheed](https://github.com/mdabdulbasheed)

## Licence

Apache License 2.0 — see [LICENSE](LICENSE).

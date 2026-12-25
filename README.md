<div align="center">

# 🛣️ NH-44 Journey Explorer

### One road. 13 states & UTs. Srinagar to Kanyakumari.

An interactive journey along **National Highway 44** — India's longest
national highway and the backbone of the North–South Corridor.

[![Live Demo](https://img.shields.io/badge/▶_Live_Demo-Visit_Site-ff7a18?style=for-the-badge)](https://mdabdulbasheed.github.io/NH44/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#-tech-stack)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#-tech-stack)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#-tech-stack)
[![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white)](#-tech-stack)
[![License](https://img.shields.io/badge/License-Apache_2.0-blue?style=for-the-badge)](LICENSE)

![Telangana, one of the states along NH-44](images/Telangana.jpg)

| 🛣️ Distance | 🗺️ States & UTs | ⏱️ Driving Time | 💰 Est. Toll |
|:---:|:---:|:---:|:---:|
| **4,112 km** | **13** | **~60 hours** | **~₹6,000 (FASTag)** |

**Srinagar → Delhi → Nagpur → Hyderabad → Bengaluru → Kanyakumari**

</div>

---

## ✨ Features

- 🗺️ **Interactive route map** — glowing animated route through 30
  waypoints from Srinagar to Kanyakumari, labelled emoji pins for major
  stops, popups, legend, and click-to-activate scrolling protection
- 🛰️ **Four map styles** — Streets, Satellite, Terrain, and Dark,
  switchable from the layers control
- 🚗 **Play the journey** — an animated car drives the full 4,112 km
  route with a live progress bar and nearest-city readout, plus a
  fullscreen map mode
- 🏙️ **States & capitals explorer** — all 13 states/UTs with capitals, the cities NH-44 actually passes through, and specialties
  and descriptions, in a searchable table
- 🔍 **Live search** — filter states and capitals as you type
- 🖼️ **State detail cards** — click any state for its photo and highlights
- 🧭 **Journey timeline** — the major milestones from north to south
- 💰 **Toll & travel estimate** — approximate full-corridor cost for a car
- 🛑 **Rest stops & cities** — where to pause along the way
- 📱 **Responsive design** — works on phone, tablet, and desktop

## 🗺️ The Route

> Jammu & Kashmir · Himachal Pradesh (~11 km) · Punjab · Haryana · Delhi ·
> Uttar Pradesh · Rajasthan (~28 km) · Madhya Pradesh · Maharashtra ·
> Telangana · Andhra Pradesh · Karnataka · Tamil Nadu

<div align="center">

| Jammu & Kashmir | Delhi | Karnataka | Tamil Nadu |
|:---:|:---:|:---:|:---:|
| ![Jammu and Kashmir](images/JammuandKashmir.jpg) | ![New Delhi](images/NewDelhi.jpg) | ![Karnataka](images/Karnataka.jpg) | ![Tamil Nadu](images/Tamilnadu.jpg) |

</div>

## 🚀 Quick Start

**Just visit the live site:** 👉 **[mdabdulbasheed.github.io/NH44](https://mdabdulbasheed.github.io/NH44/)**

Or run it locally — no build step, no framework:

```bash
git clone https://github.com/mdabdulbasheed/NH44.git
cd NH44
python -m http.server 8000
# open http://localhost:8000
```

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 — gradients, glassmorphism hero, responsive grid |
| Logic | Vanilla JavaScript (no framework) |
| Map | [Leaflet.js](https://leafletjs.com/) + [OpenStreetMap](https://www.openstreetmap.org/) |
| Hosting | GitHub Pages |

## 📁 Project Structure

```
NH44/
├── index.html    # page structure and content sections
├── style.css     # modern highway theme, hero, cards, responsive layout
├── script.js     # state data, search, modal, timeline, Leaflet map
└── images/       # one photo per state along the route
```

## 📌 Notes

Route and state list checked against the official NH-44 route
description (MoRTH Gazette, Jan 2024). The 4,112 km length is the
officially listed figure; published lengths vary by alignment.
Timings and toll figures are approximate estimates — made for
exploration and fun, not navigation. Please check current road and
toll conditions before travelling.

## 👨‍💻 Author

**Md Abdul Basheed** — MCA student, Hyderabad, India.
More projects: [github.com/mdabdulbasheed](https://github.com/mdabdulbasheed)

Photo note: the Haryana photo (Morni Hills) is from Wikimedia
Commons by Manojkhurana, CC BY-SA 3.0. Other state photos are
landmarks of each state; captions on the site say which are on
NH-44 itself and which are state landmarks off the route.

## 📄 Licence

Apache License 2.0 — see [LICENSE](LICENSE).

<div align="center">

⭐ *If you enjoyed the journey, consider giving this repo a star!* ⭐

</div>

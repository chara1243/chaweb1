/* ==========================================================================
   map.js — interactive research map (Leaflet.js + CARTO/OpenStreetMap tiles)
   Used on map.html only. All coordinates are DISTRICT/CITY-LEVEL approximations
   — no precise sampling coordinates are claimed. To add a location, copy an
   entry in LOCATIONS below and change the values (see docs/Content-Update-Guide.md).
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  var mapEl = document.getElementById("research-map");
  if (!mapEl || typeof L === "undefined") return; // Leaflet CDN failed — page still readable

  /* ---------- marker palette by research theme ---------- */
  var COLORS = {
    home:        "#171916",
    air:         "#E45B43",
    water:       "#2E86AB",
    biodiversity:"#2F6B3C",
    hazards:     "#B08419",
    climate:     "#7C5CBF",
    monitoring:  "#C2571B",
    community:   "#4E7F9E",
    international:"#686D64"
  };

  var CATEGORY_LABELS = {
    home: "Home base / institution",
    air: "Air quality & atmosphere",
    water: "Water & hydrochemistry",
    biodiversity: "Biodiversity & wildlife",
    hazards: "Hazards & geospatial mapping",
    climate: "Climate & community research",
    monitoring: "Environmental monitoring",
    community: "Community science & engagement",
    international: "International"
  };

  /* ---------- research locations (approximate district-level coordinates) ---------- */
  var LOCATIONS = [
    {
      name: "Home base — Kirtipur, Kathmandu",
      category: "home",
      coords: [27.679, 85.282],
      approx: false,
      desc: "Kirtipur, Kathmandu 44600. Central Department of Environmental Science, Tribhuvan University (M.Sc. Environmental Science, 2023–2025).",
      link: "about.html",
      linkLabel: "About & academic background"
    },
    {
      name: "Kathmandu Valley — TROPOMI NO₂ study",
      category: "air",
      coords: [27.717, 85.324],
      approx: true,
      desc: "Spatiotemporal analysis of tropospheric NO₂ over Kathmandu Valley from multi-year TROPOMI (Sentinel-5P) satellite imagery. Published as first author, Journal of Environment Sciences (2026).",
      image: "assets/images/projects/project-no2-kathmandu.svg",
      link: "projects.html#no2-kathmandu",
      linkLabel: "Open project"
    },
    {
      name: "Kathmandu Valley — PM₂.₅ sensor network & emission inventory",
      category: "air",
      coords: [27.69, 85.36],
      approx: true,
      desc: "PM₂.₅ sensor installation and QA (Building Capacity to Improve Air Quality in South Asia, 2024) and spatially structured field data collection for a city-level emission inventory (World Bank project, 2024).",
      image: "assets/images/projects/project-pm25-network.svg",
      link: "projects.html#pm25-network",
      linkLabel: "Open projects"
    },
    {
      name: "Bagmati Province — household indoor air quality",
      category: "air",
      coords: [27.75, 85.45],
      approx: true,
      desc: "Smoke-Free Homes Nepal: low-cost IoT particulate sensors and mid-volume air samplers across rural households spanning three geological settings (M.Sc. thesis + Research Assistant, Jun 2024–Oct 2025).",
      image: "assets/images/projects/project-smoke-free-homes.svg",
      link: "projects.html#smoke-free-homes",
      linkLabel: "Open project"
    },
    {
      name: "Phoksundo Lake, Dolpa (≈3,611 m)",
      category: "water",
      coords: [28.19, 82.96],
      approx: true,
      desc: "High-altitude hydrochemistry field sampling and laboratory analysis at Nepal's Higher Himalaya Ramsar site. Co-authored publication in the Journal of Institute of Science and Technology (2025).",
      image: "assets/images/projects/project-phoksundo-lake.svg",
      link: "projects.html#phoksundo-lake",
      linkLabel: "Open project"
    },
    {
      name: "Lowland Ramsar wetlands — hydrochemistry study",
      category: "water",
      coords: [28.40, 80.90],
      approx: true,
      desc: "Water quality evaluation of lowland Ramsar wetlands linked to the Sustainable Development Goals (Physics and Chemistry of the Earth, 2025). Exact wetland sites: to be confirmed — marker shows the lowland Terai region only.",
      image: "assets/images/projects/project-ramsar-wetlands.svg",
      link: "publications.html#peer-reviewed",
      linkLabel: "Publication"
    },
    {
      name: "Chameliya River Basin, Darchula — otter survey",
      category: "biodiversity",
      coords: [29.80, 80.55],
      approx: true,
      desc: "20-day on-foot riverine otter (Lutra spp.) occupancy survey with camera trapping and spraint surveys; community conservation awareness. Technical report delivered to CRDC Darchula (Nov 2025).",
      image: "assets/images/projects/project-otter-chameliya.svg",
      link: "projects.html#otter-chameliya",
      linkLabel: "Open project"
    },
    {
      name: "Bajhang & Bajura districts — landslide mapping",
      category: "hazards",
      coords: [29.55, 81.35],
      approx: true,
      desc: "Field mapping of landslides across two Far-Western districts, contributing to hazard inventory development and spatial documentation of slope failures (2024).",
      image: "assets/images/projects/project-landslide-bajhang.svg",
      link: "projects.html#landslide-bajhang",
      linkLabel: "Open project"
    },
    {
      name: "Melamchi & Helambu, Sindhupalchok — loss & damage research",
      category: "climate",
      coords: [27.86, 85.58],
      approx: true,
      desc: "Household surveys after the 2021 Melamchi flood (KoboCollect questionnaires, technical reporting, 2023) and climate loss-and-damage research with CRR Labs (May 2023).",
      image: "assets/images/projects/project-melamchi-loss-damage.svg",
      link: "projects.html#melamchi",
      linkLabel: "Open project"
    },
    {
      name: "Mechinagar, Jhapa — climate perception study",
      category: "climate",
      coords: [26.66, 88.10],
      approx: false,
      desc: "Study of secondary-level students' perceptions of climate change; published in Perspectives on Higher Education (2025). Home district during secondary science teaching (2021–2023).",
      image: "assets/images/projects/project-iaps-ilam.svg",
      link: "publications.html#peer-reviewed",
      linkLabel: "Publication"
    },
    {
      name: "Irautar Community Forest, Ilam — invasive plant survey",
      category: "biodiversity",
      coords: [26.90, 87.93],
      approx: true,
      desc: "Vegetation field survey and species classification of invasive alien plant species in community forest (B.Sc. thesis research, 2016–2020; field survey Mar 2018).",
      image: "assets/images/projects/project-iaps-ilam.svg",
      link: "projects.html#iaps-ilam",
      linkLabel: "Open project"
    },
    {
      name: "Shyam Khola, Bhojpur — hydropower environmental monitoring",
      category: "monitoring",
      coords: [27.17, 87.05],
      approx: true,
      desc: "Baseline environmental monitoring for a hydropower transmission-line corridor: site inspections and compliance documentation (Environmental Monitoring Officer, Jan 2026).",
      image: "assets/images/projects/project-hydropower-bhojpur.svg",
      link: "projects.html#hydropower-bhojpur",
      linkLabel: "Open project"
    },
    {
      name: "Rasuwa district — community science campaigns",
      category: "community",
      coords: [28.10, 85.30],
      approx: true,
      desc: "School- and community-level air pollution & climate awareness interventions (Community Science Educator, 2024–2025).",
      link: "about.html#community",
      linkLabel: "Community engagement"
    },
    {
      name: "Kanpur, India — air-quality survey internship",
      category: "international",
      coords: [26.4499, 80.3329],
      approx: true,
      desc: "Survey Engineer (Internship) with AirShed Planning Professionals Pvt. Ltd. — survey fieldwork, data collection and technical reporting for air-quality management projects (Apr–Jun 2026).",
      image: "assets/images/projects/project-airshed-kanpur.svg",
      link: "projects.html#airshed-kanpur",
      linkLabel: "Open project"
    },
    {
      name: "Tokyo & Hakuba, Japan — JENESYS SAARC delegate",
      category: "international",
      coords: [35.6895, 139.6917],
      approx: true,
      desc: "International Delegate, Government of Nepal / Japan–SAARC Exchange (2025): earthquake-resilience infrastructure, early-warning systems and environmental sustainability field observations.",
      link: "about.html#experience",
      linkLabel: "Experience"
    }
  ];

  /* ---------- map setup ---------- */
  var nepalBounds = L.latLngBounds([26.2, 79.8], [30.8, 88.4]);
  var map = L.map("research-map", {
    scrollWheelZoom: false, // avoids hijacking page scroll; enabled on focus/click
    tap: true
  });
  map.fitBounds(nepalBounds, { padding: [18, 18] });

  L.control.scale({ imperial: false }).addTo(map);
  if (map.scrollWheelZoom && !map.scrollWheelZoom.enabled()) {
    map.on("click focus", function () { map.scrollWheelZoom.enable(); });
    map.on("mouseout blur", function () { map.scrollWheelZoom.disable(); });
  }

  /* ---------- basemap: standard OpenStreetMap tiles (free, no API key) ----------
     CARTO light/dark tiles previously required a key, so the site uses OSM for
     every theme; dark mode dims the tiles via a CSS filter in style.css. */
  var osmTiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
  });
  osmTiles.addTo(map);

  /* ---------- markers grouped by category ---------- */
  var groups = {};
  Object.keys(CATEGORY_LABELS).forEach(function (k) { groups[k] = L.layerGroup(); });

  function dotIcon(color) {
    return L.divIcon({
      className: "",
      html: '<span style="display:block;width:18px;height:18px;border-radius:50%;background:' + color +
            ';border:3px solid #FFFDF8;box-shadow:0 1px 5px rgba(0,0,0,.4);"></span>',
      iconSize: [18, 18],
      iconAnchor: [9, 9],
      popupAnchor: [0, -10]
    });
  }

  LOCATIONS.forEach(function (loc) {
    var approxTag = loc.approx
      ? '<div style="font-size:.72rem;color:#686D64;margin:.15rem 0 .35rem;">📍 Approximate district-level location</div>'
      : '<div style="font-size:.72rem;color:#686D64;margin:.15rem 0 .35rem;">📍 City / district location</div>';

    var html =
      '<div class="map-popup">' +
        '<span class="cat">' + (CATEGORY_LABELS[loc.category] || loc.category) + "</span>" +
        "<h4>" + loc.name + "</h4>" + approxTag +
        "<div>" + loc.desc + "</div>" +
        (loc.image ? '<img src="' + loc.image + '" alt="Illustrative placeholder image for ' + loc.name + '" style="border:1px solid #ddd;">' : "") +
        (loc.link ? '<a href="' + loc.link + '">' + (loc.linkLabel || "Read more") + " →</a>" : "") +
      "</div>";

    L.marker(loc.coords, { icon: dotIcon(COLORS[loc.category] || "#686D64"), title: loc.name })
      .bindPopup(html, { maxWidth: 290, minWidth: 240 })
      .addTo(groups[loc.category]);
  });

  // overlay control (categories toggleable)
  var overlays = {};
  Object.keys(groups).forEach(function (k) { overlays[CATEGORY_LABELS[k]] = groups[k]; });
  L.control.layers(null, overlays, { collapsed: window.innerWidth < 768, title: "Research themes" }).addTo(map);
  Object.keys(groups).forEach(function (k) { groups[k].addTo(map); });

  /* ---------- reset view button ---------- */
  var resetCtl = L.control({ position: "topright" });
  resetCtl.onAdd = function () {
    var div = L.DomUtil.create("button", "map-reset-btn");
    div.innerHTML = "Reset view";
    div.style.cssText = "margin-top:10px;padding:6px 12px;border-radius:8px;border:1px solid rgba(0,0,0,.25);" +
      "background:#FFFDF8;color:#171916;font:600 13px 'DM Sans',sans-serif;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.25);";
    div.type = "button";
    div.addEventListener("click", function () { map.fitBounds(nepalBounds, { padding: [18, 18] }); });
    L.DomEvent.disableClickPropagation(div);
    return div;
  };
  resetCtl.addTo(map);
});

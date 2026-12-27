# World Flight Routes 199 — Global Aviation Hubs Dataset & Great-Circle Utility

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25676942.svg)](https://doi.org/10.5281/zenodo.25676942) [![Hugging Face Dataset](https://img.shields.io/badge/Hugging%20Face-Dataset-yellow)](https://huggingface.co/datasets/hongcsd/world-flight-routes-199)

A clean, curated **CC BY 4.0** dataset of **199 major global aviation hub cities** (city name, 3-letter IATA airport code, country, geographic region, and WGS-84 decimal latitude/longitude) paired with a **zero-dependency ES module** for great-circle distance and spherical arc interpolation.

Built and maintained by the team behind [AnimCut 3D Map Animation Maker](https://animcut.com/3d-map-animation-maker) — a free online studio for animated 3D globe flight routes, [bar chart races](https://animcut.com/bar-chart-race-maker), and explainer videos ([English](https://animcut.com/) · [日本語](https://animcut.com/ja) · [한국어](https://animcut.com/ko)).

## Regional Coverage (199 Cities)

| Region | Cities | Example Hubs (IATA) |
| :--- | ---: | :--- |
| Asia | 64 | Tokyo (`NRT`), Seoul (`ICN`), Singapore (`SIN`), Shanghai (`PVG`), Bangkok (`BKK`), Mumbai (`BOM`) |
| Americas | 50 | New York (`JFK`), Los Angeles (`LAX`), Toronto (`YYZ`), Mexico City (`MEX`), São Paulo (`GRU`) |
| Europe | 47 | London (`LHR`), Paris (`CDG`), Frankfurt (`FRA`), Amsterdam (`AMS`), Istanbul (`IST`), Zurich (`ZRH`) |
| Middle East & Africa | 26 | Dubai (`DXB`), Doha (`DOH`), Riyadh (`RUH`), Cairo (`CAI`), Johannesburg (`JNB`), Cape Town (`CPT`) |
| Oceania | 12 | Sydney (`SYD`), Melbourne (`MEL`), Auckland (`AKL`), Brisbane (`BNE`), Queenstown (`ZQN`) |
| **Total** | **199** | **199 unique IATA primary hub codes** |

## Dataset Files (`CC BY 4.0`)

- `data/world-cities-iata-199.csv` — UTF-8 RFC-4180 CSV with 6 columns:
  `city,iata,country,region,latitude,longitude`
- `data/world-cities-iata-199.json` — Pretty-printed JSON array matching the CSV rows.

### Sample Rows

```csv
city,iata,country,region,latitude,longitude
Tokyo,NRT,Japan,Asia,35.68,139.69
Seoul,ICN,South Korea,Asia,37.57,126.98
New York,JFK,United States,Americas,40.71,-74.01
London,LHR,United Kingdom,Europe,51.51,-0.13
Dubai,DXB,UAE,Middle East & Africa,25.2,55.27
Sydney,SYD,Australia,Oceania,-33.87,151.21
```

## Zero-Dependency JavaScript / TypeScript Usage

```js
import { findCity, haversineKm, greatCirclePath, routeSummary } from './src/index.mjs';

const summary = routeSummary(['Tokyo', 'DXB', 'Paris']);
console.log(summary.legs);
// [ { from: 'NRT', to: 'DXB', km: 7935 }, { from: 'DXB', to: 'CDG', km: 5246 } ]

const arc = greatCirclePath(findCity('JFK'), findCity('PVG'), 32);
console.log(`Sampled ${arc.length} great-circle waypoints`);
```

### Python Quick Load

```python
import csv

with open("data/world-cities-iata-199.csv", encoding="utf-8") as f:
    hubs = {row["iata"]: row for row in csv.DictReader(f)}

print(hubs["NRT"], hubs["ICN"])
```

## Run Tests

```bash
node --test
```

## Visualize Any Multi-Stop Route in 3D

Want to turn a city route like `Tokyo → Dubai → Paris` or `Seoul → London → New York` into a 1080p MP4 flight map video without writing code? Try it directly in [AnimCut 3D Map Animation Maker](https://animcut.com/3d-map-animation-maker) (free 1080p MP4 export, no watermark, no sign-up).

## Methodology & Coordinate Notes

- Coordinates represent city-center WGS-84 decimal degrees rounded to 2 decimal places (sufficient for global/regional cartography and spherical arc visualization).
- Great-circle distances use mean spherical Earth radius `R = 6,371.0088 km` via the haversine formula; actual flown airway distances vary by winds and airspace corridors.
- Each city maps to one primary commercial IATA hub code for unambiguous lookup.

## License

- **Source code (`src/`, `test/`)**: MIT License
- **Dataset (`data/world-cities-iata-199.csv`, `data/world-cities-iata-199.json`)**: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) — free to reuse in commercial and research projects with attribution to `AnimCut (https://animcut.com/3d-map-animation-maker)`.

# 🌤️ WeatherPro Dashboard

A modern, responsive weather application built with React and Vite, featuring a frosted-glass (glassmorphism) UI and an intelligent global geocoding engine. 

**🌍 Live Demo:** [WeatherPro Dashboard](https://weather-pro-dashboard-using-react.vercel.app/)

---

## 🚀 Features

* **Smart Geocoding Interception:** Built custom query-cleaning logic to intercept edge-case user inputs (e.g., resolving spacing issues with state names) before they hit the API. This prevents fuzzy-search mismatches and ensures highly accurate geographical targeting.
* **Dynamic Regional Formatting:** Programmatically formats location titles based on region codes, intelligently displaying the City, State, and Country depending on the scope of the user's search.
* **Glassmorphism UI:** Custom-built CSS utilizing backdrop-filters, modern CSS variables, and flexbox/grid layouts for a premium, lightweight aesthetic.
* **Robust Error Handling:** Features comprehensive `try/catch` architecture with dedicated UI states for loading, empty searches, and dynamic error messages to guide user behavior.
* **5-Day Forecasting:** Parses complex JSON payloads from WeatherAPI to extract and format multi-day meteorological data.

## 🛠️ Tech Stack

* **Frontend:** React.js (Hooks, State Management)
* **Build Tool:** Vite
* **API:** [WeatherAPI](https://www.weatherapi.com/) (RESTful JSON integration)
* **Styling:** Vanilla CSS3 (Custom Variables, Grid, Flexbox)
* **Deployment:** Vercel

## 🧠 Technical Challenges Solved

While building this application, I encountered a common geocoding issue where third-party APIs would aggressively "fuzzy match" partial searches (e.g., matching a regional search term missing a space to a similarly named town in an entirely different country). 

To solve this, I engineered a preprocessing layer within the asynchronous `fetch` function that sanitizes inputs and strictly structures the query parameters. This ensures that a search for a specific state or province accurately bypasses local town names and queries the correct global region on the first attempt.

## 💻 Run Locally

To run this project on your local machine, execute these commands sequentially in your terminal:

```bash
git clone https://github.com/Dharani-dev22/WeatherPro-Dashboard-Using-React.git
cd WeatherPro-Dashboard-Using-React
npm install
npm run dev
```

---

## 👨‍💻 Author

**Pondharani (Dharni) Devendra**
* GitHub: [@Dharani-dev22](https://github.com/Dharani-dev22)
* LinkedIn: [Pondharani Devendra](https://www.linkedin.com/in/pondharani-devendra-a809b339b/)

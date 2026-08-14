# PROJECT 2: WEATHER DASHBOARD (MERN Student Starter Template)

Welcome to **Project 2: Weather Dashboard**, a student lab template built using the **MERN** stack (Express, Node.js, React), **OpenWeatherMap API**, and **Google Gemini AI**.

---

## 🎯 Activity Objective for Students

This repository is pre-configured with a working backend and a minimal, plain HTML frontend interface.

### Your Tasks:
1. **API Integration**:
   - Add your own `OPENWEATHER_API_KEY` and `GEMINI_API_KEY` to `backend/.env`.
2. **Design & UI**:
   - Redesign and style the React frontend UI in `frontend/src/styles/index.css` and `frontend/src/components/`.
   - Implement custom layouts, weather icons, cards, or themes!

---

## 📁 Directory Structure

```
weather-dashboard/
├── backend/
│   ├── services/
│   │   ├── weatherService.js     # OpenWeatherMap API integration (Current & Forecast)
│   │   └── aiService.js          # Google Gemini AI contextual tips generator
│   ├── middleware/
│   │   ├── validateParams.js     # Parameter validation middleware
│   │   └── errorHandler.js       # Global error handler
│   ├── routes/
│   │   └── weatherRoutes.js      # Weather & AI tip endpoints
│   ├── .env.example              # Environment variables template
│   ├── server.js                 # Express server entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── weatherApi.js     # API service functions connecting to Express backend
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Simple Search Bar & Unit Switcher
│   │   │   ├── CurrentWeather.jsx# Plain Current Weather Card
│   │   │   ├── ForecastList.jsx  # Plain 5-Day Forecast Grid
│   │   │   └── GeminiTipCard.jsx # Plain Gemini AI Tip Card
│   │   ├── styles/
│   │   │   └── index.css         # Basic Starter Stylesheet
│   │   ├── App.jsx               # Main React Dashboard State
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── package.json
└── README.md
```

---

## ⚙️ Quick Start Guide

### 1. Start Backend Server
```bash
cd backend
pnpm dev
```
> Running on `http://localhost:5000`

### 2. Start Frontend App
```bash
cd frontend
pnpm dev
```
> Running on `http://localhost:3000`

---

## 📡 Backend API Reference

- `GET /api/weather/current?city=CityName` — Returns current weather metrics.
- `GET /api/weather/forecast?city=CityName` — Returns 5-day forecast.
- `POST /api/weather/ai-tip` — Generates Gemini AI contextual recommendations.

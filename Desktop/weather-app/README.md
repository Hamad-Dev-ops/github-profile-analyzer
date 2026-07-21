# 🌤️ Weather Dashboard

A fully responsive weather dashboard built with React, Vite, and Tailwind CSS. Fetches live weather data from the OpenWeatherMap API with loading states, error handling, and search functionality.

## 🌐 Live Demo

[View Live Demo](https://weather-app-xxxxx.vercel.app) <!-- Replace with your actual Vercel URL -->

## ✨ Features

- **Live Weather Data** – Fetches current weather for multiple cities
- **Search & Add** – Add any city to your dashboard
- **Remove Cities** – Remove cities you're not interested in
- **Loading States** – Visual feedback during API calls
- **Error Handling** – Friendly error messages when something goes wrong
- **Responsive Design** – Works on mobile, tablet, and desktop
- **Dark/Light Mode** – Built-in theme toggle

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React 18, Vite, JavaScript (ES6+) |
| **Styling** | Tailwind CSS, Custom CSS |
| **API** | OpenWeatherMap API |
| **Hosting** | Vercel |
| **Version Control** | Git, GitHub |

## 📁 Project Structure

weather-app/
├── src/
│ ├── components/
│ │ ├── WeatherCard.jsx
│ │ ├── WeatherList.jsx
│ │ ├── SearchBar.jsx
│ │ ├── LoadingState.jsx
│ │ └── ErrorState.jsx
│ ├── services/
│ │ └── weatherService.js
│ ├── hooks/
│ │ └── useWeather.js
│ ├── App.jsx
│ ├── main.jsx
│ └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.js
├── package.json
└── README.md

text

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- OpenWeatherMap API key (free)

### Installation

```bash
# Clone the repository
git clone https://github.com/Hamad-Dev-ops/weather-app.git
cd weather-app

# Install dependencies
npm install

# Add your API key
# Open src/services/weatherService.js and replace 'your_api_key_here'

# Start development server
npm run dev

# Build for production
npm run build

📱 Responsive Breakpoints
Mobile: 320px – 768px (single column)

Tablet: 768px – 1024px (2 columns)

Desktop: 1024px+ (3 columns)

📝 API Used
OpenWeatherMap Current Weather: https://openweathermap.org/current

OpenWeatherMap Geocoding: https://openweathermap.org/api/geocoding-api

🎥 Video Walkthrough
A video walkthrough of the app's features, including loading states, search functionality, and error handling, is available on LinkedIn.

🙌 Acknowledgements
Built as part of my CodeAlpha Internship program.

Built with ❤️ by Hamad Khan


---

## 🚀 Push to GitHub

### Step 1: Initialize Git (if not already done)

```bash
git init
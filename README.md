# Weather App 🌤️

A simple weather app I built using HTML, CSS and vanilla JS. You type in a city name, hit the button, and it pulls live weather data from the OpenWeatherMap API — temperature, description, humidity, wind speed and "feels like" temp.

## Preview

Glassmorphism style UI with a blue gradient background. Enter a city, click "Get Weather", and the info card shows up with the icon + all the details.

## Features

- Search weather by city name
- Shows temperature, weather description and icon
- Extra info section for feels like / humidity / wind speed
- Error message if the city isn't found or something goes wrong
- Clean glass-effect UI (backdrop blur, rounded corners, gradient button)

## Tech Used

- HTML5
- CSS3 (flexbox, backdrop-filter for the glass effect)
- JavaScript (fetch API, async/await, DOM manipulation)
- [OpenWeatherMap API](https://openweathermap.org/api)

## How to run it

1. Clone or download this repo
2. Open `index.html` in your browser — that's it, no build step needed
3. Type a city name and click "Get Weather"

## Notes

- You'll need your own OpenWeatherMap API key if you want to keep using this long term (mine is just hardcoded in `script.js` for now, should probably move it somewhere safer eventually)
- Temperature is in Celsius (metric units)
- Still figuring out better error handling for empty/invalid inputs, works fine for normal cases though

## Folder structure

```
├── index.html
├── style.css
├── script.js
└── blue-light-leak-gradient-background-lightleak-overlay-free-video.jpg
```

## To-do

- [ ] Add loading spinner while fetching data
- [ ] Add "search by current location" using geolocation
- [ ] Move API key out of the JS file
- [ ] Maybe add a 5-day forecast

---
Made this as a practice project to get better with API calls and DOM stuff.

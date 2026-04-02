**COUNTRY WEATHER APP**

# Description

This is an Angular application that displays a list of countries and allows users to view detailed information along with real-time weather data of the selected country's capital city.

# Features

View all countries  
Search countries by name  
View country details (flag, region, capital, population, currency)  
View real-time weather of capital city  
Add/Remove countries to Favorites (stored using localStorage)

# Technologies Used

Angular
HTML
CSS
TypeScript
REST APIs

# Installation & Run

Install dependencies -> npm install
Run the application -> ng serve
Open in browser -> http://localhost:4200

# Project Structure

country-list → Displays all countries and search
country-detail → Shows country details and weather
services → Handles API calls
app.routes.ts → Routing configuration

# APIs Used

Rest Countries API (for country data)
OpenWeatherMap API (for weather data)

# Bonus Features

Favorites feature: Users can mark/unmark countries and view them at the top

// api.js - gets data from the json file and weather api

const scootersUrl = './data/scooters.json';


const apiKey = 'dc405992dbfccfd57fbe1db4e62b06ef';
const lat = 7.3775;
const lon = 3.9470;
const weatherUrl = 'https://api.openweathermap.org/data/2.5/weather?lat=' + lat + '&lon=' + lon + '&units=metric&appid=' + apiKey;

export async function getScooters() {
  try {
    const response = await fetch(scootersUrl);
    if (!response.ok) {
      throw new Error('could not load scooters, status ' + response.status);
    }
    const json = await response.json();
    return json.scooters;
  } catch (error) {
    console.log('error loading scooters:', error);
    return [];
  }
}

export async function getWeather() {
  try {
    const response = await fetch(weatherUrl);
    if (!response.ok) {
      throw new Error('weather request failed, status ' + response.status);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error loading weather:', error);
    return null;
  }
}
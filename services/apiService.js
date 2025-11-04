import axios from 'axios';

const FAKE_STORE_API = 'https://fakestoreapi.com';
const WEATHER_API = 'https://api.openweathermap.org/data/2.5';
const WEATHER_API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY;

class ApiService {
  async getRecommendedDeals() {
    try {
      const response = await axios.get(`${FAKE_STORE_API}/products?limit=6`);
      return response.data.map(product => ({
        id: product.id,
        name: product.title,
        price: Math.floor(product.price * 10), 
        rating: product.rating.rate,
        image: product.image,
        description: product.description,
      }));
    } catch (error) {
      console.error('Error fetching deals:', error);
      throw error;
    }
  }

  async getWeatherForLocation(city) {
    try {
      const response = await axios.get(
        `${WEATHER_API}/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`
      );
      return {
        temperature: Math.round(response.data.main.temp),
        description: response.data.weather[0].description,
        icon: response.data.weather[0].icon,
        humidity: response.data.main.humidity,
        windSpeed: response.data.wind.speed,
      };
    } catch (error) {
      console.error('Error fetching weather:', error);
      throw error;
    }
  }
}

export default new ApiService();

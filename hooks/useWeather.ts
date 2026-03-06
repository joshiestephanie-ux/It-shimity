import { useState, useEffect } from 'react';

export const useWeather = () => {
  const [weather, setWeather] = useState<{ temp: number, condition: string, isFreezing: boolean } | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Minneapolis coordinates
        const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=44.9778&longitude=-93.2650&current_weather=true');
        const data = await res.json();
        const temp = data.current_weather.temperature;
        setWeather({
          temp,
          condition: 'Clear', // Simplified
          isFreezing: temp < 10 // Using the Freeze Guard threshold
        });
      } catch (err) {
        console.error("Weather fetch failed", err);
        // Fallback to mock MSP winter weather
        setWeather({ temp: -2, condition: 'Snow', isFreezing: true });
      }
    };

    fetchWeather();
    const interval = setInterval(fetchWeather, 600000); // Update every 10 mins
    return () => clearInterval(interval);
  }, []);

  return weather;
};

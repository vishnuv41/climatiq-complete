export interface Location {
  city: string; state: string; country: string; lat: number; lon: number;
}
export interface CurrentWeather {
  temp: number; humidity: number; dew: number; feels: number; uv: number;
  precip: number; pressure: number; cloud: number; wind_speed: number; wind_dir: number; wind_gust: number;
}
export interface AirQuality {
  pm25: number; aqi: number; aqi_cat: string; src: string;
}
export interface TrendPoint {
  t: string; time: string; temp: number; humidity: number; pm25: number;
  uv: number; precip: number; pressure: number; cloud: number;
}
export interface ForecastDay {
  day: string; tmax: number; tmin: number; uv: number; precip: number;
}
export interface ClimateData {
  location: Location; local_time: string; is_night: boolean;
  current: CurrentWeather; air: AirQuality; trend: TrendPoint[];
  forecast: ForecastDay[]; sun: { sunrise: string; sunset: string; };
  climate_stability_index: number;
}

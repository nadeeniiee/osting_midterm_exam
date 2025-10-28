import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiKey = 'b8e72723a2c47782d448a66d9eca2696';
  private apiUrl = 'http://api.weatherstack.com/current';

  constructor(private http: HttpClient) {}

  getWeather(city: string): Observable<any> {
    const url = `${this.apiUrl}?access_key=${this.apiKey}&query=${city}`;
    return this.http.get<any>(url).pipe(
      map((data) => {
        if (data && data.current) {
          return {
            name: data.location.name,
            temperature: data.current.temperature,
            description: data.current.weather_descriptions[0]
          };
        } else {
          throw new Error('Invalid data');
        }
      })
    );
  }
}

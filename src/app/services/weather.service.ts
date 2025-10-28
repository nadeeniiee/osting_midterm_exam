// src/app/services/weather.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiKey = 'b8e72723a2c47782d448a66d9eca2696';
  private apiUrl = 'http://api.weatherstack.com/current';

  constructor(private http: HttpClient) {}

  getWeather(city: string): Observable<any> {
    const url = `${this.apiUrl}?access_key=${this.apiKey}&query=${encodeURIComponent(city)}`;

    return this.http.get<any>(url).pipe(
      map((res) => {
        // Weatherstack returns an "error" object inside a 200 response on some failures
        if (res?.success === false && res?.error) {
          // Repackage the server-provided error
          const errMsg = res.error.info ?? res.error?.message ?? 'Unknown API error';
          console.error('Weatherstack API error (body):', res.error);
          throw new Error(errMsg);
        }

        if (!res || !res.current || !res.location) {
          console.error('Unexpected response from Weatherstack:', res);
          throw new Error('Unexpected response from weather API.');
        }

        return {
          name: res.location.name,
          country: res.location.country,
          temperature: res.current.temperature,
          description: res.current.weather_descriptions?.[0] ?? '',
          icon: res.current.weather_icons?.[0] ?? null,
          raw: res
        };
      }),
      catchError((err) => {
        // network / CORS / other errors end up here
        console.error('WeatherService error:', err);
        // If err is an Error object thrown above, err.message will be meaningful
        const message =
          err?.message ??
          (err?.error && err?.error.info) ??
          'Unable to fetch weather. Check console for details.';
        return throwError(() => new Error(message));
      })
    );
  }
}

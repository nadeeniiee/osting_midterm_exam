import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../services/weather.service';
import { CityService } from '../services/city.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  city = '';
  weather: any = null;
  errorMessage = '';

  constructor(
    private weatherService: WeatherService,
    private cityService: CityService
  ) {}

  onSubmit() {
    if (!this.city.trim()) {
      this.errorMessage = 'Please enter a city name.';
      return;
    }

    this.weatherService.getWeather(this.city).subscribe({
      next: (data) => {
        this.weather = data;
        this.errorMessage = '';
      },
      error: () => {
        this.errorMessage = 'City not found or API error.';
        this.weather = null;
      }
    });
  }

  saveCity() {
    if (this.weather) {
      this.cityService.addCity({
        name: this.weather.name,
        temperature: this.weather.temperature
      });
      alert(`${this.weather.name} has been saved!`);
    }
  }
}

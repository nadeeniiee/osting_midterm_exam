import { Injectable } from '@angular/core';

export interface SavedCity {
  name: string;
  temperature: number;
}

@Injectable({
  providedIn: 'root'
})
export class CityService {
  private savedCities: SavedCity[] = [];

  getCities(): SavedCity[] {
    return this.savedCities;
  }

  addCity(city: SavedCity): void {
    const exists = this.savedCities.find((c) => c.name === city.name);
    if (!exists) this.savedCities.push(city);
  }

  removeCity(name: string): void {
    this.savedCities = this.savedCities.filter((c) => c.name !== name);
  }
}

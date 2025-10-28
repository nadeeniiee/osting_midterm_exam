import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app/app.component';
import { HomeComponent } from './app/home/home.component';
import { SavedCitiesComponent } from './app/saved-cities/saved-cities.component';
import { appConfig } from './app/app.config';


const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'saved', component: SavedCitiesComponent },
  { path: '**', redirectTo: '' }
];

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes), provideHttpClient(), importProvidersFrom(FormsModule)]
});

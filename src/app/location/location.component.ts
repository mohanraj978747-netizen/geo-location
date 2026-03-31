import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';   // ⭐ IMPORTANT

@Component({
  selector: 'app-location',
  standalone: true,
  imports: [CommonModule],   // ⭐ FIX HERE
  templateUrl: './location.component.html'
})
export class LocationComponent {

  latitude: number | null = null;
  longitude: number | null = null;

  getLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        this.latitude = position.coords.latitude;
        this.longitude = position.coords.longitude;
      });
    } else {
      alert("Geolocation not supported");
    }
  }
}
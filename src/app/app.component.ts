import { Component } from '@angular/core';
import { LocationComponent } from './location/location.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LocationComponent],   // ⭐ IMPORT CHILD
  template: `<app-location></app-location>`
})
export class AppComponent {}
import { Component } from '@angular/core';
import { MapReadyEvent } from '@nativescript/google-maps';

@Component({
  selector: 'ns-mapas',
  standalone: false,
  templateUrl: './mapas.component.html',
})
export class MapasComponent {

  lat = 19.4326;
  lng = -99.1332;
  zoom = 12;

  onMapReady(event: any): void {
    const map = event.map;

    map.addMarker({
      position: {
        lat: this.lat,
        lng: this.lng
      },
      title: 'Mi aplicación NativeScript',
      snippet: 'Marcador de Google Maps',
    });

    console.log('Google Maps cargado correctamente');
  }
}
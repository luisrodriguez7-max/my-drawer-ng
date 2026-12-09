import { Component, OnInit } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Application } from '@nativescript/core';

@Component({
  standalone: false,
  selector: 'Settings',
  templateUrl: './settings.component.html'
})
export class SettingsComponent implements OnInit {

  nombre: string = '';

  ngOnInit(): void {
    this.nombre = ApplicationSettings.getString('nombreUsuario', 'User Name');
  }

  guardarNombre(): void {
    const nombreLimpio = this.nombre.trim();

    if (nombreLimpio.length > 0) {
      ApplicationSettings.setString('nombreUsuario', nombreLimpio);
      this.nombre = nombreLimpio;
      alert('Nombre guardado correctamente.');
    } else {
      alert('Escribe un nombre válido.');
    }
  }

  onDrawerButtonTap(): void {
    const sideDrawer = Application.getRootView() as RadSideDrawer;
    sideDrawer.showDrawer();
  }
}
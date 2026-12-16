import { Component, OnInit } from '@angular/core';
import { Application, ImageSource } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';

import { FirebaseService } from '../firebase/firebase.service';
import * as SocialShare from '@nativescript/social-share';
import * as camera from '@nativescript/camera';

@Component({
  standalone: false,
  selector: 'FuncionesNativas',
  templateUrl: './funciones-nativas.component.html'
})
export class FuncionesNativasComponent implements OnInit {

  tokenFCM = '';
  mensajeEstado = 'Conectando con Firebase...';

  fotoCapturada: any = null;
  imagenParaCompartir: ImageSource | null = null;
  mensajeCamara = '';

  constructor(private firebaseService: FirebaseService) {}

  ngOnInit(): void {
    console.log('Funciones nativas: pantalla cargada correctamente');
  }

  // Obtener token de Firebase
  async obtenerToken(): Promise<void> {
    try {
      this.tokenFCM =
        await this.firebaseService.iniciarFirebaseMessaging();

      this.mensajeEstado = 'Firebase conectado correctamente.';

    } catch (error) {
      console.log('Error al obtener token:', error);
      this.mensajeEstado = 'No se pudo conectar con Firebase.';
    }
  }

  // Compartir mensaje
  compartirTexto(): void {
    SocialShare.shareText(
      '¡Estoy utilizando mi aplicación NativeScript!'
    );
  }

  // Tomar fotografía
  async tomarFotografia(): Promise<void> {
    try {
      this.mensajeCamara = 'Abriendo cámara...';

      if (!camera.isAvailable()) {
        this.mensajeCamara = 'La cámara no está disponible.';
        return;
      }

      const permisos = await camera.requestCameraPermissions();

      if (!permisos.Success) {
        this.mensajeCamara = 'No se concedieron los permisos de cámara.';
        return;
      }

      const imagen = await camera.takePicture({
        width: 300,
        height: 300,
        keepAspectRatio: true,
        saveToGallery: false
      });

      if (imagen) {
        this.fotoCapturada = imagen;

        this.imagenParaCompartir =
          await ImageSource.fromAsset(imagen);

        this.mensajeCamara =
          'Fotografía capturada correctamente.';
      }

    } catch (error) {
      console.log('Error al tomar fotografía:', error);
      this.mensajeCamara = 'No se pudo tomar la fotografía.';
    }
  }

  // Compartir fotografía
  compartirFotografia(): void {
    if (this.imagenParaCompartir) {
      SocialShare.shareImage(this.imagenParaCompartir);
    }
  }

  // Configuración del marcador de Google Maps
  onMapReady(event: any): void {
    const mapa = event.map;

    mapa.addMarker({
      position: {
        lat: 19.4326,
        lng: -99.1332
      },
      title: 'Ciudad de México',
      snippet: 'Marcador de ejemplo'
    });
  }

  // Abrir menú lateral
  onDrawerButtonTap(): void {
    const sideDrawer = Application.getRootView() as RadSideDrawer;
    sideDrawer.showDrawer();
  }

}
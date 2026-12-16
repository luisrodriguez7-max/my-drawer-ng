import { Injectable } from '@angular/core';
import { firebase } from '@nativescript/firebase-core';
import '@nativescript/firebase-messaging';
import { Toasty } from '@triniwiz/nativescript-toasty';
import { RemoteMessage } from '@nativescript/firebase-messaging';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {

  tokenFCM: string = '';

  async iniciarFirebaseMessaging(): Promise<string> {
    try {
      const messaging = firebase().messaging();

      const token = await messaging.getToken();

      this.tokenFCM = token || '';

      console.log('TOKEN FCM:', this.tokenFCM);

      messaging.onMessage((mensaje: RemoteMessage) => {
        const titulo = mensaje.notification?.title || 'Nueva notificación';
        const cuerpo = mensaje.notification?.body || 'Has recibido un mensaje';

        new Toasty({
          text: `${titulo}: ${cuerpo}`
        }).show();
      });

      messaging.onToken((nuevoToken: string) => {
        this.tokenFCM = nuevoToken;
        console.log('TOKEN FCM actualizado:', nuevoToken);
      });

      return this.tokenFCM;

    } catch (error) {
      console.log('Error en Firebase Messaging:', error);
      throw error;
    }
  }
}
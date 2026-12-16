import {
  platformNativeScript,
  runNativeScriptAngularApp,
  registerElement
} from '@nativescript/angular';

import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh';
import { firebase } from '@nativescript/firebase-core';
import '@nativescript/firebase-messaging';

import { AppModule } from './app/app.module';

registerElement('PullToRefresh', () => PullToRefresh);

async function iniciarAplicacion() {
  await firebase().initializeApp();

  runNativeScriptAngularApp({
    appModuleBootstrap: () =>
      platformNativeScript().bootstrapModule(AppModule),
  });
}

iniciarAplicacion().catch(error => {
  console.error('Error al iniciar Firebase:', error);
});
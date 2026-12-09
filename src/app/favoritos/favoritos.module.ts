import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';

import { FavoritosComponent } from './favoritos.component';
import { FavoritosRoutingModule } from './favoritos-routing.module';

@NgModule({
  imports: [
    NativeScriptCommonModule,
    FavoritosRoutingModule
  ],
  declarations: [
    FavoritosComponent
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class FavoritosModule {}
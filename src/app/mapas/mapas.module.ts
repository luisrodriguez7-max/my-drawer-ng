import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { GoogleMapsModule } from '@nativescript/google-maps/angular';

import { MapasRoutingModule } from './mapas-routing.module';
import { MapasComponent } from './mapas.component';

@NgModule({
  imports: [
    NativeScriptCommonModule,
    GoogleMapsModule,
    MapasRoutingModule
  ],
  declarations: [
    MapasComponent
  ],
  schemas: [
    NO_ERRORS_SCHEMA
  ]
})
export class MapasModule {}
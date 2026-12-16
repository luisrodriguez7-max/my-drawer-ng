import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';

import { FuncionesNativasRoutingModule } from './funciones-nativas-routing.module';
import { FuncionesNativasComponent } from './funciones-nativas.component';

@NgModule({
  imports: [
    NativeScriptCommonModule,
    FuncionesNativasRoutingModule
  ],
  declarations: [
    FuncionesNativasComponent
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class FuncionesNativasModule {}
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'

import { ServiciosRoutingModule } from './servicios-routing.module'
import { ServiciosComponent } from './servicios.component'
import { DetalleComponent } from './detalle.component'

@NgModule({
  imports: [
    NativeScriptCommonModule,
    ServiciosRoutingModule,
  ],
  declarations: [
    ServiciosComponent,
    DetalleComponent,
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class ServiciosModule {}
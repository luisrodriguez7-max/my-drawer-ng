import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { ServiciosComponent } from './servicios.component'
import { DetalleComponent } from './detalle.component'

const routes: Routes = [
  { path: '', component: ServiciosComponent },
  { path: 'detalle/:id', component: DetalleComponent },
]

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class ServiciosRoutingModule {}
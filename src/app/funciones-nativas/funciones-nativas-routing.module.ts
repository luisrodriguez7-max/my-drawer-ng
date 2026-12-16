import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptRouterModule } from '@nativescript/angular';

import { FuncionesNativasComponent } from './funciones-nativas.component';

const routes: Routes = [
  { path: '', component: FuncionesNativasComponent }
];

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule]
})
export class FuncionesNativasRoutingModule {}
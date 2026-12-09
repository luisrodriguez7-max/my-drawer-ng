import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import {
  NativeScriptCommonModule,
  NativeScriptFormsModule
} from '@nativescript/angular';

import { SettingsComponent } from './settings.component';
import { SettingsRoutingModule } from './settings-routing.module';

@NgModule({
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule,
    SettingsRoutingModule
  ],
  declarations: [
    SettingsComponent
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class SettingsModule {}
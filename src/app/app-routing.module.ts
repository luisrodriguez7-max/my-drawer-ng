import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptRouterModule } from '@nativescript/angular';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },

  { path: 'home', loadChildren: () => import('~/app/home/home.module').then(m => m.HomeModule) },

  { path: 'browse', loadChildren: () => import('~/app/browse/browse.module').then(m => m.BrowseModule) },

  { path: 'search', loadChildren: () => import('~/app/search/search.module').then(m => m.SearchModule) },

  { path: 'featured', loadChildren: () => import('~/app/featured/featured.module').then(m => m.FeaturedModule) },

  { path: 'settings', loadChildren: () => import('~/app/settings/settings.module').then(m => m.SettingsModule) },

  { path: 'servicios', loadChildren: () => import('~/app/servicios/servicios.module').then(m => m.ServiciosModule) },

  { path: 'favoritos', loadChildren: () => import('~/app/favoritos/favoritos.module').then(m => m.FavoritosModule) },

  { path: 'funciones-nativas', loadChildren: () => import('~/app/funciones-nativas/funciones-nativas.module').then(m => m.FuncionesNativasModule) },

  { path: 'mapas', loadChildren: () => import('~/app/mapas/mapas.module').then(m => m.MapasModule) },
];

@NgModule({
  imports: [NativeScriptRouterModule.forRoot(routes)],
  exports: [NativeScriptRouterModule]
})
export class AppRoutingModule {}
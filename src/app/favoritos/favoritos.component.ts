import { Component, OnInit } from '@angular/core';
import { Application } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';

import { Libro } from '../services/libros.service';
import { FavoritosSqliteService } from '../services/favoritos-sqlite.service';
import { LecturaStore } from '../store/lectura.store';

@Component({
  standalone: false,
  selector: 'Favoritos',
  templateUrl: './favoritos.component.html'
})
export class FavoritosComponent implements OnInit {

  favoritos: Libro[] = [];
  cargando: boolean = false;

  constructor(
    private favoritosService: FavoritosSqliteService,
    private lecturaStore: LecturaStore
  ) {}

  ngOnInit(): void {
    this.cargarFavoritos();
  }

  async cargarFavoritos(): Promise<void> {
    this.cargando = true;

    try {
      this.favoritos = await this.favoritosService.obtenerFavoritos();
    } catch (error) {
      console.error('Error al consultar favoritos:', error);
      alert('No se pudieron cargar los favoritos.');
    } finally {
      this.cargando = false;
    }
  }

  async eliminarFavorito(id: number): Promise<void> {
    try {
      await this.favoritosService.eliminarFavorito(id);
      await this.cargarFavoritos();
    } catch (error) {
      console.error('Error al eliminar favorito:', error);
      alert('No se pudo eliminar el favorito.');
    }
  }

  leerAhora(libro: Libro): void {
    this.lecturaStore.leerAhora(libro);
    alert('Libro agregado a tu lista de lectura.');
  }

  onDrawerButtonTap(): void {
    const sideDrawer = Application.getRootView() as RadSideDrawer;
    sideDrawer.showDrawer();
  }
}
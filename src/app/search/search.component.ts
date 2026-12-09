import { Component, OnInit } from '@angular/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Application } from '@nativescript/core';
import { LibrosService, Libro } from '../services/libros.service';
import { FavoritosSqliteService } from '../services/favoritos-sqlite.service';
import { LecturaStore } from '../store/lectura.store';

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html'
})
export class SearchComponent implements OnInit {
  termino: string = '';
  resultados: Libro[] = [];
  cargando: boolean = false;
  mensajeError: string = '';

  constructor(
    private librosService: LibrosService,
    private favoritosService: FavoritosSqliteService,
    private lecturaStore: LecturaStore
  ) {}

  ngOnInit(): void {
    this.buscar();
  }

  buscar(): void {
    this.cargando = true;
    this.mensajeError = '';

    this.librosService.buscarLibros(this.termino).subscribe({
      next: (libros) => {
        this.resultados = libros;
        this.cargando = false;
      },
      error: (error) => {
        console.error('Error al consultar libros:', error);
        this.mensajeError = 'No se pudieron cargar los libros.';
        this.resultados = [];
        this.cargando = false;
      }
    });
  }

  async agregarFavorito(libro: Libro): Promise<void> {
    try {
      await this.favoritosService.agregarFavorito(libro);
      alert('Libro agregado a favoritos.');
    } catch (error) {
      console.error('Error al guardar favorito:', error);
      alert('No se pudo guardar el favorito.');
    }
  }

  leerAhora(libro: Libro): void {
    this.lecturaStore.leerAhora(libro);
  }

  onDrawerButtonTap(): void {
    const sideDrawer = Application.getRootView() as RadSideDrawer;
    sideDrawer.showDrawer();
  }
}
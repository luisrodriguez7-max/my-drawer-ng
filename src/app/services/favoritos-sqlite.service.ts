import { Injectable } from '@angular/core';
import { openOrCreate } from '@nativescript-community/sqlite';
import { Libro } from './libros.service';

@Injectable({
  providedIn: 'root'
})
export class FavoritosSqliteService {

  private db = openOrCreate('biblioteca.db');

  async inicializar(): Promise<void> {
    await this.db.ready;

    await this.db.execute(`
      CREATE TABLE IF NOT EXISTS favoritos (
        id INTEGER PRIMARY KEY,
        titulo TEXT NOT NULL,
        autor TEXT,
        descripcion TEXT
      )
    `);
  }

  async agregarFavorito(libro: Libro): Promise<void> {
    await this.inicializar();

    await this.db.execute(
      `INSERT OR IGNORE INTO favoritos
       (id, titulo, autor, descripcion)
       VALUES (?, ?, ?, ?)`,
      [libro.id, libro.titulo, libro.autor, libro.descripcion]
    );
  }

  async obtenerFavoritos(): Promise<Libro[]> {
    await this.inicializar();

    const resultados = await this.db.select(
      'SELECT id, titulo, autor, descripcion FROM favoritos ORDER BY titulo'
    );

    return resultados as Libro[];
  }

  async eliminarFavorito(id: number): Promise<void> {
    await this.inicializar();

    await this.db.execute(
      'DELETE FROM favoritos WHERE id = ?',
      [id]
    );
  }
}
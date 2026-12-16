import {
  lecturaReducer,
  marcarComoLeido,
  quitarComoLeido,
  agregarFavorito,
  quitarFavorito
} from '../src/app/store/lectura.store';

import type { Libro } from '../src/app/services/libros.service';

describe('Pruebas del reducer de LecturaStore', () => {

  const libro: Libro = {
    id: 1,
    titulo: 'El principito',
    autor: 'Antoine de Saint-Exupéry',
    descripcion: 'Un libro sobre la amistad y la vida.'
  };

  it('debe agregar un libro a la lista de leídos', () => {
    const estado = lecturaReducer(undefined, marcarComoLeido(libro));

    expect(estado.librosLeidos.length).toBe(1);
    expect(estado.librosLeidos[0].titulo).toBe('El principito');
  });

  it('no debe agregar dos veces el mismo libro a leídos', () => {
    let estado = lecturaReducer(undefined, marcarComoLeido(libro));
    estado = lecturaReducer(estado, marcarComoLeido(libro));

    expect(estado.librosLeidos.length).toBe(1);
  });

  it('debe quitar un libro de la lista de leídos', () => {
    let estado = lecturaReducer(undefined, marcarComoLeido(libro));
    estado = lecturaReducer(estado, quitarComoLeido(1));

    expect(estado.librosLeidos.length).toBe(0);
  });

  it('debe agregar un libro a favoritos', () => {
    const estado = lecturaReducer(undefined, agregarFavorito(libro));

    expect(estado.favoritos.length).toBe(1);
    expect(estado.favoritos[0].id).toBe(1);
  });

  it('no debe agregar dos veces el mismo favorito', () => {
    let estado = lecturaReducer(undefined, agregarFavorito(libro));
    estado = lecturaReducer(estado, agregarFavorito(libro));

    expect(estado.favoritos.length).toBe(1);
  });

  it('debe quitar un libro de favoritos', () => {
    let estado = lecturaReducer(undefined, agregarFavorito(libro));
    estado = lecturaReducer(estado, quitarFavorito(1));

    expect(estado.favoritos.length).toBe(0);
  });

});

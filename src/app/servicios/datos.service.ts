import { Injectable } from '@angular/core'

@Injectable({
  providedIn: 'root'
})
export class DatosService {

  obtenerServicios() {
    return [
      {
        id: 1,
        nombre: 'Desarrollo de software',
        descripcion: 'Creación de aplicaciones y sistemas.',
      },
      {
        id: 2,
        nombre: 'Ciberseguridad',
        descripcion: 'Protección de sistemas y redes.',
      },
      {
        id: 3,
        nombre: 'Bases de datos',
        descripcion: 'Administración de bases de datos.',
      },
    ]
  }
}
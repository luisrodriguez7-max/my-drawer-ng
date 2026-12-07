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
imagen: '~/assets/images/software.png'
},
{
id: 2,
nombre: 'Ciberseguridad',
descripcion: 'Protección de sistemas y redes.',
imagen: '~/assets/images/ciberseguridad.png'
},
{
id: 3,
nombre: 'Bases de datos',
descripcion: 'Administración de bases de datos.',
imagen: '~/assets/images/bases-datos.png'
},
]
}
}
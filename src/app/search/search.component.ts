import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, action } from '@nativescript/core'
import { Toasty } from '@triniwiz/nativescript-toasty'

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {

  termino: string = ''

  servicios = [
    {
      nombre: 'Desarrollo de software',
      descripcion: 'Creación de aplicaciones y sistemas',
      icono: '\uf121',
      categoria: 'General'
    },
    {
      nombre: 'Ciberseguridad',
      descripcion: 'Protección de sistemas y redes',
      icono: '\uf21b',
      categoria: 'General'
    },
    {
      nombre: 'Bases de datos',
      descripcion: 'Administración y gestión de datos',
      icono: '\uf1c0',
      categoria: 'General'
    },
    {
      nombre: 'Redes informáticas',
      descripcion: 'Configuración y mantenimiento de redes',
      icono: '\uf1eb',
      categoria: 'General'
    }
  ]

  resultados = [...this.servicios]

  constructor() {}

  ngOnInit(): void {}

  buscar(): void {
    const texto = this.termino.toLowerCase().trim()

    this.resultados = this.servicios.filter(servicio =>
      servicio.nombre.toLowerCase().includes(texto) ||
      servicio.descripcion.toLowerCase().includes(texto)
    )
  }

  async seleccionarCategoria(item: any): Promise<void> {

    const opcion = await action({
      title: 'Seleccionar categoría',
      message: 'Elige una categoría para este servicio',
      cancelButtonText: 'Cancelar',
      actions: ['General', 'Profesional', 'Especializado']
    })

    if (opcion) {
      item.categoria = opcion
      this.resultados = [...this.resultados]
      this.mostrarToast()
    }
  }

  mostrarToast(): void {
    new Toasty({
      text: 'Servicio actualizado correctamente'
    }).show()
  }

  gestoDetectado(): void {
    new Toasty({
      text: '¡Doble toque detectado!'
    }).show()
  }

  animar(args: any): void {
    const boton = args.object

    boton.animate({
      rotate: 360,
      duration: 700
    }).then(() => {
      boton.rotate = 0
    })
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
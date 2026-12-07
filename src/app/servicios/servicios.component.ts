import { Component, OnInit } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'
import { DatosService } from './datos.service'

@Component({
  standalone: false,
  selector: 'ns-servicios',
  templateUrl: './servicios.component.html',
})
export class ServiciosComponent implements OnInit {

  servicios: {
    id: number
    nombre: string
    descripcion: string
    imagen: string
  }[] = []

  mensajePlataforma = ''

  constructor(
    private routerExtensions: RouterExtensions,
    private datosService: DatosService
  ) {}

  ngOnInit(): void {
  this.servicios = this.datosService.obtenerServicios()

    if (Application.android) {
    this.mensajePlataforma = 'Aplicación ejecutándose en Android'
  }
}


  verDetalle(id: number): void {
  this.routerExtensions.navigate(['/servicios/detalle', id])
}

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
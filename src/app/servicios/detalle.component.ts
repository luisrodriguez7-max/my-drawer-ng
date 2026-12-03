import { Component, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { DatosService } from './datos.service'
import { RouterExtensions } from '@nativescript/angular'
@Component({
  standalone: false,
  selector: 'ns-detalle',
  templateUrl: './detalle.component.html',
})
export class DetalleComponent implements OnInit {

  titulo = ''
  descripcion = ''

  constructor(
  private route: ActivatedRoute,
  private datosService: DatosService,
  private router: RouterExtensions
) {}
    routerBack(): void {
  this.router.back()
}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'))

    const servicio = this.datosService.obtenerServicios()
      .find(item => item.id === id)

    if (servicio) {
      this.titulo = servicio.nombre
      this.descripcion = servicio.descripcion
    }
  }
}
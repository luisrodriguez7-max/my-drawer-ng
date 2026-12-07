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
  imagenServicio = ''

  opiniones: any[] = []

  usuarios = ['Carlos', 'María', 'Ana', 'Luis', 'Sofía']

  comentarios = [
    'Excelente servicio, muy recomendable.',
    'Me gustó mucho la atención recibida.',
    'Una experiencia muy buena.',
    'Cumplió con todas mis expectativas.',
    'Lo recomiendo ampliamente.'
  ]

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
      this.imagenServicio = servicio.imagen
    }

    this.opiniones = [
      this.crearOpinion(),
      this.crearOpinion(),
      this.crearOpinion()
    ]
  }

  crearOpinion(): any {
    return {
      usuario: this.usuarios[Math.floor(Math.random() * this.usuarios.length)],
      comentario: this.comentarios[Math.floor(Math.random() * this.comentarios.length)],
      fecha: new Date().toLocaleDateString(),
      imagen: this.imagenServicio || '~/assets/images/software.png',
      positivos: 0,
      negativos: 0
    }
  }

  votar(index: number, tipo: string): void {
    const nuevasOpiniones = [...this.opiniones]

    if (tipo === 'positivo') {
      nuevasOpiniones[index].positivos++
    } else {
      nuevasOpiniones[index].negativos++
    }

    this.opiniones = nuevasOpiniones
  }

  refreshList(args: any): void {
    console.log('SE ACTIVO PULL TO REFRESH')
    const pullRefresh = args.object

    setTimeout(() => {
      const nuevas = [
        this.crearOpinion(),
        this.crearOpinion()
      ]

      this.opiniones = [...nuevas, ...this.opiniones]

      pullRefresh.refreshing = false
    }, 1000)
  }
}
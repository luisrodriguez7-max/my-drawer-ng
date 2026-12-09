import { Component, OnInit, OnDestroy } from '@angular/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Application } from '@nativescript/core';
import { Subscription } from 'rxjs';

import { Libro } from '../services/libros.service';
import { LecturaStore } from '../store/lectura.store';

@Component({
  standalone: false,
  selector: 'Home',
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit, OnDestroy {

  librosLeidos: Libro[] = [];
  private suscripcion?: Subscription;

  constructor(private lecturaStore: LecturaStore) {}

  ngOnInit(): void {
    this.suscripcion = this.lecturaStore.estado$.subscribe(estado => {
      this.librosLeidos = estado.librosLeidos;
    });
  }

  onDrawerButtonTap(): void {
    const sideDrawer = Application.getRootView() as RadSideDrawer;
    sideDrawer.showDrawer();
  }

  ngOnDestroy(): void {
    this.suscripcion?.unsubscribe();
  }
}
import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';
import {
  DrawerTransitionBase,
  RadSideDrawer,
  SlideInOnTopTransition,
} from 'nativescript-ui-sidedrawer';
import { filter } from 'rxjs/operators';
import { Application, ApplicationSettings } from '@nativescript/core';

@Component({
  standalone: false,
  selector: 'ns-app',
  templateUrl: 'app.component.html',
})
export class AppComponent implements OnInit {

  private _activatedUrl: string;
  private _sideDrawerTransition: DrawerTransitionBase;

  nombreUsuario: string = 'User Name';

  constructor(
    private router: Router,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this._activatedUrl = '/home';
    this._sideDrawerTransition = new SlideInOnTopTransition();

    this.cargarNombre();

    this.router.events
      .pipe(filter((event: any) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this._activatedUrl = event.urlAfterRedirects;

        if (event.urlAfterRedirects.includes('/settings')) {
          this.cargarNombre();
        }
      });
  }

  cargarNombre(): void {
    this.nombreUsuario = ApplicationSettings.getString(
      'nombreUsuario',
      'User Name'
    );
  }

  get sideDrawerTransition(): DrawerTransitionBase {
    return this._sideDrawerTransition;
  }

  isComponentSelected(url: string): boolean {
    return this._activatedUrl === url;
  }

  onNavItemTap(navItemRoute: string): void {
    this.routerExtensions.navigate([navItemRoute], {
      transition: {
        name: 'fade',
      },
    });

    const sideDrawer = Application.getRootView() as RadSideDrawer;
    sideDrawer.closeDrawer();
  }
}
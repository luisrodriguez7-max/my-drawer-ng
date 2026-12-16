import { Injectable } from '@angular/core';
import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { BehaviorSubject } from 'rxjs';
import { Libro } from '../services/libros.service';

interface LecturaState {
  librosLeidos: Libro[];
  favoritos: Libro[];
}

const estadoInicial: LecturaState = {
  librosLeidos: [],
  favoritos: []
};

const lecturaSlice = createSlice({
  name: 'lectura',
  initialState: estadoInicial,
  reducers: {
    marcarComoLeido: (state, action: PayloadAction<Libro>) => {
      const existe = state.librosLeidos.some(
        libro => libro.id === action.payload.id
      );

      if (!existe) {
        state.librosLeidos.push(action.payload);
      }
    },

    quitarComoLeido: (state, action: PayloadAction<number>) => {
      state.librosLeidos = state.librosLeidos.filter(
        libro => libro.id !== action.payload
      );
    },

    agregarFavorito: (state, action: PayloadAction<Libro>) => {
      const existe = state.favoritos.some(
        libro => libro.id === action.payload.id
      );

      if (!existe) {
        state.favoritos.push(action.payload);
      }
    },

    quitarFavorito: (state, action: PayloadAction<number>) => {
      state.favoritos = state.favoritos.filter(
        libro => libro.id !== action.payload
      );
    }
  }
});

export const {
  marcarComoLeido,
  quitarComoLeido,
  agregarFavorito,
  quitarFavorito
} = lecturaSlice.actions;

export const lecturaReducer = lecturaSlice.reducer;

const reduxStore = configureStore({
  reducer: {
    lectura: lecturaReducer
  }
});

@Injectable({
  providedIn: 'root'
})
export class LecturaStore {

  private estadoSubject = new BehaviorSubject<LecturaState>(
    reduxStore.getState().lectura
  );

  estado$ = this.estadoSubject.asObservable();

  constructor() {
    reduxStore.subscribe(() => {
      this.estadoSubject.next(reduxStore.getState().lectura);
    });
  }

  obtenerLibrosLeidos(): Libro[] {
    return reduxStore.getState().lectura.librosLeidos;
  }

  obtenerFavoritos(): Libro[] {
    return reduxStore.getState().lectura.favoritos;
  }

  leerAhora(libro: Libro): void {
    reduxStore.dispatch(marcarComoLeido(libro));
  }

  quitarLibro(id: number): void {
    reduxStore.dispatch(quitarComoLeido(id));
  }

  agregarAFavoritos(libro: Libro): void {
    reduxStore.dispatch(agregarFavorito(libro));
  }

  eliminarFavorito(id: number): void {
    reduxStore.dispatch(quitarFavorito(id));
  }
}
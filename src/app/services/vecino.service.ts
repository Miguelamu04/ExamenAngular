import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class VecinoService {

  private listaVecinos = [
    { id: 1, nombre: 'Samuel Sanchez', piso: '2ºA', deuda: 50 },
    { id: 2, nombre: 'Victor Rastrollo', piso: '1ºB', deuda: 0 },
    { id: 3, nombre: 'Edu Dormido', piso: 'bajo', deuda: 20 }
  ];

  obtenerVecinos() {
    return this.listaVecinos;
  }

  anadirVecino(vecino: any) {
    this.listaVecinos.push(vecino);
  }

  eliminarVecino(id: number) {
    this.listaVecinos = this.listaVecinos.filter(vecino => vecino.id !== id);
  }

  actualizarVecino(id: number, piso: string, deuda: number) {
    const vecino = this.listaVecinos.find(vecino => vecino.id === id);
    if (vecino) {
      vecino.piso = piso;
      vecino.deuda = deuda;
    }
  }
}

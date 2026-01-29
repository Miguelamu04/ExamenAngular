import { Component, OnInit } from '@angular/core';
import { VecinoService } from 'src/app/services/vecino.service';

@Component({
  selector: 'app-vecino-list',
  templateUrl: './vecino-list.component.html',
  styleUrls: ['./vecino-list.component.css']
})
export class VecinoListComponent implements OnInit {

  vecinos: any[] = [];

  id: number | null = null;
  nombre: string = '';
  piso: string = '';
  deuda: number = 0;

  constructor(private vecinoService: VecinoService) {}

  ngOnInit(){
    this.vecinos = this.vecinoService.obtenerVecinos();
  }

  seleccionarVecino(vecino: any) {
    this.id = vecino.id;
    this.nombre = vecino.nombre;
    this.piso = vecino.piso;
    this.deuda = vecino.deuda;
  }

  anadirVecino() {
    const nuevoVecino = {
      nombre: this.nombre,
      piso: this.piso,
      deuda: this.deuda
    };

    this.vecinoService.anadirVecino(nuevoVecino);
  }

  actualizarVecino() {
    if (this.id !== null) {
      this.vecinoService.actualizarVecino(this.id, this.piso, this.deuda);
    }
  }

  eliminarVecino(id: number) {
    this.vecinoService.eliminarVecino(id);
    this.vecinos = this.vecinoService.obtenerVecinos();
  }

  ordenarPorDeuda() {
  this.vecinos.sort((a, b) => a.deuda - b.deuda);
  }
}

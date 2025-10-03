import { CommonModule } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Provincia } from '../../interfaces/camaras.interfaces';
import { formatearFecha } from '../../utils/formatearFecha.utils';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'camaras-list-elemento',
  imports: [CommonModule, RouterLink],
  templateUrl: './camaras-list-elemento.component.html',
})

export class CamarasListElementoComponent {
  imagenUrl = input.required<string>();
  nombreConcello = input.required<string>();
  nombreCamara = input.required<string>();
  fechaUltimaActualizacion = input.required<Date>();
  provincia = input.required<Provincia>();
  identificador = input.required<number>();
  fechaFormateada = computed(() => formatearFecha(this.fechaUltimaActualizacion()));

}

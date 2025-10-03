import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { Provincia } from '../../interfaces/camaras.interfaces';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { BotonesSuperioresComponent } from "../botones-superiores/botones-superiores.component";
import { formatearFecha } from '../../utils/formatearFecha.utils';
import { CamaraFavoritosService } from '../../services/camaras-favoritas.service';

@Component({
  selector: 'app-datos-cam-indiv',
  imports: [BotonesSuperioresComponent],
  templateUrl: './datos-cam-indiv.component.html',
})
export class DatosCamIndivComponent {

  //inyecto el servicio de donde sacaré el cargar del local strore, buscar, guardar y eliminar
  camarasFavoritasService = inject(CamaraFavoritosService);

  imagenUrlIndividual = input.required<string>();
  nombreConcelloIndividual = input.required<string>();
  nombreCamaraIndividual = input.required<string>();
  fechaUltimaActualizacionIndividual = input.required<Date>();
  provinciaIndividual = input.required<Provincia>();
  idIndividual = input.required<number>();

  identificador = toSignal(
    inject(ActivatedRoute).params.pipe(
      map(params => params['identificador'])
    )
  );

  fechaFormateada = computed(() => formatearFecha(this.fechaUltimaActualizacionIndividual()));

  //obtengo las queryParams de la ruta co el from
  rutaBtnVolver = toSignal(
    inject(ActivatedRoute).queryParamMap.pipe(
      map(queryMap => queryMap.get('from'))
    )
  );

  // comprobamos si está en favoritos o no.
  comprobarSiEstaEnFavoritos = computed(() => this.camarasFavoritasService.listaFavoritos().some(cam => cam.id === this.idIndividual()));

  //objeto con los datos de la cámara
  datosCamara() {
    return {
      id: this.idIndividual(),
      concello: this.nombreConcelloIndividual(),
      nomeCamara: this.nombreCamaraIndividual(),
      url: this.imagenUrlIndividual(),
    }
  };

  /**
   * Método para guardar en favoritos.
   */
  guardarFavoritos() {
    this.camarasFavoritasService.guardarFavoritos(this.datosCamara());
  }

  /**
   * Método para eliminar de favoritos.
   */
   quitarFavoritos() {
    this.camarasFavoritasService.eliminarFavoritos(this.datosCamara());
  }
}

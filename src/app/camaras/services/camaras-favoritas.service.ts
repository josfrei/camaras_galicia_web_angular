import { Injectable, signal } from '@angular/core';
import { CamarasFavoritas } from '../interfaces/camaras-favoritas';

/**
 * Cargamos la infoamción de los favoritos
 */

@Injectable({
  providedIn: 'root'
})
export class CamaraFavoritosService {

  listaFavoritos = signal<CamarasFavoritas[]>([]);
  cargandoPagina = signal(true);

  constructor() {
    this.cargarFavoritos();
  }

  /**
   * Carga los favoritos.
   */
  cargarFavoritos() {

    const datosCamaras: CamarasFavoritas[] = this.obtenerFavoritos();

    this.listaFavoritos.set(datosCamaras);
    this.cargandoPagina.set(false);

    //  console.log(this.listaFavoritos());
  }

  /**
   * Obtiene los favoritos del local store.
   * @returns listado de favoritos
   */
  obtenerFavoritos(): CamarasFavoritas[] {
    return JSON.parse(localStorage.getItem('favoritos') || '[]');
  }

  /**
   * Función para guardar en favoritos.
   * Comprobamos por el id si ya existe, en caso negativo
   * se añade. sino no hace nada.
   */
  guardarFavoritos(datosCamara: CamarasFavoritas) {

    const favoritos = this.obtenerFavoritos();
    //si no existe lo añadimos a favoritos con la key 'favoritos'
    favoritos.push(datosCamara);
    localStorage.setItem('favoritos', JSON.stringify(favoritos));
    // Actualizamos la señal para que la UI reaccione
    this.listaFavoritos.set(favoritos);
  }


  /**
   * Recorre los favoritos comprobando aquellos id que sean diferentes a los que se quieren eliminar.
   * Los guarda en un array y los que coincida con el id (el que se elimina) lo omite.
   * Guarda los id que queremos mantener.
   * @param datosCamara
   */
  eliminarFavoritos(datosCamara: CamarasFavoritas) {

    const favoritos = this.obtenerFavoritos().filter(cam => cam.id !== datosCamara.id);
    // Guardamos el array actualizado en localStorage
    localStorage.setItem('favoritos', JSON.stringify(favoritos));
    // Actualizamos la señal para que la UI reaccione
    this.listaFavoritos.set(favoritos);
  }


}

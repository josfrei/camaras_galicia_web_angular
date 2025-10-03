import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Camara } from '../interfaces/camara-interf.interface';
import { CamarasResponse } from '../interfaces/camaras.interfaces';
import { CamaraMapper } from '../mapper/camara.mapper';

@Injectable({
  providedIn: 'root'
})
export class CamarasProvinciaService {

  private http = inject(HttpClient);

  listaCamarasProvincia = signal<Camara[]>([]);
  listadoCamarasCargando = signal(true);

  constructor() {
    this.cargarCamarasGaliciaProvincia();
  }

  cargarCamarasGaliciaProvincia() {
    this.http.get<CamarasResponse>('/api/mgrss/observacion/jsonCamaras.action').subscribe(resultados => {
      const camaras_provincia = CamaraMapper.mapCamaraElementoACamaraArray(resultados.listaCamaras);

        //ordenamos primero por provincia
        camaras_provincia.sort((a,b) =>{
          //ordena por concello
          return a.concello.localeCompare(b.concello);
        })

        this.listaCamarasProvincia.set(camaras_provincia);
        this.listadoCamarasCargando.set(false);
    })
  }

  

 /* guardarEnLocalStorage = () =>{
    localStorage.setItem('favoritos', )
  }*/

}

import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { CamarasResponse } from '../interfaces/camaras.interfaces';
import { Camara } from '../interfaces/camara.interface';
import { CamaraMapper } from '../mapper/camara.mapper';

@Injectable({
  providedIn: 'root'
})
export class CamarasService {

  private http = inject(HttpClient);

  listaCamaras = signal<Camara[]>([]);
  listadoCamarasCargando = signal(true);

  constructor() {
    this.cargarCamarasGalicia();
  }

  cargarCamarasGalicia() {
    this.http.get<CamarasResponse>('/api/mgrss/observacion/jsonCamaras.action')
      .subscribe(resultados => {
        const camaras = CamaraMapper.mapCamaraElementoACamaraArray(resultados.listaCamaras);

        //ordenamos primero por provincia
        camaras.sort((a,b) =>{
          const compararProvincia = a.provincia.localeCompare(b.provincia);
          if(compararProvincia!==0){
            //si la provincia es diferente, lo muestra
            return compararProvincia;
          }
          //si la provincia coincide, ordena por concello
          return a.concello.localeCompare(b.concello);
        })

        this.listaCamaras.set(camaras);
        this.listadoCamarasCargando.set(false);
    //    console.log(camaras);
      });


  }

}

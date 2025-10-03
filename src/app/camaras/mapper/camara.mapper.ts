import { Camara } from "../interfaces/camara.interface";
import { ListaCamara } from "../interfaces/camaras.interfaces";

export class CamaraMapper {

  static mapCamaraElementoACamara(camaraElemento: ListaCamara): Camara {
    return {
      id: camaraElemento.identificador,
      concello: camaraElemento.concello,
      url: camaraElemento.imaxeCamara,
      nomeCamara: camaraElemento.nomeCamara,
      fechaUltimaAct: camaraElemento.dataUltimaAct,
      provincia: camaraElemento.provincia,
    }
  }

  static mapCamaraElementoACamaraArray(elementos:ListaCamara[]):Camara[]{
    return elementos.map(this.mapCamaraElementoACamara);
  }

}

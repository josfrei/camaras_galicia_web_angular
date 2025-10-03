export interface CamarasResponse {
  listaCamaras: ListaCamara[];
}

export interface ListaCamara {
  concello:        string;
  dataUltimaAct:   Date;
  idConcello:      number;
  identificador:   number;
  imaxeCamara:     string;
  imaxeCamaraMini: string;
  lat:             number;
  lon:             number;
  nomeCamara:      string;
  provincia:       Provincia;
}

export enum Provincia {
  Coruna = "A Coruña",
  Lugo = "Lugo",
  Ourense = "Ourense",
  Pontevedra = "Pontevedra",
}

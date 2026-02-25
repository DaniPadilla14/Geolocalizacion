import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Geolocalizacion {

  constructor()  { }

  /**obtiene la ubicacion actual del usuario usando la api nativa del navegador */

  obtenerUbicacionActual(): Promise<any> {
    return new Promise(
      (resolve, reject) => {

      //verificar si el navegador soporta la geolocalizacion
      if(!navigator.geolocation){
        reject("Geolocalizacion no soportada");
      }


      //obtener la ubicacion

      navigator.geolocation.getCurrentPosition(
        (position: GeolocationPosition) => {
          resolve({
            latitud: position.coords.latitude,
            longitud: position.coords.longitude,
            precision: position.coords.accuracy
          });
        },
        (error: GeolocationPositionError) => {
          reject(error.message);
        }
      );
    }
  );
  }
  
}

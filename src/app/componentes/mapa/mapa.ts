import { Component, OnInit } from '@angular/core';
import { Geolocalizacion } from '../../servicio/geolocalizacion';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';



@Component({
  selector: 'app-mapa',
  imports: [],
  templateUrl: './mapa.html',
  styleUrl: './mapa.css',
})
export class Mapa implements OnInit {

  ubicacion: any = null;
  error: string = "";
  urlmapa: SafeResourceUrl | null = null;

  constructor(
    private geoService: Geolocalizacion,
    private sanitizer: DomSanitizer

  ){ }
  
  ngOnInit(): void {
    this.obtenerUbicacion();
  }

obtenerUbicacion(){
  this.geoService.obtenerUbicacionActual().then(data =>{
    this.ubicacion = data;

    // Construye URL segura para iframe
      const url = `https://maps.google.com/maps?q=${data.latitud},${data.longitud}&z=15&output=embed`;
      this.urlmapa = this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }).catch(error =>{
    this.error = error;
  })
}
}
  



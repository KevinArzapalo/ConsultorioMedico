import { Component } from '@angular/core';

@Component({
  selector: 'app-receta-medica',
  templateUrl: './receta-medica.component.html',
  styleUrls: ['./receta-medica.component.css']
})
export class RecetaMedicaComponent {
  paciente: string[] = [
    'ALMEIDA TORRES LEON',
    'JUAN PÉREZ MARTÍNEZ',
    'MARÍA LÓPEZ GARCÍA',
    'CARLOS RAMÍREZ TORRES',
    'ANA FERNÁNDEZ RUIZ'
  ];

  estadosCiviles = [
    'SOLTERO(A)',
    'CASADO(A)',
    'DIVORCIADO(A)',
    'VIUDO(A)',
    'UNIÓN LIBRE'
  ];
  
  residencias = [
    'MÉRIDA',
    'PROGRESO',
    'UMÁN',
    'KANASÍN',
    'OTRO'
  ];
  
  statuses = [
    'ACTIVO',
    'INACTIVO',
    'SUSPENDIDO'
  ];
  
  tipos = [
    'CONSULTA',
    'URGENCIA',
    'CONTROL',
    'VALORACIÓN'
  ];
  
  peso: string = '';
  presion: string = '';
  medicinas: any ;
  columnas: any;
  domicilio: string = '';
  //paciente: string = '';
  fecha: any;
  diagnostico: any ;
  proximaCita: any;
  nota: string = '';
  edad: string = '';
  alergias: string = '';
  ocupacion: string = '';
}

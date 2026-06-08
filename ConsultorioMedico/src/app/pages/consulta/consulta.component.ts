import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-consulta',
  templateUrl: './consulta.component.html',
  styleUrls: ['./consulta.component.css']
})
export class ConsultaComponent implements OnInit {

  ready = false;

  ngOnInit() {
    setTimeout(() => {
      this.ready = true;
    }, 0);
  }

  pacientes: string[] = [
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
  
  estadoCivil: string = '';
  residencia: string = '';
  status: string = '';
  tipo: string = '';
  domicilio: string = '';
  paciente: string = '';
  fechaNacimiento: any;
  edad: string = '';
  telefono: string = '';
  tipoSangre: string = '';
  lugarOrigen: string = '';
  alergias: string = '';
  ocupacion: string = '';

  filteredPacientes: string[] = [...this.pacientes];
  searchText = '';
  selectedPaciente = '';
  
  onOpen(opened: boolean) {
    if (opened) {
      this.filteredPacientes = [...this.pacientes];
      this.searchText = '';
    }
  }
  
  filterPacientes() {
    const term = this.searchText.toLowerCase();
    this.filteredPacientes = this.pacientes.filter(p =>
      p.toLowerCase().includes(term)
    );
  }
  
  selectPaciente(nombre: string) {
    this.selectedPaciente = nombre;
  }
}

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RecetaMedicaRoutingModule } from './receta-medica-routing.module';
import { RecetaMedicaComponent } from './receta-medica.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';



@NgModule({
  declarations: [
    RecetaMedicaComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatButtonModule,
    MatTableModule,
    RecetaMedicaRoutingModule
  ]
})
export class RecetaMedicaModule { }

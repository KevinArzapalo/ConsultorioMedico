import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TotalRoutingModule } from './total-routing.module';
import { TotalComponent } from './total.component';


@NgModule({
  declarations: [
    TotalComponent
  ],
  imports: [
    CommonModule,
    TotalRoutingModule
  ]
})
export class TotalModule { }

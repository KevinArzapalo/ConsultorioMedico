import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RecetaMedicaComponent } from './receta-medica.component';

const routes: Routes = [{ path: '', component: RecetaMedicaComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RecetaMedicaRoutingModule { }

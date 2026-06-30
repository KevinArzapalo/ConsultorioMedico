import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecetaMedicaComponent } from './receta-medica.component';

describe('RecetaMedicaComponent', () => {
  let component: RecetaMedicaComponent;
  let fixture: ComponentFixture<RecetaMedicaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RecetaMedicaComponent]
    });
    fixture = TestBed.createComponent(RecetaMedicaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

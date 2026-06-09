import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Listarmedico } from './listarmedico';

describe('Listarmedico', () => {
  let component: Listarmedico;
  let fixture: ComponentFixture<Listarmedico>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Listarmedico],
    }).compileComponents();

    fixture = TestBed.createComponent(Listarmedico);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

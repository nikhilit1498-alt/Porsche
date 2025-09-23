import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HelloPorsche } from './HelloPorscheComponent';

describe('HelloPorsche', () => {
  let component: HelloPorsche;
  let fixture: ComponentFixture<HelloPorsche>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HelloPorsche]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HelloPorsche);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieNew } from './movie-new';

describe('MovieNew', () => {
  let component: MovieNew;
  let fixture: ComponentFixture<MovieNew>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieNew]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovieNew);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

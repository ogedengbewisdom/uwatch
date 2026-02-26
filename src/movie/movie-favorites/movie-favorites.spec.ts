import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieFavorites } from './movie-favorites';

describe('MovieFavorites', () => {
  let component: MovieFavorites;
  let fixture: ComponentFixture<MovieFavorites>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieFavorites]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovieFavorites);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MovieItem } from './movie-item';

describe('MovieItem', () => {
  let component: MovieItem;
  let fixture: ComponentFixture<MovieItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieItem],
    }).compileComponents();

    fixture = TestBed.createComponent(MovieItem);
    fixture.componentRef.setInput('movie', {
      id: 1,
      title: 'Test movie',
      director: 'Test director',
      description: 'Test description',
      channel: null,
    });
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

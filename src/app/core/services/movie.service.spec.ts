import { TestBed } from '@angular/core/testing';

import { MovieService } from './movie.service';

describe('MovieService', () => {
  let service: MovieService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MovieService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  it('should sort by year desc', () => {

    const list = [
      { Year: 2000 },
      { Year: 2020 },
      { Year: 2010 }
    ];
  
    list.sort((a,b)=> b.Year - a.Year);
  
    expect(list[0].Year).toBe(2020);
  });
  
});

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MovieService {

  private http = inject(HttpClient);
  private url = 'assets/movieData2.json';

  getMovies() {
    return this.http.get<any[]>(this.url).pipe(
      map(list => list.sort((a,b)=> b.Year - a.Year)),
      catchError(err => {
        console.error('Movie load failed', err);
        return of([]);
      })
    );
  }
}

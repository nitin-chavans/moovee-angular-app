import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

import { MovieService } from '../../../../core/services/movie.service';

@Component({
    standalone: true,
    templateUrl: './movie-detail.page.html',
    imports: [CommonModule],
    styleUrls:['./movie-detail.css']

})
export class MovieDetailPage {

    private route = inject(ActivatedRoute);
    private service = inject(MovieService);

    movie = signal<any>(null);

    constructor() {
        const id = this.route.snapshot.paramMap.get('id');

        this.service.getMovies().subscribe(list => {
            const found = list.find(m =>
                (m.Rank?.toString() === id) ||
                (m.Title === id)
            );
            this.movie.set(found);
            console.log('movie', this.movie);

        });
    }
}

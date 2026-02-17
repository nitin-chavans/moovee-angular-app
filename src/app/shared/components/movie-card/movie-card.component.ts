import { Component, input, output } from '@angular/core';
import { getRatingColor } from './rating-color.util';

@Component({
  selector: 'movie-card',
  standalone: true,
  templateUrl: './movie-card.component.html',
  styleUrl: './movie-card.component.css'

})
export class MovieCardComponent {
  movie = input.required<any>();
  select = output<any>();

  getCardBorderColor(): string {
    return getRatingColor(Number(this.movie()?.Rating));
  }

}

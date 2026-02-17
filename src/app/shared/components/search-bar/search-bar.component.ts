import { Component, output } from '@angular/core';

@Component({
  selector: 'search-bar',
  standalone: true,
  styleUrl: './search-bar.component.css',
  template: `
    <input
      class="search-bar"
      placeholder="Search moovee..."
      (input)="emitSearch($any($event.target).value)"
    />
  `
})
export class SearchBarComponent {
  search = output<string>();
  emitSearch(value: string) {
    this.search.emit(value.toLowerCase());
  }
}

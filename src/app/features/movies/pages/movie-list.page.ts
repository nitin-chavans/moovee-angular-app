import {
    Component,
    OnInit,
    signal,
    inject,
    ElementRef,
    ViewChild
  } from '@angular/core';
  
  import { MovieService } from '../../../core/services/movie.service';
  import { MovieCardComponent } from '../../../shared/components/movie-card/movie-card.component';
  import { SearchBarComponent } from '../../../shared/components/search-bar/search-bar.component';
  import { Router } from '@angular/router';

  @Component({
    standalone: true,
    imports: [MovieCardComponent, SearchBarComponent],
    templateUrl: './movie-list.page.html'
  })
  export class MovieListPage implements OnInit {
  
    private service = inject(MovieService);
    private router = inject(Router);
    observer!: IntersectionObserver;

    movies = signal<any[]>([]);
    filtered = signal<any[]>([]);
    visible = signal<any[]>([]);
  
    pageSize = 20;
    currentPage = 1;
  
    @ViewChild('loader') loader!: ElementRef;
    
    ngOnInit() {
      this.service.getMovies().subscribe(list => {
        this.movies.set(list);
        this.filtered.set(list);
        this.loadMore();
        setTimeout(()=> this.setupObserver());
      });
    }
  
    search(term: string) {
      const filtered = this.movies().filter(m =>
        String(m?.Title || '').toLowerCase().includes(term)

      );
  
      this.filtered.set(filtered);
      this.resetScroll();
    }
  
    open(movie:any){
      this.router.navigate(['/movie', movie.Rank || movie.Title]);
    }
  
    loadMore() {
      const start = (this.currentPage - 1) * this.pageSize;
      const next = this.filtered().slice(start, start + this.pageSize);
  
      this.visible.update(v => [...v, ...next]);
      this.currentPage++;
    }
  
    resetScroll(){
      this.visible.set([]);
      this.currentPage = 1;
      this.loadMore();
    }
  
    setupObserver() {
        if (typeof window === 'undefined') return;
      
        if (!('IntersectionObserver' in window)) return;
      
        this.observer = new IntersectionObserver(entries => {
          if (entries[0].isIntersecting) {
            this.loadMore();
          }
        });
      
        this.observer.observe(this.loader.nativeElement);
      }
      
  }
  
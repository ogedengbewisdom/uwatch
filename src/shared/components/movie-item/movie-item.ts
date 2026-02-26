import { ChangeDetectionStrategy, Component, inject, Input } from '@angular/core';
import { TruncatePipe } from '../../pipe/truncate-pipe';
import { Router } from '@angular/router';
import { IMovie } from '../../interface';

@Component({
  selector: 'app-movie-item',
  imports: [TruncatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './movie-item.html',
  styleUrl: './movie-item.css',
})
export class MovieItem {
  @Input() movie!: IMovie;
  private router = inject(Router);
  navigateToMovieDetail(movieId: number): void {
    this.router.navigate(['/movie', movieId]);
  }
}

import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-movie-list',
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,  
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList {

}

import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-movie-new',
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './movie-new.html',
  styleUrl: './movie-new.css',
})
export class MovieNew {

}

import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-loader',
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './loader.html',
  styleUrl: './loader.css',
})
export class Loader {

}

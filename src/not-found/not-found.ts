import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Footer } from '../shared/components/footer/footer';

@Component({
  selector: 'app-not-found',
  imports: [CommonModule, Footer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
})
export class NotFound {

}

import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Button } from '../button/button';

@Component({
  selector: 'app-show-error',
  imports: [CommonModule, Button],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './show-error.html',
  styleUrl: './show-error.css',
})
export class ShowError {
  private router = inject(Router);
  @Input() error: string | null = null;
  @Input() statusCode: number | null = null;
  goHome(): void {
    // this.location.back();
    this.router.navigate(['/']);
  }

}

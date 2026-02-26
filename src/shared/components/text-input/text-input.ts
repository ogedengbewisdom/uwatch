import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
type TInput = 'text' | 'number' | 'url' | 'password' | 'email' | 'date'
@Component({
  selector: 'app-text-input',
  imports: [ReactiveFormsModule, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './text-input.html',
  styleUrl: './text-input.css',
})
export class TextInput {
  @Input() formGroup!: FormGroup
  @Input() name:string = "";
  @Input() placeholder: string = "";
  @Input() label:string = ""
  @Input() errorMessage?: string = ""
  @Input() hasError?: boolean = false
  @Input() type: TInput = 'text'
}

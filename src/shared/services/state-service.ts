import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { IState } from '../interface';

@Injectable({
  providedIn: 'root',
})
export class StateService {
  private stateSubject = new BehaviorSubject<IState>({
      isLoading: false,
      error: null,
      statusCode: null,
      success: null,
  })

  state$ = this.stateSubject.asObservable();

  get state() {
    return this.stateSubject.getValue();
  }

  showLoader(): void {
    const currentState = this.state;

    this.stateSubject.next({...currentState, isLoading: true});
  }

  hideLoader(): void {
    const currentState = this.state;

    this.stateSubject.next({...currentState, isLoading: false});
  }

  setError(error: string | null, statusCode: number | null): void {
    const currentState = this.state;
    this.stateSubject.next({...currentState, error: error, statusCode: statusCode});
  }

  setSuccess(success: string | null, statusCode: number | null): void {
    const currentState = this.state;
    this.stateSubject.next({...currentState, success: success, statusCode: statusCode});
  }

  clearState(): void {
    const currentState = this.state;
    this.stateSubject.next({...currentState, error: null, statusCode: null, success: null});
  }

}

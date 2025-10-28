import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class ApiService {
  // Mock submit: emulate server latency and success
  submitApplication(payload: any): Observable<any> {
    return of({ success: true, id: 'APP-0001' }).pipe(delay(1200));
  }
}

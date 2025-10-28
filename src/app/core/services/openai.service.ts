import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable, throwError, TimeoutError } from 'rxjs';
import { map, catchError, timeout } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class OpenAiService {
  constructor(private http: HttpClient) {}

  generateSuggestion(prompt: string, timeoutMs = 10000): Observable<string> {
    const body = {
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 250
    };

      const headers = new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${environment.openAiApiKey}`
      });

    return this.http.post<any>(environment.openAiProxyUrl, body, { headers })
      .pipe(
        timeout(timeoutMs),
        map(resp => {
          const message = resp?.choices?.[0]?.message?.content || resp?.text || '';
          return message.trim();
        }),
        catchError(err => {
          if (err instanceof TimeoutError) {
            return throwError(() => new Error('OpenAI request timed out'));
          }
          console.error('OpenAI API error:', err);
          return throwError(() => new Error('OpenAI request failed — please try again later.'));
        })
      );
  }
}

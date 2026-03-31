import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NotificationLog } from '../models/notification.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private baseUrl = `${environment.apiUrl}/api/notifications`;

  constructor(private http: HttpClient) {}

  getAll(traceId?: string): Observable<NotificationLog[]> {
    let params = new HttpParams();
    if (traceId) {
      params = params.set('traceId', traceId);
    }
    return this.http.get<NotificationLog[]>(this.baseUrl, { params });
  }
}

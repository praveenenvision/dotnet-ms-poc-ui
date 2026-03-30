import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order, CreateOrderRequest, ModifyOrderRequest, CancelOrderRequest } from '../models/order.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private baseUrl = `${environment.apiUrl}/api/orders`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Order[]> {
    return this.http.get<Order[]>(this.baseUrl);
  }

  getById(id: number): Observable<Order> {
    return this.http.get<Order>(`${this.baseUrl}/${id}`);
  }

  create(request: CreateOrderRequest): Observable<Order> {
    return this.http.post<Order>(this.baseUrl, request);
  }

  modify(id: number, request: ModifyOrderRequest): Observable<Order> {
    return this.http.put<Order>(`${this.baseUrl}/${id}`, request);
  }

  cancel(id: number, request: CancelOrderRequest): Observable<Order> {
    return this.http.post<Order>(`${this.baseUrl}/${id}/cancel`, request);
  }

  confirm(id: number): Observable<Order> {
    return this.http.post<Order>(`${this.baseUrl}/${id}/confirm`, {});
  }
}

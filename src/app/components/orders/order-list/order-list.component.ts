import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { OrderService } from '../../../services/order.service';
import { Order } from '../../../models/order.model';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatCardModule,
    MatSnackBarModule,
  ],
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.scss',
})
export class OrderListComponent implements OnInit {
  orders: Order[] = [];
  displayedColumns: string[] = ['id', 'customerEmail', 'totalAmount', 'status', 'createdAt', 'actions'];

  constructor(
    private orderService: OrderService,
    private router: Router,
    private snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.orderService.getAll().subscribe({
      next: (orders) => (this.orders = orders),
      error: () => this.snackBar.open('Failed to load orders', 'Close', { duration: 3000 }),
    });
  }

  getStatusColor(status: string): string {
    switch (status?.toLowerCase()) {
      case 'placed':
        return 'primary';
      case 'modified':
        return 'accent';
      case 'confirmed':
        return 'primary';
      case 'cancelled':
        return 'warn';
      default:
        return '';
    }
  }

  getStatusClass(status: string): string {
    return `status-${status?.toLowerCase()}`;
  }

  placeOrder(): void {
    this.router.navigate(['/orders/new']);
  }

  viewOrder(order: Order): void {
    this.router.navigate(['/orders', order.id]);
  }
}

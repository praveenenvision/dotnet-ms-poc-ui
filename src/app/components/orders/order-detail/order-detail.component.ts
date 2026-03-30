import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { OrderService } from '../../../services/order.service';
import { Order } from '../../../models/order.model';
import { CancelDialogComponent } from './cancel-dialog.component';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatTableModule, MatButtonModule, MatChipsModule, MatIconModule, MatDialogModule, MatSnackBarModule],
  templateUrl: './order-detail.component.html',
  styleUrl: './order-detail.component.scss'
})
export class OrderDetailComponent implements OnInit {
  order: Order | null = null;
  displayedColumns = ['productName', 'quantity', 'unitPrice', 'subtotal'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private orderService: OrderService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadOrder(id);
  }

  loadOrder(id: number) {
    this.orderService.getById(id).subscribe({
      next: order => this.order = order,
      error: () => this.snackBar.open('Order not found', 'Close', { duration: 3000 })
    });
  }

  getStatusColor(): string {
    switch (this.order?.status) {
      case 'Placed': return 'primary';
      case 'Modified': return 'accent';
      case 'Confirmed': return 'primary';
      case 'Cancelled': return 'warn';
      default: return '';
    }
  }

  confirmOrder() {
    if (!this.order) return;
    this.orderService.confirm(this.order.id).subscribe({
      next: order => {
        this.order = order;
        this.snackBar.open('Order confirmed! Sales Invoice generated.', 'Close', { duration: 3000 });
      },
      error: (err) => this.snackBar.open(`Error: ${err.error?.message || 'Failed'}`, 'Close', { duration: 5000 })
    });
  }

  cancelOrder() {
    if (!this.order) return;
    const dialogRef = this.dialog.open(CancelDialogComponent, { width: '400px' });
    dialogRef.afterClosed().subscribe(reason => {
      if (reason !== undefined && this.order) {
        this.orderService.cancel(this.order.id, { reason }).subscribe({
          next: order => {
            this.order = order;
            this.snackBar.open('Order cancelled.', 'Close', { duration: 3000 });
          },
          error: (err) => this.snackBar.open(`Error: ${err.error?.message || 'Failed'}`, 'Close', { duration: 5000 })
        });
      }
    });
  }

  canModify(): boolean {
    return this.order?.status === 'Placed';
  }

  canConfirmOrCancel(): boolean {
    return this.order?.status === 'Placed' || this.order?.status === 'Modified';
  }
}

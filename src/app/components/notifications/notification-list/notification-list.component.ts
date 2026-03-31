import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NotificationService } from '../../../services/notification.service';
import { NotificationLog } from '../../../models/notification.model';

@Component({
  selector: 'app-notification-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatChipsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSnackBarModule,
    MatTooltipModule,
  ],
  templateUrl: './notification-list.component.html',
  styleUrl: './notification-list.component.scss',
})
export class NotificationListComponent implements OnInit {
  notifications: NotificationLog[] = [];
  displayedColumns: string[] = ['id', 'eventType', 'message', 'traceId', 'createdAt'];
  traceIdFilter = '';

  constructor(
    private notificationService: NotificationService,
    private snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.loadNotifications();
  }

  loadNotifications(): void {
    const traceId = this.traceIdFilter.trim() || undefined;
    this.notificationService.getAll(traceId).subscribe({
      next: (data) => (this.notifications = data),
      error: () => this.snackBar.open('Failed to load notifications', 'Close', { duration: 3000 }),
    });
  }

  search(): void {
    this.loadNotifications();
  }

  clearFilter(): void {
    this.traceIdFilter = '';
    this.loadNotifications();
  }

  getEventTypeClass(eventType: string): string {
    if (eventType.startsWith('order.placed')) return 'event-placed';
    if (eventType.startsWith('order.confirmed')) return 'event-confirmed';
    if (eventType.startsWith('order.modified')) return 'event-modified';
    if (eventType.startsWith('order.cancelled')) return 'event-cancelled';
    if (eventType.startsWith('inventory')) return 'event-inventory';
    return '';
  }
}

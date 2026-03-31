import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/products', pathMatch: 'full' },
  { path: 'products', loadComponent: () => import('./components/products/product-list/product-list.component').then(m => m.ProductListComponent) },
  { path: 'orders', loadComponent: () => import('./components/orders/order-list/order-list.component').then(m => m.OrderListComponent) },
  { path: 'orders/new', loadComponent: () => import('./components/orders/place-order/place-order.component').then(m => m.PlaceOrderComponent) },
  { path: 'orders/:id', loadComponent: () => import('./components/orders/order-detail/order-detail.component').then(m => m.OrderDetailComponent) },
  { path: 'notifications', loadComponent: () => import('./components/notifications/notification-list/notification-list.component').then(m => m.NotificationListComponent) },
];

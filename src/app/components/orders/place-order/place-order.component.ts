import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ProductService } from '../../../services/product.service';
import { OrderService } from '../../../services/order.service';
import { Product } from '../../../models/product.model';
import { CreateOrderRequest } from '../../../models/order.model';

interface OrderItemRow {
  productId: number;
  quantity: number;
}

@Component({
  selector: 'app-place-order',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, MatIconModule, MatSnackBarModule],
  templateUrl: './place-order.component.html',
  styleUrl: './place-order.component.scss'
})
export class PlaceOrderComponent implements OnInit {
  products: Product[] = [];
  customerEmail = '';
  items: OrderItemRow[] = [{ productId: 0, quantity: 1 }];

  constructor(
    private productService: ProductService,
    private orderService: OrderService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.productService.getAll().subscribe(products => this.products = products);
  }

  addItem() {
    this.items.push({ productId: 0, quantity: 1 });
  }

  removeItem(index: number) {
    this.items.splice(index, 1);
  }

  getTotal(): number {
    return this.items.reduce((total, item) => {
      const product = this.products.find(p => p.id === item.productId);
      return total + (product ? product.price * item.quantity : 0);
    }, 0);
  }

  submit() {
    const request: CreateOrderRequest = {
      customerEmail: this.customerEmail,
      items: this.items.filter(i => i.productId > 0).map(i => ({ productId: i.productId, quantity: i.quantity }))
    };

    this.orderService.create(request).subscribe({
      next: () => {
        this.snackBar.open('Order placed successfully!', 'Close', { duration: 3000 });
        this.router.navigate(['/orders']);
      },
      error: (err) => {
        this.snackBar.open(`Error: ${err.error?.message || 'Failed to place order'}`, 'Close', { duration: 5000 });
      }
    });
  }
}

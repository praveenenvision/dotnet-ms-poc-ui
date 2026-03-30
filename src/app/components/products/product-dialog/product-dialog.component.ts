import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Product } from '../../../models/product.model';

export interface ProductDialogData {
  confirmDelete?: boolean;
  product?: Product;
  id?: number;
  name?: string;
  description?: string;
  price?: number;
  stockQuantity?: number;
}

@Component({
  selector: 'app-product-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './product-dialog.component.html',
  styleUrl: './product-dialog.component.scss',
})
export class ProductDialogComponent {
  form: FormGroup;
  isEdit = false;
  isDeleteConfirm = false;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ProductDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ProductDialogData | null,
  ) {
    this.isDeleteConfirm = !!data?.confirmDelete;
    this.isEdit = !!data && !data.confirmDelete && !!data.id;

    this.form = this.fb.group({
      name: [data && !data.confirmDelete ? data.name || '' : '', Validators.required],
      description: [data && !data.confirmDelete ? data.description || '' : ''],
      price: [data && !data.confirmDelete ? data.price || 0 : 0, [Validators.required, Validators.min(0)]],
      stockQuantity: [data && !data.confirmDelete ? data.stockQuantity || 0 : 0, [Validators.required, Validators.min(0)]],
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }

  onConfirmDelete(): void {
    this.dialogRef.close('delete');
  }
}

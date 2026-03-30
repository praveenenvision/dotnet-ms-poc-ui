import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-cancel-dialog',
  standalone: true,
  imports: [FormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './cancel-dialog.component.html'
})
export class CancelDialogComponent {
  reason = '';

  constructor(private dialogRef: MatDialogRef<CancelDialogComponent>) {}

  confirm() {
    this.dialogRef.close(this.reason);
  }
}

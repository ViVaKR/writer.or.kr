import { Component, inject } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MATERIAL_COMMON } from '@modules/angular-material-modules';

@Component({
  imports: [
    ...MATERIAL_COMMON
  ],
  selector: 'viv-baduk-confirm-dialog',
  styleUrl: './baduk-confirm-dialog.scss',
  templateUrl: './baduk-confirm-dialog.html',
})
export class BadukConfirmDialog {
  readonly dialogRef = inject(MatDialogRef<BadukConfirmDialog>);
}

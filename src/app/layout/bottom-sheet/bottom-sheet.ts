import { Component, inject, signal } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { IBottomSheet } from '@core/interfaces/ui/i-buttom-sheet';
import { MATERIAL_COMMON } from '@modules/angular-material-modules';

@Component({
  imports: [
    ...MATERIAL_COMMON
  ],
  selector: 'viv-bottom-sheet',
  styleUrl: './bottom-sheet.scss',
  templateUrl: './bottom-sheet.html',
})
export class BottomSheet {
  private sheetRef = inject(MatBottomSheetRef<BottomSheet>);
  readonly dataList = signal<IBottomSheet[]>(inject<IBottomSheet[]>(MAT_BOTTOM_SHEET_DATA));

  close(event: MouseEvent): void {
    event.preventDefault();
    this.sheetRef.dismiss();
  }

  // bottom-sheet.ts
  onConfirm(item: IBottomSheet) {
    item.onConfirm?.();
    this.sheetRef.dismiss();
  }

  onCancel(item: IBottomSheet) {
    item.onCancel?.();
    this.sheetRef.dismiss();
  }
}

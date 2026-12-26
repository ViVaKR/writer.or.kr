import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  imports: [
  ],
  selector: 'yeomin',
  styleUrl: './yeomin.scss',
  templateUrl: './yeomin.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export default class Yeomin {
  imageUrl = '/assets/keymap/keymap-yeomin.png';
  imageAlt = '가판 예민 자판 배열표';
}

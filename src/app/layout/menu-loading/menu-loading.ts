import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'menu-loading',
  styleUrl: './menu-loading.scss',
  templateUrl: './menu-loading.html',
})
export class MenuLoading {
  active = input<boolean>(false);
}

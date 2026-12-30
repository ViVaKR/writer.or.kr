import { Component } from '@angular/core';
import { Paths } from '@data/menu-data';
import { MATERIAL_COMMON } from '@modules/angular-material-modules';

@Component({
  imports: [
    ...MATERIAL_COMMON,
  ],
  selector: 'gapan-dashboard',
  styleUrl: './gapan-dashboard.scss',
  templateUrl: './gapan-dashboard.html',
})
export default class GapanDashboard {
  title = Paths.Gapan.ko;
  color = Paths.Gapan.color;

}

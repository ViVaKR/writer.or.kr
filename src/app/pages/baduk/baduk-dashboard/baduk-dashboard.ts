import { Component } from '@angular/core';
import { Paths } from '@data/menu-data';
import BadukBoard from '@pages/baduk/baduk-board/baduk-board';

@Component({
  imports: [BadukBoard],
  selector: 'baduk-dashboard',
  styleUrl: './baduk-dashboard.scss',
  templateUrl: './baduk-dashboard.html',
})
export default class BadukDashboard {
  title = Paths.BadukDashboard.title;
  color = Paths.BadukDashboard.color;
}

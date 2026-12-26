import { Component } from '@angular/core';
import { Paths } from '@data/menu-data';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';
import BadukBoard from '@pages/baduk/baduk-board/baduk-board';

@Component({
  imports: [
    BadukBoard,
    BodyLayout,
    TitleLayout
  ],
  selector: 'baduk-dashboard',
  styleUrl: './baduk-dashboard.scss',
  templateUrl: './baduk-dashboard.html',
})
export default class BadukDashboard {
  title = Paths.Baduk.ko;
  color = Paths.Baduk.color;
}

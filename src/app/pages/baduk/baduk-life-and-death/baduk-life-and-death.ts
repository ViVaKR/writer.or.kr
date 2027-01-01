import { Component } from '@angular/core';
import { Paths } from '@data/menu-data';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout,
  ],
  selector: 'viv-baduk-life-and-death',
  styleUrl: './baduk-life-and-death.scss',
  templateUrl: './baduk-life-and-death.html',
})
export default class BadukLifeAndDeath {
  title = Paths.BadukLifeAndDeath.ko;
  color = Paths.BadukLifeAndDeath.color;
}

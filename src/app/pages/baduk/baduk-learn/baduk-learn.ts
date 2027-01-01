import { Component } from '@angular/core';
import { Paths } from '@data/menu-data';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'viv-baduk-learn',
  styleUrl: './baduk-learn.scss',
  templateUrl: './baduk-learn.html',
})
export default class BadukLearn {
  title = Paths.BadukLearn.ko;
  color = Paths.BadukLearn.color;
}

import { Component } from '@angular/core';
import { Paths } from '@data/menu-data';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'viv-baduk-match',
  styleUrl: './baduk-match.scss',
  templateUrl: './baduk-match.html',
})
export default class BadukMatch {
  title = Paths.BadukMatch.ko;
  color = Paths.BadukMatch.color;
}

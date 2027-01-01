import { Component } from '@angular/core';
import { Paths } from '@data/menu-data';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout,
  ],
  selector: 'viv-baduk-records',
  styleUrl: './baduk-records.scss',
  templateUrl: './baduk-records.html',
})
export default class BadukRecords {
  title = Paths.BadukRecords.ko;
  color = Paths.BadukRecords.color;
}

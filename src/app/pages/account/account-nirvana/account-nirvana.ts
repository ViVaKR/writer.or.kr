import { Component } from '@angular/core';
import { Paths } from '@data/menu-data';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'viv-account-nirvana',
  styleUrl: './account-nirvana.scss',
  templateUrl: './account-nirvana.html',
})
export class AccountNirvana {
  title = "열반";
  color = Paths.Account.color;
}

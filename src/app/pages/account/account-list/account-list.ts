import { Component } from '@angular/core';
import { Paths } from '@data/menu-data';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout,
  ],
  selector: 'account-list',
  styleUrl: './account-list.scss',
  templateUrl: './account-list.html',
})
export default class AccountList {
  title = Paths.AccountList.ko;
  color = Paths.AccountList.color;
}

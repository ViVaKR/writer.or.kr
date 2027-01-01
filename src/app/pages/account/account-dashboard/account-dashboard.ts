import { Component } from '@angular/core';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'account-dashboard',
  styleUrl: './account-dashboard.scss',
  templateUrl: './account-dashboard.html',
})
export default class AccountDashboard {
}

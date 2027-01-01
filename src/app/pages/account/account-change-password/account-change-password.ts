import { Component } from '@angular/core';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout,
  ],
  selector: 'viv-account-change-password',
  styleUrl: './account-change-password.scss',
  templateUrl: './account-change-password.html',
})
export default class AccountChangePassword { }

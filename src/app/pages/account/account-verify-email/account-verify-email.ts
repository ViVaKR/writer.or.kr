import { Component } from '@angular/core';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'viv-account-verify-email',
  styleUrl: './account-verify-email.scss',
  templateUrl: './account-verify-email.html',
})
export default class AccountVerifyEmail { }

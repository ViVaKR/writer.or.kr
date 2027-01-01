import { Component } from '@angular/core';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'viv-account-roles',
  styleUrl: './account-roles.scss',
  templateUrl: './account-roles.html',
})
export default class AccountRoles { }

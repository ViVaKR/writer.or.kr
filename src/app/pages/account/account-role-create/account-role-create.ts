import { Component } from '@angular/core';
import { BodyLayout } from '@layout/body-layout/body-layout';
import { TitleLayout } from '@layout/title-layout/title-layout';

@Component({
  imports: [
    BodyLayout,
    TitleLayout
  ],
  selector: 'viv-account-role-create',
  styleUrl: './account-role-create.scss',
  templateUrl: './account-role-create.html',
})
export default class AccountRoleCreate { }

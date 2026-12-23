import { AccessType } from "@core/types/access.type";
import { NavKeyType } from "@core/types/nav-key.type";

export interface IMenuItem {
  id?: number | string;
  title: string;
  ko?: string;
  hj?: string;
  en?: string;
  url?: string;
  icon?: string;
  color?: string;
  exact?: boolean;
  isDivider?: boolean;
  navKey?: NavKeyType;
  param?: string | null;
  tooltip?: string;
  disabled?: boolean;
  disabledOverride?: {};
  badge?: { show: () => boolean; text: () => string; };
  expanded?: boolean;
  access?: AccessType;
  action?: (param?: any) => void;
  children?: () => IMenuItem[];
}

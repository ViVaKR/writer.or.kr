import { Role, Roles } from "@core/constants/role.constants";
import { NavKeyType } from "@core/types/nav-key.type";

export type RoleName = typeof Role[keyof typeof Role];
export type RoleList = typeof Roles[keyof typeof Roles];
export type RoleOverrides = Partial<Record<NavKeyType, string[]>>;

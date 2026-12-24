import { Role, Roles } from "@core/constants/role.constants";

export type RoleName = typeof Role[keyof typeof Role];
export type RoleList = typeof Roles[keyof typeof Roles];

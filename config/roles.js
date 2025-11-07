

export const ROLES = {
  OWNER: 'owner',
  MANAGER: 'manager',
  CASHIER: 'cashier',
  DEVELOPER: 'developer'
};

export const ROLE_HIERARCHY = {
  [ROLES.OWNER]: 100,
  [ROLES.MANAGER]: 70,
  [ROLES.CASHIER]: 40,
  [ROLES.DEVELOPER]: 90
};

export const ROLE_LABELS = {
  [ROLES.OWNER]: 'Owner',
  [ROLES.MANAGER]: 'Manager',
  [ROLES.CASHIER]: 'Cashier',
  [ROLES.DEVELOPER]: 'Developer'
};
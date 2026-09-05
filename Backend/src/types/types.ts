import type { Request } from "express";
export type AuthUser = {
  id: number;
};

export type AuthenticatedRequest = Request & {
  user?: AuthUser;
};

export type StudentType = {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  email: string;
};

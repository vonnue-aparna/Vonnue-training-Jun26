import type { Request } from "express";

export type AuthUser = {
  userId?: String;
};

export type AuthenticatedRequest = Request & {
  user?: AuthUser;
};

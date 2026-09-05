import type { NextFunction, Request, Response } from "express";
import { object, ZodError, type ZodType } from "zod";

type RequestSchema = {
  body?: ZodType;
  params?: ZodType;
  query?: ZodType;
};

function assignRequestProperty<T>(
  request: Request,
  property: "params" | "query" | "body",
  value: T,
) {
  Object.defineProperty(request, property, {
    value,
    configurable: true,
    writable: true,
    enumerable: true,
  });
}

export function validatation(schemas: RequestSchema) {
  return (request: Request, _response: Response, next: NextFunction) => {
    try {
      if (schemas.body) {
        assignRequestProperty(
          request,
          "body",
          schemas.body.parse(request.body),
        );
      }

      if (schemas.params) {
        assignRequestProperty(
          request,
          "params",
          schemas.params.parse(request.params),
        );
      }
      if (schemas.query) {
        assignRequestProperty(
          request,
          "query",
          schemas.query.parse(request.query),
        );
      }
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return next(error);
      }
    }
  };
}

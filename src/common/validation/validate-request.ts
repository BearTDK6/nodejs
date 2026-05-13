import type { NextFunction, Request, Response } from 'express';
import { z, ZodError, type AnyZodObject } from 'zod';
import { BadRequestError } from '@common/errors/app-error.js';

interface SchemaMap {
  body?: AnyZodObject;
  query?: AnyZodObject;
  params?: AnyZodObject;
}

const zodErrorToDetails = (err: ZodError): Array<{ field: string; message: string }> => {
  return err.issues.map((issue) => ({
    field: issue.path.join('.') || 'root',
    message: issue.message
  }));
};

const strictObject = <T extends AnyZodObject>(schema: T): T => schema.strict() as T;

export const validateRequest = (schemas: SchemaMap) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      if (schemas.body) {
        req.body = strictObject(schemas.body).parse(req.body);
      }

      if (schemas.query) {
        req.query = strictObject(schemas.query).parse(req.query) as Request['query'];
      }

      if (schemas.params) {
        req.params = strictObject(schemas.params).parse(req.params);
      }

      next();
    } catch (error) {
      if (error instanceof ZodError) {
        next(new BadRequestError('Validation failed', zodErrorToDetails(error)));
        return;
      }

      next(error);
    }
  };
};

export const zodSchema = z;

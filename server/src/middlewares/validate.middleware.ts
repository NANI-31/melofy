import { ZodObject } from "zod";
import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils";

export const validate =
  (schema: ZodObject) => (req: Request, _res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body: req.body,
        params: req.params,
        query: req.query,
      });

      next();
    } catch (error: any) {
      console.log("Validation Failed for:", req.originalUrl);
      console.log("Body:", req.body);
      console.log("Query:", req.query);
      throw new ApiError(400, "Validation failed", true);
    }
  };

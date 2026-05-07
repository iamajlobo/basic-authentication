import { Request,Response,NextFunction } from "express";
import {z, ZodType } from "zod";

export const validateBody = (schema:ZodType) => (req:Request, res:Response, next:NextFunction) => {
   
    const result = schema.safeParse(req.body);
    if(!result.success){
        return res.status(400).json({
            success: false,
            errors: z.flattenError(result.error).fieldErrors,
        });
    }
    next();
}
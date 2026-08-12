import { Request, Response, NextFunction } from "express";

export function myMiddleware(request: Request, response: Response, next: NextFunction){
    request.productId = 23 
    console.log("Passou pelo middleware.")

    return next();
}
import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

declare global {
    namespace Express {
        interface Request {
            user?: AuthenticatedUser;
        }
    }
}
export async function authenticate(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const authorization = req.headers.authorization;
    if (authorization === undefined)
        return res.status(403).send("unauthorized");

    const token = authorization.split("Bearer ")[1];
    const JWT_SECRET: string = process.env.JWT_SECRET || "secret";

    try {
        const valid = jwt.verify(token, JWT_SECRET);
    } catch (error) {
        return res.status(403).send("unauthorized");
    }

    next();
}

import { type Request, type Response, type NextFunction } from "express";
import { AuthenticatedUser } from "../types";
import jwt from "jsonwebtoken";
import { prisma } from "../../lib/prisma";
export async function authenticate(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const headers = req.headers;
        const auth = headers.authorization;
        if (!auth) {
            res.status(403).json({ message: "Authentication required" });
            return;
        }
        const token = auth.split("Bearer ")[1];
        console.log(token);
        const JWT_SECRET = process.env.JWT_SECRET || "secret";
        const decoded = jwt.verify(token, JWT_SECRET) as string;
        console.log(decoded);
        const data = await prisma.users.findUnique({
            where: { email: decoded },
        });
        if (!data) {
            res.status(403).json({ message: "Authentication required" });
            return;
        }
        next();
    } catch (err) {
        // if (err instanceof JsonWebTokenError) {
        //     res.status(403).json({ message: "Authentication required" });
        // }
        res.status(500).json({ message: "INTERNAL SERVER ERROR" });
    }
}

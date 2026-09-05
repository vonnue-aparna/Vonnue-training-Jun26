import { prisma } from "../../lib/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { type Request, type Response, type NextFunction } from "express";
export async function registerUser(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const data = req.body;
        const valid = validateUserInput(data);
        const hashedPassword = await bcrypt.hash(data.password, 10);
        data.password = hashedPassword;
        if (valid) {
            const result = await prisma.users.create({
                data,
            });
            res.status(200).json({ data: data.email });
            return;
        }
        res.status(400).json({ message: "Bad Request" });
    } catch (err) {
        res.status(500).json({ message: "Internal server error" });
    }
}
export async function loginUser(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const data = req.body;
        const valid = validateUserInput(data);
        if (valid) {
            const result = await prisma.users.findUnique({
                where: { email: data.email },
            });
            if (result !== null && result !== undefined && result.email) {
                const token = generateJwtToken({ email: result.email });
                res.status(200).json({ data: data.email, token });
                return;
            }
            res.json(401).json({ message: "FORBIDDEN" });
        }
        res.status(400).json({ message: "Bad Request" });
    } catch (err) {
        res.status(500).json({ message: "Internal server error" });
    }
}
function validateUserInput(input: { email: string; password: string }) {
    if ("email" in input && "password" in input) return true;
    return false;
}
function generateJwtToken(input: { email: string }) {
    const JWT_SECRET = process.env.JWT_SECRET || "secret";
    console.log("TOKEN HERE");
    const token = jwt.sign(input.email, JWT_SECRET);
    console.log("TOKEN HERE", token);
    return token;
}

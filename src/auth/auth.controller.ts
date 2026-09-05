import { NextFunction, Request, Response } from "express";
import * as service from "./auth.services";

export async function registerHandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const result = await service.register(req.body);
    if (result.error) return next("Error in registering user");

    res.status(200).send("User Created successfully");
}
export async function getHandler(req: Request, res: Response) {
    res.status(200).send(req.user);
}
export async function loginHandler(req: Request, res: Response) {
    const result = await service.login(req.body);

    if (result.error)
        return res.status(403).send("Email or password doesnt match");

    res.status(200).json({ token: result.result });
}

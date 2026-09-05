import type{Request,Response,NextFunction} from "express"

// import { registerUser, loginUser} from "../queries/queiesAuth";
import {registerUser,loginUser} from "../services/auth-services"

export const registerController = async (req: Request, res: Response, next: NextFunction) => {
    const { email,password,createdAt} = req.body;

    if (typeof createdAt !== 'string' || createdAt.trim() === "" || typeof email !== 'string' || email.trim() === ""  || typeof password !== 'string' || password.length < 3) {
        res.status(400).json({
            error: "Validation failed"
        });
        return;

    }

    try {
        const newUser = await registerUser(email, password);
        res.status(201).json({ message: "Register successfully" });
    }
    catch (e: any) {
        if (e.message === 'Email already exist') {
            res.status(409).json({ message: "email already exist" });
            return
        }
        throw e
    }
}

export const loginController = async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;
    if (typeof email !== 'string' || email.trim() === "" || typeof password !== 'string' || password.length < 4) {
        res.status(400).json({
            error: "validation failed"
        });
        return;
    }

    try {
        const user = await loginUser(email, password);
        res.status(200).json({ message: "login successfully", data: user });
    }
    catch (e: any) {
        if (e.message === "User is not registered" || e.message === "invalid user credentials") {
            res.status(409).json({ message: `${e.message}` })
        }
        throw e
    }
}

import * as repo from "./auth.repo";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function register(user: UserInput) {
    const result = await repo.createUser(user);
    if (result === false)
        return {
            error: true,
        };

    return {
        error: false,
        result,
    };
}

export async function login(user: UserInput) {
    const passwordHash = await repo.getHashPassword(user.email);
    if (passwordHash === false)
        return {
            error: true,
        };

    //even though name is user.passwordHash now it is just password before hashing
    const isCorrect = bcrypt.compare(user.passwordHash, passwordHash);
    if (!isCorrect)
        return {
            error: true,
        };

    const JWT_SECRET: string = process.env.JWT_SECRET || "secret";

    const token = jwt.sign(JSON.stringify(user.email), JWT_SECRET);

    return {
        error: true,
        result: token,
    };
}

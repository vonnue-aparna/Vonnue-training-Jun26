import { prisma } from "../lib/prisma.ts"
import { genereateToken } from "../utils/jwt.ts"
import bcrypt from "bcryptjs"

const findUserByEmail = async (email: string) => {
    return await prisma.user.findUnique({
        where: {
            email: email
        },
    });
}

export const findUserById = async (id: number) => {
    return await prisma.user.findUnique({
        where: {
            id: id
        },
    })
}

const createUserInDb = async ( email: string, passwordHash: string,createdAt:string) => {
    return await prisma.user.create({
        data: {
            email,
            passwordHash,
            createdAt
        },
    });
}


export const registerUser = async (
    email: string,
    password: string,
    createdAt:string
) => {
    const existingUser = await findUserByEmail(email);
    if (existingUser) {
        throw new Error("Email already exist");
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await createUserInDb(email,passwordHash,createdAt);
    return {
        id: user.id,
        email: user.email,
    };

}

export const loginUser = async (email: string, password: string) => {
    const user = await findUserByEmail(email);
    if (!user) {
        throw new Error("User is not registered")
    }
    const isValidPassword = await bcrypt.compare(password, user.passwordHash);
    if (!isValidPassword) {
        throw new Error("invalid user credentials");
    }

    const token = genereateToken({ id: user.id, email: user.email});

    return {
        id: user.id,
        email: user.email,
        token: token
    };
}
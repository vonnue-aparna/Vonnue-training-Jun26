import { prisma } from "../../lib/prisma";

export async function createUser(user: UserInput) {
    try {
        const result = await prisma.user.create({ data: user });
        if (result == null) return false;

        return result;
    } catch (error) {
        console.log(error);
        return false;
    }
}

export async function getHashPassword(email: string) {
    try {
        const result = await prisma.user.findUnique({
            where: { email: email },
        });
        if (result === null) return false;

        return result.passwordHash;
    } catch (error) {
        console.log(error);

        return false;
    }
}

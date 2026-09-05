import { userCreateInput } from "../../../generated/prisma/models";
import { prisma } from "../../../lib/prisma";
import { AuthRegisterInput } from "./auth.schema";

import bcrypt from "bcrypt";
export class AuthRepo {
    async register(input: userCreateInput) {
        return await prisma.user.create({
            data: {
                email: input.email,
                passwordHash: input.passwordHash,
            },
        });
    }
    async login(input: AuthRegisterInput) {
        const user = await prisma.user.findUnique({
            where: {
                email: input.email,
            },
        });
        const isValid = bcrypt.compare(input.password, user!.passwordHash);
    }
}

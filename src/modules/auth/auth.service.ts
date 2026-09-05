import { AuthRepo } from "./auth.repo";
import { AuthRegisterInput } from "./auth.schema";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const authRepo = new AuthRepo();
const jwt_secret = process.env.JWT_SECRET;

export class AuthService {
    async register(input: AuthRegisterInput) {
        const passwordHash = await bcrypt.hash(input.password, 10);
        const user = authRepo.register({
            email: input.email,
            passwordHash: passwordHash,
        });
        const token = jwt.sign(user, jwt_secret as jwt.Secret);
        return user;
    }
}

import { AuthRegisterInput } from "../modules/auth/auth.schema";
import "dotenv/config";
import jwt from "jsonwebtoken";

const jwt_secret = process.env.JWT_SECRET;
export function SignToken(user: AuthRegisterInput) {
    const token = jwt.sign(user, jwt_secret as jwt.Secret);

    return token;
}

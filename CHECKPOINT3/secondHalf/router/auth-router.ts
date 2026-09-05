import { Router } from 'express'
import { registerController, loginController } from '../controller/auth-controller.ts'
export const authRouter = Router();
authRouter.post('/register',registerController);
authRouter.post('/login', loginController);
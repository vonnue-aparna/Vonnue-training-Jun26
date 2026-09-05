import { UserService } from "./user.service";
import type { Request, Response } from "express";
import type { AuthenticatedRequest } from "../../types/types";

const userService = new UserService();

class UserController {
  async registerUser(req: Request, res: Response) {
    console.log("ehr");
    const data = req.body;
    const user = await userService.register(data);
    res.status(201).json({ success: true, payload: user });
  }
  async loginUseer(req: Request, res: Response) {
    const data = req.body;
    const user = await userService.login(data);
    res.status(200).json({ success: true, payload: user });
  }
  async getInfo(req:Request,res:Response){
    const id=(req as AuthenticatedRequest).user!.id;
    const user=await userService.getInfo(id);
    res.status(200).json({ success: true, payload: user });

  }
}

export const userController = new UserController();

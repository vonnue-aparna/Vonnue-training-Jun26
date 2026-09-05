import type { Request, Response, NextFunction } from 'express'
export const notFoundError = (req: Request, res: Response, next: NextFunction) => {
    res.status(404).json({message:"Route not found"});
    next();
}
export const globalError=(req:Request,res:Response,next:NextFunction,err:Error)=>{
    res.status(500).json({message:`${err}`})
}
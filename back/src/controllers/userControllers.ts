import { Request, Response } from "express";
import { UserRegisterDTO, UserLoginDTO } from "../dtos/userDTO";

export const getUsersController = async (req: Request, res: Response): Promise<void> =>{

    try{
    //    await getUsersService()
       res.status(200).json({
           msg:"Obtener todos los usuarios",
           data: [] 
        })
    }catch(error){
       res.status(500).json({
           msg: "ocurrio un error",
           error:error
        })
    }
}

export const getUserByIdController = async (req: Request<{ id:string }>, res: Response): Promise<void> =>{

    try{
    //    await getUserByIdService()
       res.status(200).json({
           msg:"Obtener usuario por id",
           data: req.params.id
        })
    }catch(error){
       res.status(500).json({
           msg: "ocurrio un error",
           error:error
        })
    }
}

export const registerUserController = async (req: Request< unknown, unknown, UserRegisterDTO >, res: Response): Promise<void> =>{
    try{
    //    await registerUserService(req.body)
       res.status(200).json({
           msg:"Crear un usuario",
           data: req.body
        })
    }catch(error){
       res.status(500).json({
           msg: "ocurrio un error",
           error:error
        })
    }
}

export const loginUserController = async (req: Request< unknown, unknown, UserLoginDTO >, res: Response): Promise<void> =>{
    try{
    //    await loginUserService(req.body)
       res.status(200).json({
           msg:"Iniciar sesion",
           data: req.body
        })
    }catch(error){
       res.status(500).json({
           msg: "ocurrio un error",
           error:error
        })
    }
}
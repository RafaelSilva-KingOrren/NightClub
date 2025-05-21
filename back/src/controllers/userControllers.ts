import { Request, Response } from "express";
import { UserRegisterDTO, UserLoginDTO, UserDTO } from "../dtos/UserDTO";
import { getUserByIdService, getUserService, registerUserService } from "../service/userService";
import { User } from "../entities/User.entity";
import { checkUserExist } from "../service/credentialService";

export const getUsersController = async (req: Request, res: Response): Promise<void> =>{

    try{
       const users: UserDTO[] = await getUserService() 
       res.status(200).json({
           msg:"Obtener todos los usuarios",
           data: users 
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
       const userFound: UserDTO | undefined = await getUserByIdService(parseInt(req.params.id))
       res.status(200).json({
           msg:"Obtener usuario por id",
           data: userFound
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
  const { username } = req.body;
    await checkUserExist(username);

    const newUser: User = await registerUserService(req.body);
    res.status(200).json({
      msg: "Usuario nuevo registrado con éxito",
      data: newUser,
    });
  } catch (error) {
    res.status(400).json({
      msg: "Ocurrió un error al registrar el usuario",
      error: error instanceof Error ? error.message : "Error desconocido",
    });
  }
};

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
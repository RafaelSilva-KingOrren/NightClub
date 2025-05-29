import { Request, Response } from "express";
import { UserRegisterDTO, UserLoginDTO, UserDTO } from "../dtos/UserDTO";
import { getUserByIdService, getUserService, registerUserService, loginUserService } from "../service/userService";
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
           msg: "No se pudo obtener la lista de usuarios",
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
       res.status(404).json({
           msg: `Usuario con id ${req.params.id} no encontrado`,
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
      let errorMessage = "Ocurrió un error al registrar el usuario";
      
      if (error instanceof Error) {
        if (error.message.includes('nDni')) {
          errorMessage = "El número de DNI ingresado ya está registrado en el sistema";
        } else if (error.message.includes('username')) {
          errorMessage = "El nombre de usuario ingresado ya está en uso";
        }
      }

      res.status(400).json({
        msg: errorMessage,
        error: error instanceof Error ? error.message : "Error desconocido"
      });
    }
};

export const loginUserController = async (req: Request< unknown, unknown, UserLoginDTO >, res: Response): Promise<void> =>{
    try{
       const user: User|null = await loginUserService(req.body)
       res.status(200).json({
           msg:`Log in exitoso, bienvenido ${user?.name}`,
           login: true,
           user
        })
    }catch(error){
       res.status(400).json({
           msg: "ocurrio un error al iniciar sesión",
           error: error instanceof Error ? error.message : "El usuario no existe"
        })
    }
}